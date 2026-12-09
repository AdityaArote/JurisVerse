import type { DecorumScoreResult, RoleType } from "@/app/types/case";

export const VALID_HONORIFIC_PATTERNS: RegExp[] = [
  /\bmy\s+lords?\b/i,
  /\byour\s+lordships?\b/i,
  /\bhon(?:'|’)?ble\s+(?:court|bench|judges?|justices?|chief\s+justice)\b/i,
  /\bhonourable\s+(?:court|bench|judges?|justices?|chief\s+justice)\b/i,
  /\bmay\s+it\s+please\s+(?:the\s+court|your\s+lordships?)\b/i,
  /\bsir\b/i,
  /\bmadam\b/i,
];

const CITATION_PATTERNS: RegExp[] = [
  /\bart(?:icle)?\.?\s*\d+(?:\(\d+\))?(?:\([a-z]\))?/i,
  /\bsec(?:tion)?\.?\s*\d+(?:\(\d+\))?(?:\([a-z]\))?/i,
  /\bair\s+\d{4}\s+sc\s+\d+/i,
  /\(\d{4}\)\s+\d+\s+scc\s+\d+/i,
  /\b(?:crpc|cr\.p\.c\.|cedaw|constitution|passports?\s+act|municipalities\s+act)\b/i,
  /\b(?:gopalan|golaknath|satwant|shankari\s+prasad|cooper)\b/i,
];

export const DECORUM_CONVENTION_NOTE =
  "SC advocacy address conventions (My Lord/Lords, Your Lordship/Lordships, Hon'ble Court, Sir/Madam) vary by Bench and Bar discussions — exact Supreme Court Practice circular reference TODO-verify.";

export interface EvaluateDecorumInput {
  role: RoleType;
  combinedSubmissions: string;
  askedQuestionText: string;
  interruptionYielded: boolean;
  withinTimeLimit: boolean;
}

export function scoreCourtroomDecorum(
  input: EvaluateDecorumInput
): DecorumScoreResult {
  const text = input.combinedSubmissions.trim();
  const isJudge = input.role === "judge";

  // 1. Form of address (counsel must use respectful judicial address; judges address Counsel / Brother Justices cleanly)
  const hasRespectfulAddress = isJudge
    ? /\b(?:counsel|learned\s+counsel|brother|sister|justice|court|record)\b/i.test(text) ||
      text.length >= 20
    : VALID_HONORIFIC_PATTERNS.some((re) => re.test(text));

  // 2. Interruption handling (never talk over an active Bench interjection)
  const didNotInterruptBench = input.interruptionYielded;

  // 3. Proper constitutional / statutory / case citation form
  const properCitationForm = CITATION_PATTERNS.some((re) => re.test(text));

  // 4. Staying within compressed side clock
  const withinTimeLimit = input.withinTimeLimit;

  // 5. Responding directly to the specific Bench question asked (keyword overlap check)
  const stopWords = new Set([
    "what",
    "which",
    "where",
    "would",
    "could",
    "should",
    "there",
    "their",
    "about",
    "under",
    "does",
    "with",
    "from",
    "that",
    "this",
    "your",
    "when",
    "hon",
    "judge",
    "court",
    "counsel",
    "summary",
  ]);
  const questionKeywords = input.askedQuestionText
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length >= 4 && !stopWords.has(w));
  const lowerSubmission = text.toLowerCase();
  const matchedKeywords = questionKeywords.filter((kw) =>
    lowerSubmission.includes(kw)
  );
  const addressedAskedQuestion =
    text.length >= 25 &&
    (questionKeywords.length === 0 || matchedKeywords.length >= 2);

  const checks = [
    hasRespectfulAddress,
    didNotInterruptBench,
    properCitationForm,
    withinTimeLimit,
    addressedAskedQuestion,
  ];
  const score = checks.filter(Boolean).length;

  const notes: string[] = [];
  notes.push(
    hasRespectfulAddress
      ? isJudge
        ? "Judicial framing: measured institutional tone maintained."
        : "Respectful mode of address recognized (My Lord/Lords, Your Lordships, Hon'ble Court, or Sir/Madam — none penalized)."
      : "Address tip: Begin oral replies with a recognized respectful address such as 'My Lords', 'Your Lordships', 'Hon'ble Court', or 'Sir'."
  );
  notes.push(
    didNotInterruptBench
      ? "Bench interruption etiquette upheld: yielded immediately when a Justice spoke."
      : "Decorum lapse: Counsel should immediately pause and yield when the Bench interjects rather than continuing uninterrupted."
  );
  notes.push(
    properCitationForm
      ? "Citation discipline: groundings use proper Article, Section, statute, or case-name form."
      : "Citation tip: Cite specific provisions or precedents (e.g., 'Article 21', 'Section 10(3)(c)', or precedent name)."
  );
  notes.push(
    withinTimeLimit
      ? "Time management: concluded submissions within the compressed hearing clock."
      : "Clock overrun: Keep submissions tightly structured to stay within side time limits."
  );
  notes.push(
    addressedAskedQuestion
      ? "Responsiveness: submissions directly engaged the concrete query put by the Bench."
      : "Responsiveness tip: Answer the exact point questioned by the Bench before returning to your prepared outline."
  );

  return {
    score,
    maxScore: 5,
    addressedProperly: hasRespectfulAddress,
    didNotInterruptBench,
    properCitationForm,
    withinTimeLimit,
    addressedAskedQuestion,
    notes,
  };
}
