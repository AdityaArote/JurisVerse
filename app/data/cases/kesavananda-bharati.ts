import type { LandmarkCase } from "@/app/types/case";

export const kesavanandaCase: LandmarkCase = {
  slug: "kesavananda",
  name: "Kesavananda Bharati v. State of Kerala (1973)",
  shortTitle: "Kesavananda Bharati (1973)",
  year: 1973,
  citation: "AIR 1973 SC 1461 • 13-Judge Bench",
  benchSize: "13-Judge Constitution Bench",
  articles: "Article 368 & Basic Structure",
  difficulty: "Landmark Doctrine",
  estimatedMinutes: "30–45 min",
  badgeTitle: "Constitutional Guardian",
  badgeIcon: "🏛️",
  heroImage: "/images/storyboard/kesavananda-case.jpg",
  constitutionalBackground:
    "A major constitutional clash arose over whether Parliament’s amending power under Article 368 was unlimited or constrained by the Constitution’s foundational identity.",
  facts: [
    "Swami Kesavananda Bharati, head of Edneer Mutt in Kerala, challenged state land reform laws restricting the management of monastery property.",
    "Parliament enacted the 24th, 25th, and 29th Constitutional Amendments asserting unlimited power to amend any part of the Constitution.",
    "India’s largest-ever 13-Judge Constitutional Bench sat for 68 days to determine the scope of Article 368.",
    "Legal Issue: Can Parliament use Article 368 to alter or destroy the foundational identity (“Basic Structure”) of the Constitution?",
  ],
  exhibits: [
    {
      id: "art368",
      title: "Article 368 — Power to Amend the Constitution",
      classification: "Primary law",
      summary:
        "Grants Parliament constituent power to amend constitutional provisions by following special majorities.",
      extract:
        "The central debate turned on whether the power to “amend” includes the power to abrogate or destroy the Constitution’s core framework.",
      sourceLabel: "Constitution of India",
      sourceLocator: "Article 368",
      sourceUrl: "https://legislative.gov.in/constitution-of-india/",
    },
    {
      id: "amendments-24-25",
      title: "24th, 25th & 29th Amendments",
      classification: "Historical fact",
      summary:
        "Amendments enacted to overcome Golaknath (1967) and insulate certain socio-economic statutes from judicial review.",
      extract:
        "The 24th Amendment explicitly asserted that Parliament could amend any provision of the Constitution including Fundamental Rights.",
      sourceLabel: "Supreme Court Judgment",
      sourceLocator: "AIR 1973 SC 1461",
      sourceUrl: "https://main.sci.gov.in/",
    },
  ],
  storyboard: [
    {
      id: "kb-s1",
      sceneNumber: 1,
      sceneLabel: "Scene 1: Edneer Mutt, Kerala",
      location: "Kerala • 1970",
      titleTone: "gold",
      imageSrc: "/images/storyboard/kesavananda-case.jpg",
      imageAlt: "13-judge Supreme Court bench convened for Kesavananda Bharati",
      narration:
        "Scene 1, 1970. Swami Kesavananda Bharati challenges Kerala land reform laws, sparking a historic constitutional clash over whether Parliament can rewrite any part of the Constitution.",
      calloutBadge: "68-Day Hearing",
      panelType: "dialogue",
      cameraPreset: "hall",
    },
    {
      id: "kb-s2",
      sceneNumber: 2,
      sceneLabel: "Scene 2: The 13-Judge Bench",
      location: "Supreme Court of India",
      title: "Kesavananda Bharati v. State of Kerala (1973)",
      titleTone: "navy",
      imageSrc: "/images/storyboard/kesavananda-case.jpg",
      imageAlt: "Thirteen Supreme Court judges hearing arguments on Article 368",
      speaker: "Petitioner’s Counsel (N.A. Palkhivala)",
      dialogue:
        "“Amend” means to improve or modify—never to demolish democracy, secularism, or judicial review.",
      secondarySpeaker: "State’s Counsel",
      secondaryDialogue:
        "Article 368 has no express limits; Parliament represents the sovereign will of the people.",
      narration:
        "Scene 2. Thirteen judges assemble—the largest bench in Indian history—to weigh whether the word 'amend' permits destroying foundational democratic pillars.",
      calloutBadge: "13 Judges • 7:6",
      panelType: "argument",
      cameraPreset: "bench",
    },
    {
      id: "kb-s3",
      sceneNumber: 3,
      sceneLabel: "Scene 3: Basic Structure Doctrine",
      location: "24 April 1973",
      title: "The Court Held:",
      titleTone: "gold",
      imageSrc: "/images/storyboard/maneka-judgment.jpg",
      imageAlt: "Supreme Court ruling establishing the Basic Structure Doctrine",
      speaker: "7:6 Majority Ruling",
      dialogue:
        "Parliament may amend any part of the Constitution, provided it does not damage or destroy its Basic Structure.",
      bullets: [
        "Parliament can amend Fundamental Rights under Article 368.",
        "Amending power is NOT unlimited—it cannot destroy the Basic Structure.",
        "Supremacy of the Constitution, democracy, secularism, federalism, and judicial review are protected.",
      ],
      narration:
        "Scene 3, 24 April 1973. By a 7 to 6 majority, the Supreme Court establishes the Basic Structure Doctrine, preserving Indian constitutional democracy.",
      panelType: "holding",
      cameraPreset: "bench",
    },
    {
      id: "kb-s3-takeaway",
      sceneNumber: 3,
      sceneLabel: "Game Takeaway",
      title: "Game Takeaway",
      titleTone: "purple",
      imageSrc: "/images/storyboard/kesavananda-case.jpg",
      imageAlt: "Basic Structure Doctrine takeaway",
      dialogue:
        "Kesavananda Bharati (1973) safeguards India’s constitutional soul: elected majorities can reform the Constitution, but never erase its Basic Structure.",
      narration:
        "Game Takeaway: Elected majorities can reform the Constitution under Article 368, but can never erase its Basic Structure.",
      panelType: "takeaway",
      cameraPreset: "hall",
    },
  ],
  arguments: {
    petitionerTitle: "Petitioner’s Submissions",
    petitionerPoints: [
      "The word “amend” in Article 368 means to modify or improve, not to abrogate or destroy the Constitution’s core identity.",
      "Parliament is a creature of the Constitution and cannot alter foundational pillars like democracy, secularism, and judicial review.",
      "Essential human freedoms cannot be erased by temporary legislative majorities.",
    ],
    stateTitle: "State’s Submissions",
    statePoints: [
      "Article 368 contains no express restriction on Parliament’s constituent power to amend any article.",
      "Elected representatives must have full authority to implement socio-economic reforms.",
      "No unenumerated “basic features” exist in the constitutional text.",
    ],
    keyQuestions: [
      "Does Article 368 grant unlimited constituent power to Parliament?",
      "Are there implied limits inherent in the word “amend”?",
      "What features define the Constitution’s Basic Structure?",
    ],
  },
  decisions: [
    {
      id: "meaning-amend",
      prompt: "What does the power to “amend” under Article 368 permit?",
      options: [
        { id: "renovate", label: "Modify or renovate the Constitution without destroying its basic identity" },
        { id: "rewrite", label: "Replace the entire democratic Constitution with an autocracy" },
      ],
    },
  ],
  judgment: {
    headline:
      "Parliament may amend any provision under Article 368, but cannot damage or destroy the Basic Structure of the Constitution.",
    reasoning:
      "By a 7:6 majority, the 13-Judge Bench overruled Golaknath while recognizing implied limitations in Article 368: constitutional supremacy, democracy, secularism, separation of powers, and judicial review form an unamendable Basic Structure.",
    holdings: [
      "Article 368 empowers Parliament to amend Fundamental Rights.",
      "The Basic Structure of the Constitution cannot be altered or destroyed.",
      "Judicial review remains a core check on constitutional amendments.",
    ],
    outcome:
      "The 24th Amendment was upheld, while the clause excluding judicial review in the 25th Amendment was struck down.",
    takeaway:
      "Kesavananda Bharati (1973) remains the bedrock of Indian constitutionalism through the Basic Structure Doctrine.",
    officialPdfUrl: "https://main.sci.gov.in/",
  },
  roles: [
    {
      id: "petitioner",
      label: "Petitioner’s Counsel",
      shortTitle: "Defend Constitutional Identity",
      description: "Argue for implied limits on Article 368.",
      objective: "Distinguish amending power from destructive repeal",
      benchQuestion:
        "Hon’ble Judge: Article 368 has no express exception. Why can Parliament not amend every single word of the Constitution?",
      writtenPrompt: "Explain the implied limit inside the word ‘amend’.",
      options: [
        "Article 368 was repealed in 1950.",
        "The word “amend” carries an implied limit: you may renovate the constitutional edifice, not demolish its foundational pillars.",
        "Only the Supreme Court can propose constitutional amendments.",
      ],
      correctIndex: 1,
      feedbackCorrect: "Masterful! Renovating the edifice without demolishing its pillars captures the Basic Structure rule.",
      feedbackRetry: "Look for the distinction between constitutional modification and constitutional destruction.",
      cameraPreset: "petitioner",
    },
    {
      id: "state",
      label: "State’s Counsel",
      shortTitle: "Argue Parliamentary Sovereignty",
      description: "Reconcile Directive Principles with Fundamental Rights.",
      objective: "Justify socio-economic reform within constitutional bounds",
      benchQuestion:
        "Hon’ble Judge: How should the Court reconcile Directive Principles with Fundamental Rights under Article 368?",
      writtenPrompt: "Explain how Parliament advances Directive Principles via Article 368.",
      options: [
        "Parliament should have power to amend Fundamental Rights to advance socio-economic justice while respecting constitutional identity.",
        "Directive Principles have no constitutional relevance.",
        "Elections should be suspended permanently.",
      ],
      correctIndex: 0,
      feedbackCorrect: "Sound synthesis! Harmonizing socio-economic reform with constitutional identity won 7:6 acceptance.",
      feedbackRetry: "Focus on balancing Directive Principles with core constitutional identity.",
      cameraPreset: "state",
    },
    {
      id: "judge",
      label: "Presiding Judge",
      shortTitle: "Frame the Basic Structure Rule",
      description: "Decide the 13-judge bench balance between Parliament and the Constitution.",
      objective: "Articulate the Basic Structure Doctrine",
      benchQuestion:
        "As Presiding Judge on the 13-Judge Bench, which doctrine best preserves constitutional democracy?",
      writtenPrompt: "State the rule governing Article 368 judicial review.",
      options: [
        "Give Parliament unlimited power to abolish democracy and judicial review.",
        "Forbid any constitutional amendment forever.",
        "Establish the Basic Structure Doctrine: amendments are valid unless they destroy the Basic Structure.",
      ],
      correctIndex: 2,
      feedbackCorrect: "Historic judgment! You struck the exact balance of the 7:6 majority.",
      feedbackRetry: "Neither total rigidity nor unlimited power preserves constitutional democracy.",
      cameraPreset: "bench",
    },
  ],
  quiz: [
    {
      id: "kb-q1",
      question: "How many Judges sat on the Supreme Court Bench in Kesavananda Bharati?",
      options: ["7 Judges", "9 Judges", "13 Judges"],
      correctIndex: 2,
      rationale: "It remains the largest Constitution Bench in Supreme Court history with 13 Judges.",
    },
    {
      id: "kb-q2",
      question: "Which landmark doctrine was established by this 1973 judgment?",
      options: ["Basic Structure Doctrine", "Doctrine of Eclipse", "Doctrine of Pleasure"],
      correctIndex: 0,
      rationale: "The Basic Structure Doctrine restricts amendments that destroy foundational features.",
    },
    {
      id: "kb-q3",
      question: "Which Article governs Parliament’s power to amend the Constitution?",
      options: ["Article 356", "Article 368", "Article 324"],
      correctIndex: 1,
      rationale: "Article 368 sets out the procedure and power to amend the Constitution.",
    },
    {
      id: "kb-q4",
      question: "Which of these is part of the Constitution’s Basic Structure?",
      options: [
        "Democracy, Secularism & Judicial Review",
        "Only tax schedules",
        "Temporary ordinances",
      ],
      correctIndex: 0,
      rationale: "Democracy, secularism, federalism, and judicial review are core Basic Structure features.",
    },
  ],
};
