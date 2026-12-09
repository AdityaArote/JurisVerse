import { NextRequest } from "next/server";
import { getCaseBySlug } from "@/app/data/cases";
import { gradeArgumentWithRubric } from "@/app/lib/rubricGrader";
import type { RubricGradeResult, RubricItem } from "@/app/types/case";

interface GradeRequestBody {
  text?: string;
  caseSlug?: string;
  role?: string;
  prompt?: string;
  rubric?: RubricItem[];
}

async function tryLlmGrade(
  text: string,
  caseName: string,
  role: string,
  prompt: string,
  rubric: RubricItem[]
): Promise<RubricGradeResult | null> {
  const geminiKey = process.env.GEMINI_API_KEY;
  const openAiKey = process.env.OPENAI_API_KEY;

  if (!geminiKey && !openAiKey) {
    return null;
  }

  const systemInstruction = `You are a strict Indian Constitutional Law moot-court assessor. Grade the student's submission on 4 structural IRAC criteria: issue, rule, application, counter. Return ONLY valid JSON matching: { "items": [{ "id": "issue"|"rule"|"application"|"counter", "hit": boolean, "feedback": string }], "summary": string }. Be concise (1 sentence per item). IMPORTANT: Never reveal Supreme Court holdings, outcomes, or model answers; comment only on whether the submission structurally states its Issue, Rule, Application, and Counter.`;

  const userPrompt = `Case: ${caseName}\nRole: ${role}\nPrompt: ${prompt}\nRubric criteria:\n${rubric
    .map((r) => `- ${r.id} (${r.label}): ${r.promptHint}`)
    .join("\n")}\n\nStudent submission:\n${text}`;

  try {
    if (geminiKey) {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
          geminiKey
        )}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ role: "user", parts: [{ text: `${systemInstruction}\n\n${userPrompt}` }] }],
            generationConfig: { responseMimeType: "application/json", temperature: 0.2 },
          }),
          signal: AbortSignal.timeout(8000),
        }
      );
      if (!res.ok) return null;
      const data = await res.json();
      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) return null;
      const parsed = JSON.parse(rawText);
      if (!Array.isArray(parsed?.items)) return null;
      return normalizeLlmOutput(parsed, rubric);
    }

    if (openAiKey) {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${openAiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          temperature: 0.2,
          response_format: { type: "json_object" },
          messages: [
            { role: "system", content: systemInstruction },
            { role: "user", content: userPrompt },
          ],
        }),
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) return null;
      const data = await res.json();
      const rawText = data?.choices?.[0]?.message?.content;
      if (!rawText) return null;
      const parsed = JSON.parse(rawText);
      if (!Array.isArray(parsed?.items)) return null;
      return normalizeLlmOutput(parsed, rubric);
    }
  } catch {
    return null;
  }

  return null;
}

function normalizeLlmOutput(
  parsed: { items: { id: string; hit: boolean; feedback: string }[]; summary?: string },
  rubric: RubricItem[]
): RubricGradeResult {
  const items = rubric.map((r) => {
    const match = parsed.items.find((p) => p.id === r.id);
    const hit = Boolean(match?.hit);
    return {
      id: r.id,
      label: r.label,
      hit,
      feedback: match?.feedback || (hit ? "Criteria addressed." : `Missing: ${r.promptHint}`),
    };
  });
  const score = items.filter((i) => i.hit).length;
  return {
    score,
    maxScore: rubric.length,
    source: "llm",
    summary:
      parsed.summary ||
      `${score} of ${rubric.length} rubric criteria satisfied.`,
    items,
    gradedAt: new Date().toISOString(),
  };
}

export async function POST(request: NextRequest) {
  let body: GradeRequestBody;
  try {
    body = (await request.json()) as GradeRequestBody;
  } catch {
    return Response.json({ error: "Invalid JSON payload" }, { status: 400 });
  }

  const text = (body.text || "").trim();
  const caseItem = body.caseSlug ? getCaseBySlug(body.caseSlug) : undefined;
  const rubric =
    Array.isArray(body.rubric) && body.rubric.length > 0
      ? body.rubric
      : caseItem?.argumentRubric || [
          {
            id: "issue",
            label: "Issue Spotted",
            promptHint: "Identify the core constitutional question.",
            keywords: ["issue", "whether", "constitutional", "question", "validity"],
            weight: 1,
          },
          {
            id: "rule",
            label: "Rule Stated",
            promptHint: "Cite the governing Article or precedent.",
            keywords: ["article", "section", "precedent", "doctrine", "principle"],
            weight: 1,
          },
          {
            id: "application",
            label: "Applied to Facts",
            promptHint: "Connect the constitutional rule to the facts.",
            keywords: ["facts", "because", "therefore", "order", "action", "impound", "drain", "workplace", "amend"],
            weight: 1,
          },
          {
            id: "counter",
            label: "Counter Anticipated",
            promptHint: "Address the opposing party's strongest claim.",
            keywords: ["however", "although", "state", "even if", "balance", "public interest", "funds", "parliament"],
            weight: 1,
          },
        ];

  if (!text) {
    return Response.json(gradeArgumentWithRubric("", rubric, "keyword-fallback"));
  }

  const llmResult = await tryLlmGrade(
    text,
    caseItem?.name || "Constitutional Simulation",
    body.role || "Counsel",
    body.prompt || "Present constitutional submission",
    rubric
  );

  if (llmResult) {
    return Response.json(llmResult);
  }

  return Response.json(gradeArgumentWithRubric(text, rubric, "keyword-fallback"));
}

