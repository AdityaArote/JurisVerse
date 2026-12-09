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
  plainEnglishBackground:
    "After Parliament passed amendments claiming unlimited power to rewrite any part of the Constitution, India's largest 13-judge Bench had to decide: can Parliament change everything—even democracy and courts?",
  conceptTags: ["basic_structure", "judicial_review"],
  commonMisconceptions: [
    {
      id: "kb-misc-1",
      myth: "Kesavananda Bharati held that Parliament cannot amend Fundamental Rights at all.",
      reality:
        "Summary: The Bench overruled Golaknath (1967) and held Parliament CAN amend Fundamental Rights under Article 368—so long as it does not damage or destroy the Basic Structure.",
      conceptTag: "basic_structure",
    },
    {
      id: "kb-misc-2",
      myth: "The Constitution contains an exhaustive, fixed list of 'Basic Structure' features in Article 368.",
      reality:
        "Summary: Basic Structure is an implied judicial doctrine; judges illustrated pillars like constitutional supremacy, democracy, secularism, federalism, and judicial review case by case.",
      conceptTag: "judicial_review",
    },
    {
      id: "kb-misc-3",
      myth: "Swami Kesavananda Bharati won complete invalidation of Kerala's land reform laws.",
      reality:
        "Summary: While the 24th Amendment was upheld, the Court struck down the part of the 25th Amendment excluding judicial review—establishing the enduring Basic Structure limit.",
      conceptTag: "judicial_review",
    },
  ],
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
        "Summary: Grants Parliament constituent power to amend constitutional provisions by following special majorities.",
      plainEnglish:
        "Article 368 explains how Parliament can amend the Constitution, sparking the debate on whether 'amend' means 'modify' or 'completely replace'.",
      extract:
        "Summary: The central debate turned on whether the power to “amend” includes the power to abrogate or destroy the Constitution’s core framework.",
      sourceLabel: "Constitution of India",
      sourceLocator: "Article 368",
      sourceUrl: "https://legislative.gov.in/constitution-of-india/",
      sourceStatus: "widely-reported-citation-pending",
    },
    {
      id: "amendments-24-25",
      title: "24th, 25th & 29th Amendments",
      classification: "Historical fact",
      summary:
        "Summary: Amendments enacted to overcome Golaknath (1967) and insulate certain socio-economic statutes from judicial review.",
      plainEnglish:
        "Parliament passed these amendments to assert total power to amend Fundamental Rights and block court review of certain laws.",
      extract:
        "Summary: The 24th Amendment explicitly asserted that Parliament could amend any provision of the Constitution including Fundamental Rights.",
      sourceLabel: "Supreme Court Judgment",
      sourceLocator: "AIR 1973 SC 1461",
      sourceUrl: "https://main.sci.gov.in/",
      sourceStatus: "widely-reported-citation-pending",
    },
    {
      id: "golaknath-1967",
      title: "I.C. Golaknath v. State of Punjab (1967)",
      classification: "Teaching note",
      summary:
        "Summary: An 11-judge ruling that had barred Parliament from amending Part III Fundamental Rights, prompting the 24th Amendment.",
      plainEnglish:
        "In 1967, the Court told Parliament it could not amend Fundamental Rights at all—which set up the 1973 showdown.",
      extract:
        "Summary: Petitioners defended or built upon Golaknath's limits on amending Fundamental Rights, whereas the State asked the 13-Judge Bench to overrule Golaknath completely.",
      sourceLabel: "Supreme Court Record (Prior Precedent)",
      sourceLocator: "AIR 1967 SC 1643 (summary context)",
      sourceUrl: "https://main.sci.gov.in/",
      sourceStatus: "widely-reported-citation-pending",
    },
    {
      id: "art31c-review",
      title: "Article 31C & Exclusion of Judicial Review",
      classification: "Primary law",
      summary:
        "Summary: Introduced by the 25th Amendment, its second clause sought to bar courts from questioning whether laws genuinely advanced Directive Principles.",
      plainEnglish:
        "Part of the 25th Amendment tried to stop courts from checking if a law really served its stated welfare goal.",
      extract:
        "Summary: The 25th Amendment inserted Article 31C declaring that laws giving effect to specified Directive Principles could not be questioned in court on that ground—raising a direct challenge under judicial review.",
      sourceLabel: "Constitution (25th Amendment) Act, 1971",
      sourceLocator: "25th Amendment / Article 31C",
      sourceUrl: "https://main.sci.gov.in/",
      sourceStatus: "widely-reported-citation-pending",
    },
    {
      id: "preamble-identity",
      title: "Preamble & Constitutional Identity",
      classification: "Teaching note",
      summary:
        "Summary: The Preamble proclaims India's commitment to justice, liberty, equality, and democratic republican status.",
      plainEnglish:
        "The Preamble sets out foundational promises of democracy, equality, and liberty—central to whether 'amend' under Article 368 stops short of erasing those pillars.",
      extract:
        "Summary: At issue before the Bench was whether the Preamble reflects core constitutional features that ordinary Article 368 amendments cannot alter or destroy.",
      sourceLabel: "Constitution of India",
      sourceLocator: "Preamble",
      sourceUrl: "https://legislative.gov.in/constitution-of-india/",
      sourceStatus: "widely-reported-citation-pending",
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
      speaker: "Petitioner’s Counsel (Summary)",
      dialogue:
        "Summary: 'Amend' means to improve or modify—never to demolish democracy, secularism, or judicial review.",
      secondarySpeaker: "State’s Counsel (Summary)",
      secondaryDialogue:
        "Summary: Article 368 has no express limits; Parliament represents the sovereign will of the people.",
      narration:
        "Scene 2. Thirteen judges assemble—the largest bench in Indian history—to weigh whether the word 'amend' permits destroying foundational democratic pillars.",
      calloutBadge: "13-Judge Bench",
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
      speaker: "7:6 Majority Ruling (Summary)",
      dialogue:
        "Summary: Parliament may amend any part of the Constitution, provided it does not damage or destroy its Basic Structure.",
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
    petitionerPlainPoints: [
      "'Amend' means repair or update—not tear down the whole building.",
      "Parliament gets its power from the Constitution, so it cannot erase democracy or courts.",
      "Core freedoms should not vanish whenever one party wins a big majority.",
    ],
    stateTitle: "State’s Submissions",
    statePoints: [
      "Article 368 contains no express restriction on Parliament’s constituent power to amend any article.",
      "Elected representatives must have full authority to implement socio-economic reforms.",
      "No unenumerated “basic features” exist in the constitutional text.",
    ],
    statePlainPoints: [
      "Article 368 does not list any exceptions in its text.",
      "Elected lawmakers need flexibility to pass land and welfare reforms.",
      "Judges should not invent unwritten limits not listed in the Constitution.",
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
    {
      id: "judicial-review-clause",
      prompt: "Can a constitutional amendment bar courts from reviewing laws affecting rights?",
      options: [
        { id: "preserve-review", label: "No, judicial review is part of the Basic Structure" },
        { id: "bar-review", label: "Yes, Parliament can abolish court review completely" },
      ],
    },
  ],
  predictionPrompt:
    "Before the 13-Judge Bench rules: How should the Supreme Court resolve the clash between Parliament's amending power (Article 368) and constitutional limits?",
  predictionOptions: [
    {
      id: "pred-unlimited",
      label:
        "Grant Parliament unlimited power under Article 368 to amend or repeal any constitutional feature, including judicial review.",
      isCorrect: false,
      explanation:
        "The 7:6 majority rejected unlimited power—constitutional supremacy means Parliament cannot destroy the Constitution itself.",
    },
    {
      id: "pred-basic-structure",
      label:
        "Allow Parliament to amend Fundamental Rights under Article 368, but hold that it cannot damage or destroy the Constitution's Basic Structure.",
      isCorrect: true,
      explanation:
        "Exact 7:6 holding: Golaknath's total ban was overruled, yet implied limits protect the Basic Structure (democracy, secularism, judicial review).",
    },
    {
      id: "pred-freeze",
      label:
        "Freeze Part III completely so Parliament can never amend any Fundamental Right under any circumstance.",
      isCorrect: false,
      explanation:
        "That was Golaknath (1967), which Kesavananda Bharati overruled in favor of the Basic Structure balance.",
    },
  ],
  authorityChallenges: [
    {
      id: "kb-auth-1",
      judgeRole: "Chief Justice Sikri (Bench 4)",
      topic: "Implied Limits in Article 368",
      questionSummary:
        "Counsel, Article 368 sets out no express exception on what can be amended. On what constitutional basis do you argue Parliament cannot destroy the Constitution's core?",
      hint: "Focus on the constitutional meaning of the word 'amend' read with the Preamble.",
      hand: [
        {
          id: "kb-card-amend-preamble",
          title: "Art. 368 ('Amend') + Preamble Identity",
          citation: "Constitution of India",
          summary: "Summary: 'Amend' implies preserving the Constitution's essential identity reflected in the Preamble.",
          conceptTags: ["basic_structure"],
        },
        {
          id: "kb-card-art133",
          title: "Section 133 CrPC",
          citation: "Code of Criminal Procedure",
          summary: "Summary: Public nuisance abatement by Magistrates.",
          conceptTags: ["public_duty"],
        },
        {
          id: "kb-card-satwant",
          title: "Satwant Singh Sawhney",
          citation: "AIR 1967 SC 1836",
          summary: "Summary: Foreign travel under Article 21.",
          conceptTags: ["art21"],
        },
        {
          id: "kb-card-art310",
          title: "Article 310 Pleasure Doctrine",
          citation: "Constitution of India",
          summary: "Summary: Civil service tenure at executive pleasure.",
          conceptTags: ["procedural_fairness"],
        },
      ],
      bestId: "kb-card-amend-preamble",
      why: {
        "kb-card-amend-preamble": "Exact reasoning! The word 'amend' read with the Preamble's foundational identity precludes destroying the Basic Structure.",
        "kb-card-art133": "Section 133 CrPC is unrelated to constitutional amendments.",
        "kb-card-satwant": "Satwant Singh concerns passport travel under Art. 21.",
        "kb-card-art310": "Article 310 concerns civil service tenure.",
      },
    },
    {
      id: "kb-auth-2",
      judgeRole: "Bench 2 (Constitutional Balance)",
      topic: "Overruling Golaknath (1967)",
      questionSummary:
        "If we reject unlimited constituent power, must we keep Golaknath's total ban on amending Fundamental Rights, or is there a middle constitutional path?",
      hint: "Look for the principle that permits socio-economic amendment while guarding foundational pillars.",
      hand: [
        {
          id: "kb-card-basic-structure",
          title: "Basic Structure Doctrine (Limited Amending Power)",
          citation: "Constitutional Supremacy",
          summary: "Summary: Permits amending Part III for reform while barring destruction of core democratic features.",
          conceptTags: ["basic_structure", "judicial_review"],
        },
        {
          id: "kb-card-total-freeze",
          title: "Permanent Freeze of Part III",
          citation: "Golaknath (1967)",
          summary: "Summary: Total ban on amending any Fundamental Right.",
          conceptTags: ["judicial_review"],
        },
        {
          id: "kb-card-cedaw",
          title: "CEDAW Convention",
          citation: "UN Treaty",
          summary: "Summary: International treaty on women's workplace equality.",
          conceptTags: ["gender_equality"],
        },
        {
          id: "kb-card-passports",
          title: "Passports Act s.10(3)(c)",
          citation: "1967 Statute",
          summary: "Summary: Executive power to impound passports.",
          conceptTags: ["art21"],
        },
      ],
      bestId: "kb-card-basic-structure",
      why: {
        "kb-card-basic-structure": "Masterful synthesis! Overruling Golaknath's total freeze while protecting the Basic Structure balanced reform and constitutionalism.",
        "kb-card-total-freeze": "The 13-judge bench overruled Golaknath's total freeze as too rigid.",
        "kb-card-cedaw": "CEDAW is unrelated to Article 368 amending powers.",
        "kb-card-passports": "Passports Act is an ordinary statute from the Maneka case.",
      },
    },
    {
      id: "kb-auth-3",
      judgeRole: "Bench 5 (Judicial Review)",
      topic: "25th Amendment & Article 31C",
      questionSummary:
        "Clause (2) of the 25th Amendment bars courts from questioning whether a law genuinely advances Directive Principles. Which constitutional pillar does that exclusion threaten?",
      hint: "Which branch checks whether Parliament crossed constitutional boundaries?",
      hand: [
        {
          id: "kb-card-judicial-review",
          title: "Judicial Review & Separation of Powers",
          citation: "Articles 32, 226 & Basic Structure",
          summary: "Summary: Courts must remain able to test constitutional validity; barring review violates Basic Structure.",
          conceptTags: ["judicial_review", "basic_structure"],
        },
        {
          id: "kb-card-art110",
          title: "Article 110 Money Bill Certification",
          citation: "Constitution of India",
          summary: "Summary: Speaker's role in Money Bills.",
          conceptTags: ["judicial_review"],
        },
        {
          id: "kb-card-sec152",
          title: "Section 152 BNSS",
          citation: "BNSS 2023",
          summary: "Summary: Magistrate power over public nuisance.",
          conceptTags: ["public_duty"],
        },
        {
          id: "kb-card-gopalan",
          title: "A.K. Gopalan Formalism",
          citation: "AIR 1950 SC 27",
          summary: "Summary: Compartmentalized reading of Article 21.",
          conceptTags: ["art21"],
        },
      ],
      bestId: "kb-card-judicial-review",
      why: {
        "kb-card-judicial-review": "Exact match! The majority struck down the non-review clause in the 25th Amendment because judicial review is part of the Basic Structure.",
        "kb-card-art110": "Article 110 concerns Money Bills, not Article 31C review.",
        "kb-card-sec152": "Section 152 BNSS governs public nuisances.",
        "kb-card-gopalan": "Gopalan addressed Article 21 statutory procedure, not Article 368 amendments.",
      },
    },
  ],
  argumentRubric: [
    {
      id: "issue",
      label: "Issue Spotted",
      promptHint: "Frame whether Parliament's Article 368 amending power has express or implied limits.",
      keywords: ["368", "amend", "whether", "issue", "unlimited", "24th", "25th", "power"],
      weight: 1,
    },
    {
      id: "rule",
      label: "Rule Stated",
      promptHint: "State the governing constitutional principle under Article 368 (e.g., plenary power vs. implied structural limits / judicial review).",
      keywords: ["basic structure", "democracy", "secularism", "judicial review", "supremacy", "implied", "368", "golaknath"],
      weight: 1,
    },
    {
      id: "application",
      label: "Applied to Facts",
      promptHint: "Apply that rule to the 24th/25th Amendments, Article 31C, and protection of core democratic institutions.",
      keywords: ["modify", "destroy", "identity", "preamble", "fundamental rights", "31c", "golaknath", "amendment"],
      weight: 1,
    },
    {
      id: "counter",
      label: "Counter Anticipated",
      promptHint: "Anticipate the opposing argument on parliamentary mandate, Directive Principles, or textual limits.",
      keywords: ["directive principles", "parliament", "however", "elected", "reform", "sovereign", "balance", "even if"],
      weight: 1,
    },
  ],
  judgment: {
    headline:
      "Parliament may amend any provision under Article 368, but cannot damage or destroy the Basic Structure of the Constitution.",
    plainEnglishHeadline:
      "Parliament can update the Constitution—including Fundamental Rights—but it can never destroy core pillars like democracy, secularism, or court review.",
    reasoning:
      "Summary: By a 7:6 majority, the 13-Judge Bench overruled Golaknath while recognizing implied limitations in Article 368: constitutional supremacy, democracy, secularism, separation of powers, and judicial review form an unamendable Basic Structure.",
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
    holdingSources: [
      {
        holdingIndex: 0,
        exhibitId: "art368",
        citationNote: "Scope of Article 368 amending power & overruling of Golaknath (1967)",
      },
      {
        holdingIndex: 1,
        exhibitId: "preamble-identity",
        citationNote: "Constitutional identity & Basic Structure boundaries",
      },
      {
        holdingIndex: 2,
        exhibitId: "art31c-review",
        citationNote: "Invalidation of judicial-review exclusion clause in the 25th Amendment",
      },
    ],
  },
  proceeding: {
    templateId: "constitution_bench_art32",
    recordStatus: "widely-reported-citation-pending",
    docketReference: "Writ Petition (Civil) under Article 32 (Docket No. TODO-verify against AIR 1973 SC 1461)",
    benchComposition: {
      label: "13-Judge Constitution Bench",
      constitutionalProvision: "Article 145(3), Constitution of India (largest Bench in Supreme Court history)",
      justices: [
        "TODO-verify: All 13 sitting Justices (Chief Justice + 12 companion Judges) and exact 7:6 alignment from AIR 1973 SC 1461",
      ],
      verificationStatus: "TODO-verify",
      verifyNote: "All 13 Judge names, separate opinions, and exact 7:6 vote signatures require verification against AIR 1973 SC 1461.",
    },
    preHearing: {
      filingMode: "Article 32 Writ Petition (with tagged constitutional petitions) filed via AoR",
      aorAndScrutinyNote: "Swami Kesavananda Bharati challenged Kerala land reform laws affecting Edneer Mutt alongside the 24th, 25th, and 29th Amendments (exact docket & defects TODO-verify).",
      listingAndNoticeNote: "Notice issued to State of Kerala and Union of India (dates TODO-verify).",
      pleadingsExchangeNote: "Union and States claimed plenary constituent power under Article 368; Petitioners argued implied structural limits preserve core identity.",
      benchConstitutionNote: "Constituted under Article 145(3) as a 13-Judge Bench revisiting Golaknath (1967) across a widely reported 68-day hearing.",
      todoVerifyItems: [
        "TODO-verify: Exact Writ Petition (Civil) number, companion petitions, and exact filing/hearing/reservation/pronouncement dates.",
        "TODO-verify: Reference order under Supreme Court Rules, 1966 convening the 13-Judge Bench.",
      ],
    },
    filings: {
      synopsisTitle: "Kesavananda Bharati — Constitutional Amendments Synopsis & Chronology",
      listOfDatesSummary: [
        { dateLabel: "1967", event: "I.C. Golaknath v. State of Punjab (11-Judge Bench) barred Parliament from amending Part III Fundamental Rights.", verificationStatus: "widely-reported-citation-pending" },
        { dateLabel: "1971–1972", event: "Parliament enacted the 24th, 25th & 29th Amendments; Petitioners filed Art. 32 petitions challenging them.", verificationStatus: "widely-reported-citation-pending" },
        { dateLabel: "1972–1973 (68 hearing days; exact dates TODO-verify)", event: "13-Judge Constitution Bench heard oral submissions and pronounced 7:6 decision (AIR 1973 SC 1461).", verificationStatus: "TODO-verify" },
      ],
      authoritiesCompilationIds: ["art368", "amendments-24-25", "golaknath-1967", "art31c-review", "preamble-identity"],
    },
    appearances: [
      {
        side: "petitioner",
        partyLabel: "Petitioners (Swami Kesavananda Bharati & Co-Petitioners)",
        counselSummary: "Lead Senior Counsel & AoRs (names TODO-verify from AIR 1973 SC 1461)",
        verificationStatus: "TODO-verify",
        verifyNote: "Verify lead counsel for Petitioners from official report.",
      },
      {
        side: "respondent",
        partyLabel: "Respondents (State of Kerala & Union of India)",
        counselSummary: "Union Law Officers & State Counsel (names TODO-verify from AIR 1973 SC 1461)",
        verificationStatus: "TODO-verify",
        verifyNote: "Verify Attorney General / State Counsel / interveners appearing.",
      },
    ],
    hasInterveners: true,
    intervenerSummary: "Tagged writ petitions & intervening State counsel addressed constituent power (exact parties/counsel TODO-verify).",
    opinions: [
      {
        id: "kb-op-majority",
        author: "7-Judge Majority on Basic Structure (TODO-verify exact Judge names & 11 separate opinions)",
        stance: "majority",
        voteLabel: "7:6 Majority",
        summary:
          "Summary: Overruled Golaknath's total ban on amending Fundamental Rights, upheld the 24th Amendment, struck down the Article 31C judicial-review bar in the 25th Amendment, and established that Article 368 cannot damage or destroy the Basic Structure.",
        verificationStatus: "TODO-verify",
        verifyNote: "Verify all 13 Judge opinions, concurring blocs, and exact signatories to the Summary Order.",
      },
      {
        id: "kb-op-dissent",
        author: "6-Judge Minority on Plenary Amending Power (TODO-verify exact Judge names)",
        stance: "dissenting",
        voteLabel: "6-Judge Minority",
        summary:
          "Summary: Maintained that Article 368 contains no implied unenumerated limits and that Parliament's constituent amending power should not be constrained beyond textual procedure.",
        verificationStatus: "TODO-verify",
        verifyNote: "Verify exact minority Judge authorship and points of concurrence/dissent on Article 31C.",
      },
    ],
    postJudgment: {
      operativeOrder:
        "24th Amendment upheld; second clause of Article 31C excluding judicial review in the 25th Amendment invalidated; remaining disposal remitted (TODO-verify final writ disposal).",
      consequence:
        "Anchored constitutional supremacy over parliamentary majorities via the unamendable Basic Structure doctrine.",
      laterDevelopments: [
        "TODO-verify exact subsequent Basic Structure reaffirmations (e.g., Indira Nehru Gandhi, Minerva Mills, I.R. Coelho) and Kerala property disposal details.",
      ],
      doctrineLinkNote: "Links Golaknath (1967) → Kesavananda Bharati (1973) in Doctrine Map.",
    },
    todoVerify: [
      "Kesavananda Bharati: Verify WP(C) docket number, tagged petitions, exact hearing span dates (68 days), reservation date, and pronouncement date.",
      "Kesavananda Bharati: Verify all 13 Justices, each separate opinion author, and exact 7:6 vote breakdown + summary order signatories.",
      "Kesavananda Bharati: Verify named Petitioners', Union, State, and Intervener counsel from AIR 1973 SC 1461.",
    ],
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
      writtenPrompt:
        "Draft your IRAC submission explaining the implied limit inside 'amend', the Basic Structure rule, and why Directive Principles still have room.",
      options: [
        "Article 368 was repealed in 1950.",
        "The word “amend” carries an implied limit: you may renovate the constitutional edifice, not demolish its foundational pillars.",
        "Only the Supreme Court can propose constitutional amendments.",
      ],
      correctIndex: 1,
      feedbackCorrect:
        "Masterful! Renovating the edifice without demolishing its pillars captures the Basic Structure rule.",
      feedbackRetry:
        "Look for the distinction between constitutional modification and constitutional destruction.",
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
      writtenPrompt:
        "Draft your IRAC submission showing how Parliament advances Directive Principles via Article 368 while respecting constitutional identity.",
      options: [
        "Parliament should have power to amend Fundamental Rights to advance socio-economic justice while respecting constitutional identity.",
        "Directive Principles have no constitutional relevance.",
        "Elections should be suspended permanently.",
      ],
      correctIndex: 0,
      feedbackCorrect:
        "Sound synthesis! Harmonizing socio-economic reform with constitutional identity won 7:6 acceptance.",
      feedbackRetry:
        "Focus on balancing Directive Principles with core constitutional identity.",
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
      writtenPrompt:
        "Draft your ratio decidendi governing Article 368, overruling Golaknath, and protecting judicial review.",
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
  questionBank: [
    {
      id: "kb-q1",
      type: "mcq",
      conceptTags: ["basic_structure"],
      question: "How many Judges sat on the Supreme Court Bench in Kesavananda Bharati (1973)?",
      options: ["7 Judges", "9 Judges", "13 Judges"],
      correctIndex: 2,
      rationale:
        "It remains the largest Constitution Bench in Supreme Court history with 13 Judges (decided 7:6).",
    },
    {
      id: "kb-q2",
      type: "mcq",
      conceptTags: ["basic_structure", "judicial_review"],
      question: "Which landmark doctrine was established by this 1973 judgment?",
      options: ["Basic Structure Doctrine", "Doctrine of Eclipse", "Doctrine of Pleasure"],
      correctIndex: 0,
      rationale:
        "The Basic Structure Doctrine restricts amendments that damage or destroy foundational constitutional features.",
    },
    {
      id: "kb-q3",
      type: "mcq",
      conceptTags: ["basic_structure"],
      question: "Which Article governs Parliament’s power to amend the Constitution?",
      options: ["Article 356", "Article 368", "Article 324"],
      correctIndex: 1,
      rationale: "Article 368 sets out the procedure and power to amend the Constitution.",
    },
    {
      id: "kb-q4",
      type: "mcq",
      conceptTags: ["judicial_review", "basic_structure"],
      question: "How did Kesavananda Bharati treat the earlier Golaknath (1967) ruling?",
      options: [
        "Overruled Golaknath's total ban on amending Fundamental Rights, while creating the Basic Structure limit",
        "Confirmed Parliament could never amend any Article",
        "Held Article 368 applies only to state legislatures",
      ],
      correctIndex: 0,
      rationale:
        "Parliament regained power to amend Fundamental Rights, subject to the Basic Structure limitation.",
    },
    {
      id: "kb-q5",
      type: "authority",
      conceptTags: ["basic_structure", "judicial_review"],
      prompt:
        "A constitutional amendment inserts a clause barring the Supreme Court and High Courts from reviewing any law passed under it. Which authority strikes down that bar?",
      hand: [
        {
          id: "kb-c-review",
          title: "Judicial Review as Basic Structure",
          citation: "Kesavananda Bharati (1973)",
          summary: "Summary: Judicial review cannot be excluded by amendment under Art. 368.",
          conceptTags: ["judicial_review", "basic_structure"],
        },
        {
          id: "kb-c-gopalan",
          title: "A.K. Gopalan Silo Rule",
          citation: "AIR 1950 SC 27",
          summary: "Summary: Formalist reading of Article 21.",
          conceptTags: ["art21"],
        },
        {
          id: "kb-c-sec133",
          title: "Section 133 CrPC / 152 BNSS",
          citation: "Criminal Procedure",
          summary: "Summary: Magistrate nuisance abatement.",
          conceptTags: ["public_duty"],
        },
        {
          id: "kb-c-cedaw",
          title: "CEDAW Convention",
          citation: "UN Treaty",
          summary: "Summary: International gender equality treaty.",
          conceptTags: ["gender_equality"],
        },
      ],
      bestId: "kb-c-review",
      why: {
        "kb-c-review": "Correct—Kesavananda struck down the 25th Amendment's bar on judicial review as incompatible with the Basic Structure.",
        "kb-c-gopalan": "Gopalan did not govern constitutional amendments.",
        "kb-c-sec133": "Section 133 CrPC / 152 BNSS governs public nuisance.",
        "kb-c-cedaw": "CEDAW addresses workplace gender equality.",
      },
      rationale:
        "Judicial review is an inviolable feature of the Constitution's Basic Structure.",
    },
    {
      id: "kb-q6",
      type: "authority",
      conceptTags: ["basic_structure"],
      prompt:
        "Which constitutional provisions together support the implied limitation that 'amend' does not mean 'destroy'?",
      hand: [
        {
          id: "kb-c-368-pre",
          title: "Article 368 read with the Preamble",
          citation: "Constitution of India",
          summary: "Summary: 'Amend' presupposes continuity of the Sovereign Democratic Republic.",
          conceptTags: ["basic_structure"],
        },
        {
          id: "kb-c-art10",
          title: "Section 10(3)(c) Passports Act",
          citation: "Passports Act 1967",
          summary: "Summary: Statutory passport impounding power.",
          conceptTags: ["procedural_fairness"],
        },
        {
          id: "kb-c-art141",
          title: "Article 141 Precedent Binding",
          citation: "Constitution of India",
          summary: "Summary: SC declarations bind all Indian courts.",
          conceptTags: ["legislative_vacuum"],
        },
        {
          id: "kb-c-art280",
          title: "Article 280 Finance Commission",
          citation: "Constitution of India",
          summary: "Summary: Tax sharing recommendations.",
          conceptTags: ["public_duty"],
        },
      ],
      bestId: "kb-c-368-pre",
      why: {
        "kb-c-368-pre": "Spot on—Article 368's word 'amend' read with the Preamble's framework preserves constitutional identity.",
        "kb-c-art10": "Passports Act is an ordinary statute.",
        "kb-c-art141": "Article 141 binds courts to SC rulings, not the scope of Art. 368.",
        "kb-c-art280": "Article 280 relates to financial devolution.",
      },
      rationale:
        "The text of Article 368 ('amend') and the Preamble together ground the Basic Structure Doctrine.",
    },
    {
      id: "kb-q7",
      type: "transfer",
      conceptTags: ["basic_structure", "judicial_review"],
      scenario:
        "A parliamentary supermajority passes a Constitutional Amendment abolishing multi-party elections for 25 years and barring courts from hearing any challenge to that amendment.",
      prompt:
        "Apply Kesavananda Bharati: how should the Supreme Court evaluate this amendment, and what would the Government argue?",
      rubric: [
        {
          id: "issue",
          label: "Issue Spotted",
          promptHint: "Identify validity of an amendment suspending democracy and judicial review.",
          keywords: ["amendment", "elections", "democracy", "judicial review", "368", "whether"],
          weight: 1,
        },
        {
          id: "rule",
          label: "Rule Stated",
          promptHint: "Cite Kesavananda Bharati's Basic Structure Doctrine under Article 368.",
          keywords: ["basic structure", "kesavananda", "368", "implied limit"],
          weight: 1,
        },
        {
          id: "application",
          label: "Applied to Facts",
          promptHint: "Explain why abolishing elections and court review destroys Basic Structure.",
          keywords: ["destroy", "democracy", "judicial review", "invalid", "unconstitutional", "strike"],
          weight: 1,
        },
        {
          id: "counter",
          label: "Counter Anticipated",
          promptHint: "Note the Government's claim of supermajority / textual silence in Art. 368.",
          keywords: ["majority", "sovereign", "however", "state", "government", "express", "no limit"],
          weight: 1,
        },
      ],
      modelSummary:
        "Summary: Although the Government would argue Article 368 contains no express restriction and reflects a supermajority, Kesavananda Bharati holds that 'amend' cannot destroy the Basic Structure. Free elections (democracy) and judicial review are core Basic Structure pillars, so the amendment must be struck down.",
      rationale:
        "Democracy and judicial review sit inside the unamendable Basic Structure established in Kesavananda Bharati.",
    },
    {
      id: "kb-q8",
      type: "transfer",
      conceptTags: ["basic_structure", "judicial_review"],
      scenario:
        "Parliament amends the Constitution to convert India into a religious state without secular equality, claiming that a two-thirds majority in both Houses makes it unchallengeable.",
      prompt:
        "Apply Kesavananda Bharati to determine whether this amendment survives judicial scrutiny.",
      rubric: [
        {
          id: "issue",
          label: "Issue Spotted",
          promptHint: "Identify whether removing secularism via Art. 368 is valid.",
          keywords: ["secular", "amendment", "368", "whether", "religious"],
          weight: 1,
        },
        {
          id: "rule",
          label: "Rule Stated",
          promptHint: "Cite the Basic Structure Doctrine and secularism as a basic feature.",
          keywords: ["basic structure", "kesavananda", "secularism", "democracy"],
          weight: 1,
        },
        {
          id: "application",
          label: "Applied to Facts",
          promptHint: "Conclude the amendment damages/destroys Basic Structure and is invalid.",
          keywords: ["destroy", "damage", "invalid", "strike down", "unconstitutional"],
          weight: 1,
        },
        {
          id: "counter",
          label: "Counter Anticipated",
          promptHint: "Address the two-thirds parliamentary majority argument.",
          keywords: ["majority", "parliament", "however", "procedure", "constitutional supremacy"],
          weight: 1,
        },
      ],
      modelSummary:
        "Summary: Procedural compliance with Article 368's two-thirds majority is necessary but not sufficient. Under Kesavananda Bharati, secularism is part of the Basic Structure; altering India's secular identity destroys the Constitution's framework and is invalid.",
      rationale:
        "Secularism was recognized among the Basic Structure pillars beyond Parliament's destructive reach.",
    },
    {
      id: "kb-q9",
      type: "flaw",
      conceptTags: ["basic_structure"],
      prompt: "Spot the flaw in this legal argument:",
      argument:
        "Under Kesavananda Bharati, Parliament is completely forbidden from amending any Fundamental Right in Part III, because Part III sits outside Article 368.",
      flaws: [
        "It confuses Kesavananda Bharati with Golaknath (1967): Kesavananda held Parliament CAN amend Fundamental Rights so long as it does not destroy the Basic Structure.",
        "It forgets that Fundamental Rights were added in 1973.",
        "It wrongly states the Bench had only 5 judges.",
      ],
      correctFlawIndex: 0,
      rationale:
        "Kesavananda Bharati overruled Golaknath's total ban and permitted amending Fundamental Rights within Basic Structure limits.",
    },
    {
      id: "kb-q10",
      type: "flaw",
      conceptTags: ["judicial_review", "basic_structure"],
      prompt: "Spot the flaw in this defense of the 25th Amendment:",
      argument:
        "Because the 25th Amendment was passed under Article 368, the Supreme Court had no choice but to uphold the clause barring judicial review over Article 31C laws.",
      flaws: [
        "The 13-Judge Bench actually struck down the clause excluding judicial review because judicial review is part of the Basic Structure.",
        "The 25th Amendment was never challenged in Kesavananda Bharati.",
        "Article 368 only applies to municipal councils.",
      ],
      correctFlawIndex: 0,
      rationale:
        "The majority upheld the 24th Amendment but invalidated the non-review clause of the 25th Amendment.",
    },
    {
      id: "kb-q11",
      type: "crosscase",
      conceptTags: ["basic_structure", "judicial_review"],
      prompt:
        "Which precedent is the primary authority when challenging a Constitutional Amendment that strips High Courts and the Supreme Court of judicial review?",
      options: [
        { slug: "maneka", label: "Maneka Gandhi v. Union of India (1978)" },
        { slug: "kesavananda", label: "Kesavananda Bharati v. State of Kerala (1973)" },
        { slug: "ratlam", label: "Municipal Council, Ratlam v. Vardhichand (1980)" },
        { slug: "vishaka", label: "Vishaka v. State of Rajasthan (1997)" },
      ],
      answerSlug: "kesavananda",
      rationale:
        "Kesavananda Bharati (1973) established the Basic Structure limit on Article 368 constitutional amendments.",
    },
    {
      id: "kb-q12",
      type: "crosscase",
      conceptTags: ["judicial_review", "basic_structure"],
      prompt:
        "Which 13-Judge Constitution Bench ruling established constitutional supremacy over parliamentary constituent power?",
      options: [
        { slug: "maneka", label: "Maneka Gandhi v. Union of India (1978)" },
        { slug: "kesavananda", label: "Kesavananda Bharati v. State of Kerala (1973)" },
        { slug: "ratlam", label: "Municipal Council, Ratlam v. Vardhichand (1980)" },
        { slug: "vishaka", label: "Vishaka v. State of Rajasthan (1997)" },
      ],
      answerSlug: "kesavananda",
      rationale:
        "Kesavananda Bharati (1973) remains the defining 13-judge authority on constitutional supremacy.",
    },
  ],
};
