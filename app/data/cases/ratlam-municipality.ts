import type { LandmarkCase } from "@/app/types/case";

export const ratlamCase: LandmarkCase = {
  slug: "ratlam",
  name: "Municipal Council, Ratlam v. Vardhichand (1980)",
  shortTitle: "Ratlam Municipality (1980)",
  year: 1980,
  citation: "AIR 1980 SC 1622 • Justice V.R. Krishna Iyer",
  benchSize: "2-Judge Bench",
  articles: "Sec. 133 CrPC (now Sec. 152 BNSS) & Art. 21",
  difficulty: "Public Interest & Environment",
  estimatedMinutes: "20–30 min",
  badgeTitle: "Public Health Scholar",
  badgeIcon: "🌿",
  heroImage: "/images/storyboard/ratlam-case.jpg",
  constitutionalBackground:
    "Local municipalities frequently cited budgetary shortages to avoid building drains and sanitation facilities, threatening community health and dignity.",
  plainEnglishBackground:
    "A town left raw sewage flowing in open drains beside homes and blamed an empty budget. The Supreme Court had to decide whether a city can excuse failing basic public health duties by saying it has no money.",
  conceptTags: ["public_duty", "art21"],
  updatedLawNote: {
    title: "Updated Criminal Procedure Law (July 2024)",
    oldProvision: "Section 133 of the Code of Criminal Procedure, 1973 (CrPC)",
    newProvision: "Section 152 of the Bharatiya Nagarik Suraksha Sanhita, 2023 (BNSS)",
    effectiveDate: "1 July 2024",
    summary:
      "Note for current practice: From 1 July 2024, the CrPC was replaced by the BNSS; Section 152 BNSS carries forward the Magistrate's conditional order power for removing public nuisances (substantively corresponding to Section 133 CrPC).",
    todoVerify: "TODO-verify: Cross-check Section 152 BNSS text line-by-line against Gazette Bare Act vs. Section 133 CrPC.",
  },
  commonMisconceptions: [
    {
      id: "rt-misc-1",
      myth: "If a municipality proves its budget is in deficit, a Magistrate cannot order sanitation works.",
      reality:
        "Summary: Justice Krishna Iyer held that mandatory statutory duties protecting public health and human dignity cannot be defeated by pleading financial inability.",
      conceptTag: "public_duty",
    },
    {
      id: "rt-misc-2",
      myth: "Section 133 CrPC (now Section 152 BNSS) can only punish private individuals, not local governments.",
      reality:
        "Summary: The Court confirmed Magistrates have affirmative power over municipal corporations too, directing time-bound low-cost sanitation schemes.",
      conceptTag: "public_duty",
    },
    {
      id: "rt-misc-3",
      myth: "Section 133 CrPC is still the active statutory citation for new complaints today.",
      reality:
        "Summary: While the 1980 judgment interpreted Section 133 CrPC, from 1 July 2024 new proceedings invoke its successor—Section 152 of the BNSS, 2023.",
      conceptTag: "public_duty",
    },
  ],
  facts: [
    "Residents of Ward No. 12 in Ratlam, Madhya Pradesh, suffered from overflowing open drains, stinking filth, industrial effluent, and no public toilets.",
    "Led by Vardhichand, citizens petitioned the Sub-Divisional Magistrate under Section 133 of the Code of Criminal Procedure (now Section 152 BNSS) to abate the public nuisance.",
    "The Magistrate ordered the Municipality to build drains and public latrines. The Municipality appealed, pleading lack of financial funds.",
    "Legal Issue: Can a statutory municipal body escape its mandatory duty to provide basic sanitation by pleading lack of funds?",
  ],
  exhibits: [
    {
      id: "sec133",
      title: "Section 133 CrPC, 1973 (Public Nuisance)",
      classification: "Primary law",
      summary:
        "Summary: Empowered an Executive Magistrate under the Code of Criminal Procedure, 1973 to pass conditional and final orders directing local bodies or persons to abate public nuisances.",
      plainEnglish:
        "This 1973 criminal procedure rule in force during the 1980 hearing let a local Magistrate order authorities or owners to clean up dangerous public health nuisances.",
      extract:
        "Summary: Public nuisance harming community health empowered Magistrate intervention under Section 133 CrPC to compel statutory remediation (for current 2024+ practice, see Updated Law Note: Sec. 152 BNSS).",
      sourceLabel: "Code of Criminal Procedure, 1973",
      sourceLocator: "Sec. 133 CrPC (1973)",
      sourceUrl: "https://www.indiacode.nic.in/",
      sourceStatus: "widely-reported-citation-pending",
    },
    {
      id: "municipal-act",
      title: "M.P. Municipalities Act — Statutory Duty",
      classification: "Primary law",
      summary:
        "Summary: Places an affirmative, obligatory duty on the Municipal Council to construct drains and maintain public sanitation.",
      plainEnglish:
        "The town's own municipal law made building drains and keeping streets sanitary a mandatory duty, not an optional favor.",
      extract:
        "Summary: Statutory duties affecting human health cannot be treated as discretionary spending.",
      sourceLabel: "Supreme Court Judgment",
      sourceLocator: "AIR 1980 SC 1622",
      sourceUrl: "https://main.sci.gov.in/",
      sourceStatus: "widely-reported-citation-pending",
    },
    {
      id: "ward12",
      title: "Ward No. 12 Inspection Record",
      classification: "Historical fact",
      summary:
        "Summary: Residents lived amid stagnant sewage, mosquito breeding grounds, and factory discharge with zero public sanitation.",
      plainEnglish:
        "The Magistrate visited Ward 12 personally and saw stagnant waste and industrial discharge threatening residents' health.",
      extract:
        "Summary: The Magistrate personally inspected the locality before ordering time-bound remedial construction.",
      sourceLabel: "Supreme Court Judgment",
      sourceLocator: "Factual Background",
      sourceUrl: "https://main.sci.gov.in/",
      sourceStatus: "widely-reported-citation-pending",
    },
    {
      id: "art21-dignity",
      title: "Article 21 & Directive Principles (Art. 47)",
      classification: "Primary law",
      summary:
        "Summary: Post-Maneka jurisprudence connects human dignity under Article 21 with the State's public health responsibility.",
      plainEnglish:
        "Living in open sewage violates human dignity protected by Article 21 and the Constitution's public health goals.",
      extract:
        "Summary: Decency and human dignity are constitutional imperatives guiding how statutory public duties are enforced.",
      sourceLabel: "Constitution of India",
      sourceLocator: "Articles 21 & 47",
      sourceUrl: "https://legislative.gov.in/constitution-of-india/",
      sourceStatus: "widely-reported-citation-pending",
    },
    {
      id: "timebound-scheme",
      title: "Magistrate's Time-Bound Sanitation Plan",
      classification: "Teaching note",
      summary:
        "Summary: The Supreme Court approved a practical, low-cost phased timetable supervised by the Magistrate rather than an impossible overnight order.",
      plainEnglish:
        "Instead of letting the city do nothing or demanding an overnight miracle, the Court enforced a realistic, step-by-step low-cost timetable.",
      extract:
        "Summary: Judicial realism paired low-cost sanitation design with strict deadlines and state government support.",
      sourceLabel: "Supreme Court Judgment",
      sourceLocator: "Operative Directions",
      sourceUrl: "https://main.sci.gov.in/",
      sourceStatus: "widely-reported-citation-pending",
      postPronouncementOnly: true,
    },
  ],
  storyboard: [
    {
      id: "rt-s1",
      sceneNumber: 1,
      sceneLabel: "Scene 1: Ward No. 12, Ratlam",
      location: "Ratlam, Madhya Pradesh",
      titleTone: "gold",
      imageSrc: "/images/storyboard/ratlam-case.jpg",
      imageAlt: "Residents of Ratlam confronting overflowing municipal drains",
      speaker: "Ward 12 Residents (Dramatised Summary)",
      dialogue:
        "Open drains and factory waste are flooding our streets. The Municipality refuses to act!",
      narration:
        "Scene 1, Ratlam, Madhya Pradesh. Families in Ward 12 live beside open drains choked with sewage and industrial effluent, with no public toilets nearby.",
      calloutBadge: "Public Health Crisis",
      panelType: "dialogue",
      cameraPreset: "hall",
    },
    {
      id: "rt-s2",
      sceneNumber: 2,
      sceneLabel: "Scene 2: In the Supreme Court",
      location: "Sec. 133 CrPC Appeal",
      title: "Municipal Council, Ratlam v. Vardhichand (1980)",
      titleTone: "navy",
      imageSrc: "/images/courtroom/supreme-court.jpg",
      imageAlt: "Supreme Court hearing the municipal sanitation appeal",
      speaker: "Municipality’s Counsel (Summary)",
      dialogue:
        "Summary: Our treasury lacks the funds required to construct an entire drainage and sanitation network.",
      secondarySpeaker: "Residents’ Counsel (Summary)",
      secondaryDialogue:
        "Summary: Public health and human dignity are mandatory statutory duties—lack of funds is no excuse!",
      narration:
        "Scene 2. The Municipality appeals the Magistrate's Section 133 CrPC order, pleading financial poverty. Residents argue statutory public health duties are non-negotiable.",
      calloutBadge: "Sec. 133 CrPC (Now 152 BNSS)",
      panelType: "argument",
      cameraPreset: "state",
    },
    {
      id: "rt-s3",
      sceneNumber: 3,
      sceneLabel: "Scene 3: The Judgment",
      location: "Justice V.R. Krishna Iyer",
      title: "The Court Held:",
      titleTone: "gold",
      imageSrc: "/images/storyboard/maneka-judgment.jpg",
      imageAlt: "Supreme Court bench delivering the Ratlam sanitation ruling",
      speaker: "Justice V.R. Krishna Iyer (Summary)",
      dialogue:
        "Summary: Decency and dignity are non-negotiable facets of human rights. A municipality cannot plead poverty to evade statutory sanitation duties.",
      bullets: [
        "Statutory bodies cannot plead lack of funds to evade mandatory public health duties.",
        "Magistrates hold wide affirmative power under Sec. 133 CrPC (now Sec. 152 BNSS) to abate public nuisance.",
        "Human dignity and clean surroundings fall within constitutional life values.",
      ],
      narration:
        "Scene 3, The Judgment. Justice V.R. Krishna Iyer holds that human dignity is non-negotiable and directs the Ratlam Municipality to execute a time-bound sanitation plan.",
      panelType: "holding",
      cameraPreset: "bench",
    },
    {
      id: "rt-s3-takeaway",
      sceneNumber: 3,
      sceneLabel: "Game Takeaway",
      title: "Game Takeaway",
      titleTone: "purple",
      imageSrc: "/images/storyboard/ratlam-case.jpg",
      imageAlt: "Ratlam Municipality takeaway",
      dialogue:
        "Ratlam Municipality (1980) established that civic authorities owe enforceable duties to protect public health and environmental dignity regardless of budget excuses.",
      narration:
        "Game Takeaway: Civic authorities owe enforceable duties to protect public health and environmental dignity regardless of budget excuses.",
      panelType: "takeaway",
      cameraPreset: "hall",
    },
  ],
  arguments: {
    petitionerTitle: "Residents’ Submissions (Vardhichand)",
    petitionerPoints: [
      "Open drains and filth create a severe public nuisance threatening community health.",
      "Section 133 CrPC (now Section 152 BNSS) empowers a Magistrate to direct removal of public nuisances.",
      "Maintaining clean drains and sanitation is an obligatory statutory duty of the Municipality.",
    ],
    petitionerPlainPoints: [
      "Overflowing sewage and factory waste are an immediate health hazard to residents.",
      "Magistrates have clear legal power to order local bodies to remove public nuisances.",
      "Providing basic drains and sanitation is a mandatory legal duty, not optional.",
    ],
    stateTitle: "Municipality’s Submissions",
    statePoints: [
      "The Municipal Council lacks sufficient funds and faces competing budget priorities.",
      "Constructing drainage networks and public toilets requires major capital and time.",
      "Criminal courts under Section 133 CrPC should not dictate municipal spending.",
    ],
    statePlainPoints: [
      "The town says it does not have enough money in its treasury for major construction.",
      "Building full drainage systems takes time and large capital.",
      "Magistrates should not force cities how to spend limited municipal budgets.",
    ],
    keyQuestions: [
      "Can a municipal council plead lack of funds to avoid statutory sanitation duties?",
      "Does Section 133 CrPC (now Section 152 BNSS) empower a Magistrate to issue affirmative civic directions?",
      "How does public sanitation connect to human dignity?",
    ],
  },
  decisions: [
    {
      id: "duty",
      prompt: "How should courts treat a statutory body pleading lack of funds?",
      options: [
        { id: "reject", label: "Reject financial inability as an excuse for neglecting mandatory health duties" },
        { id: "excuse", label: "Exempt the municipality until surplus revenue arrives" },
      ],
    },
    {
      id: "remedy",
      prompt: "What judicial remedy works best under Sec. 133 CrPC (now Sec. 152 BNSS)?",
      options: [
        { id: "phased", label: "Enforce a practical, time-bound low-cost sanitation & drainage plan" },
        { id: "fine", label: "Only impose a symbolic fine with no drains built" },
      ],
    },
  ],
  predictionPrompt:
    "Before the Bench rules: How should the Supreme Court decide when Ratlam Municipality pleads lack of funds against the Magistrate's sanitation order?",
  predictionOptions: [
    {
      id: "pred-excuse",
      label:
        "Set aside the Magistrate's order: courts cannot compel a municipality to spend money it lacks.",
      isCorrect: false,
      explanation:
        "The Court rejected financial inability as an excuse where mandatory statutory public health duties are concerned.",
    },
    {
      id: "pred-compel",
      label:
        "Uphold the Magistrate's order with a time-bound, practical low-cost plan: lack of funds cannot excuse mandatory public health duties.",
      isCorrect: true,
      explanation:
        "Exact holding: human dignity and statutory sanitation duties are non-negotiable, enforced through a realistic phased schedule.",
    },
    {
      id: "pred-residents-pay",
      label:
        "Direct Ward 12 residents to construct the municipal drainage network at their own expense.",
      isCorrect: false,
      explanation:
        "Statutory municipal responsibility cannot be shifted onto citizens suffering from public nuisance.",
    },
  ],
  authorityChallenges: [
    {
      id: "rt-auth-1",
      judgeRole: "Justice Krishna Iyer (Bench 4)",
      topic: "Magistrate's Power Over Public Nuisance",
      questionSummary:
        "Counsel, the Municipality claims a Magistrate cannot issue affirmative construction orders to a local government. Which statutory authority empowers the Magistrate?",
      hint: "Cite the public-nuisance removal provision (historically CrPC, updated under BNSS 2023).",
      hand: [
        {
          id: "rt-card-sec133",
          title: "Sec. 133 CrPC (now Sec. 152 BNSS)",
          citation: "CrPC 1973 / BNSS 2023",
          summary: "Summary: Authorizes Magistrates to pass conditional and final orders removing public nuisances.",
          conceptTags: ["public_duty"],
        },
        {
          id: "rt-card-art368",
          title: "Article 368 Amending Power",
          citation: "Constitution of India",
          summary: "Summary: Governs Parliament's constitutional amendment power.",
          conceptTags: ["basic_structure"],
        },
        {
          id: "rt-card-passports",
          title: "Section 10(3)(c) Passports Act",
          citation: "Passports Act 1967",
          summary: "Summary: Passport impounding in public interest.",
          conceptTags: ["procedural_fairness"],
        },
        {
          id: "rt-card-cedaw",
          title: "CEDAW Convention",
          citation: "UN Treaty",
          summary: "Summary: Eliminating workplace discrimination against women.",
          conceptTags: ["gender_equality"],
        },
      ],
      bestId: "rt-card-sec133",
      why: {
        "rt-card-sec133": "Exact statutory anchor! Section 133 CrPC (now Section 152 BNSS) equips Magistrates to compel abatement of public health nuisances.",
        "rt-card-art368": "Article 368 governs constitutional amendments, not municipal sanitation.",
        "rt-card-passports": "The Passports Act belongs to Maneka Gandhi.",
        "rt-card-cedaw": "CEDAW applies to gender equality, not municipal drains.",
      },
    },
    {
      id: "rt-auth-2",
      judgeRole: "Bench 2 (Statutory & Constitutional Duty)",
      topic: "Pleading Poverty vs. Human Dignity",
      questionSummary:
        "Why does an empty municipal treasury fail to defeat the residents' claim when funds are genuinely scarce?",
      hint: "Pair the Municipality's obligatory statutory duty with Article 21 human dignity.",
      hand: [
        {
          id: "rt-card-dignity",
          title: "Mandatory Municipal Duty + Art. 21 Dignity",
          citation: "M.P. Municipalities Act & Art. 21",
          summary: "Summary: Decency and human dignity make statutory health duties obligatory despite budget strain.",
          conceptTags: ["public_duty", "art21"],
        },
        {
          id: "rt-card-gopalan",
          title: "A.K. Gopalan Silo Doctrine",
          citation: "AIR 1950 SC 27",
          summary: "Summary: Overruled formalist reading of Article 21.",
          conceptTags: ["art21"],
        },
        {
          id: "rt-card-art110",
          title: "Article 110 Money Bills",
          citation: "Constitution of India",
          summary: "Summary: Parliamentary classification of Money Bills.",
          conceptTags: ["judicial_review"],
        },
        {
          id: "rt-card-pleasure",
          title: "Article 310 Pleasure Doctrine",
          citation: "Constitution of India",
          summary: "Summary: Civil servant tenure.",
          conceptTags: ["procedural_fairness"],
        },
      ],
      bestId: "rt-card-dignity",
      why: {
        "rt-card-dignity": "Strong advocacy! Mandatory municipal duties protecting Article 21 human dignity cannot be excused by budget shortfalls.",
        "rt-card-gopalan": "Gopalan's formalism was rejected in Maneka Gandhi.",
        "rt-card-art110": "Article 110 has no bearing on municipal sanitation.",
        "rt-card-pleasure": "Article 310 governs civil service tenure.",
      },
    },
    {
      id: "rt-auth-3",
      judgeRole: "Bench 3 (Remedial Craft)",
      topic: "Enforceable Sanitation Remedy",
      questionSummary:
        "If building a massive underground sewer overnight is financially impossible, what judicial remedy ensures real relief without empty orders?",
      hint: "Look for a supervised, phased, low-cost timetable involving State assistance.",
      hand: [
        {
          id: "rt-card-phased",
          title: "Time-Bound Low-Cost Phased Scheme",
          citation: "Ratlam Remedial Model",
          summary: "Summary: Court-supervised phased deadlines for low-cost drains, mosquito control, and latrines.",
          conceptTags: ["public_duty"],
        },
        {
          id: "rt-card-symbolic",
          title: "Symbolic Rs. 100 Fine Only",
          citation: "Distractor",
          summary: "Summary: Penalizes once without fixing the open drains.",
          conceptTags: ["public_duty"],
        },
        {
          id: "rt-card-satwant",
          title: "Satwant Singh Travel Right",
          citation: "AIR 1967 SC 1836",
          summary: "Summary: Right to travel abroad.",
          conceptTags: ["art21"],
        },
        {
          id: "rt-card-24th",
          title: "24th Constitutional Amendment",
          citation: "1971 Amendment",
          summary: "Summary: Related to Article 368 amending power.",
          conceptTags: ["basic_structure"],
        },
      ],
      bestId: "rt-card-phased",
      why: {
        "rt-card-phased": "Exact match! Justice Krishna Iyer crafted a practical, time-bound, low-cost sanitation timetable with State aid.",
        "rt-card-symbolic": "A symbolic fine leaves citizens living in sewage.",
        "rt-card-satwant": "Satwant Singh concerns passport travel.",
        "rt-card-24th": "The 24th Amendment belongs to Kesavananda Bharati.",
      },
    },
  ],
  argumentRubric: [
    {
      id: "issue",
      label: "Issue Spotted",
      promptHint: "Frame whether a municipality can plead financial inability to set aside a Section 133 CrPC sanitation order.",
      keywords: ["municipality", "funds", "drains", "sanitation", "whether", "nuisance", "issue"],
      weight: 1,
    },
    {
      id: "rule",
      label: "Rule Stated",
      promptHint: "Cite Section 133 CrPC (1973) in force in 1980, municipal statutory duty, and Article 21 human dignity.",
      keywords: ["133", "crpc", "21", "dignity", "mandatory", "statutory", "article"],
      weight: 1,
    },
    {
      id: "application",
      label: "Applied to Facts",
      promptHint: "Connect those statutory and constitutional provisions directly to Ward 12's sewage hazard and fiscal limits.",
      keywords: ["ward 12", "sewage", "time-bound", "phased", "low-cost", "poverty", "magistrate", "drains"],
      weight: 1,
    },
    {
      id: "counter",
      label: "Counter Anticipated",
      promptHint: "Anticipate the opposing argument on municipal treasury limits, feasibility, or judicial scope.",
      keywords: ["budget", "treasury", "however", "financial", "state aid", "feasible", "realistic", "even if"],
      weight: 1,
    },
  ],
  judgment: {
    headline:
      "Decency and dignity are non-negotiable facets of human rights—a municipality cannot plead poverty to evade public sanitation.",
    plainEnglishHeadline:
      "Human dignity comes first: a local government cannot use an empty budget as an excuse to leave communities in unsafe, unsanitary conditions.",
    reasoning:
      "Summary: Justice V.R. Krishna Iyer held that statutory obligations to maintain public health override budgetary excuses, affirming the Magistrate’s authority under Section 133 CrPC (carried forward in Section 152 BNSS) to mandate time-bound drains and public latrines.",
    holdings: [
      "Lack of funds does not excuse non-performance of mandatory statutory public health duties.",
      "Section 133 CrPC (now Section 152 BNSS) empowers Magistrates to compel affirmative municipal action.",
      "Social justice requires clean, dignified living conditions under Article 21 values.",
    ],
    outcome:
      "The Magistrate’s order was upheld with a supervised, practical schedule for drains, mosquito abatement, and public sanitation.",
    takeaway:
      "Ratlam Municipality (1980) turned criminal nuisance law into a vibrant constitutional tool for environmental and civic accountability.",
    officialPdfUrl: "https://main.sci.gov.in/",
    holdingSources: [
      {
        holdingIndex: 0,
        exhibitId: "municipal-act",
        citationNote: "Mandatory municipal sanitation duty overriding plea of lack of funds",
      },
      {
        holdingIndex: 1,
        exhibitId: "sec133",
        citationNote: "Magistrate order under Section 133 CrPC (now Section 152 BNSS from 1 July 2024)",
      },
      {
        holdingIndex: 2,
        exhibitId: "art21-dignity",
        citationNote: "Public health & sanitation connected to Article 21 human dignity",
      },
    ],
  },
  proceeding: {
    templateId: "criminal_appeal_art136",
    recordStatus: "stub",
    docketReference: "TODO-verify: Appeal / SLP docket number against AIR 1980 SC 1622 / (1980) 4 SCC 162",
    benchComposition: {
      label: "Bench Composition (TODO-verify; 2-Judge Bench with Justice V.R. Krishna Iyer widely reported)",
      constitutionalProvision: "Appellate Jurisdiction (Bench & exact statutory/rule basis TODO-verify)",
      justices: [
        "TODO-verify: Full Bench roster from (1980) 4 SCC 162 (Justice V.R. Krishna Iyer widely reported as opinion author)",
      ],
      verificationStatus: "TODO-verify",
      verifyNote: "Stub record: verify exact docket, full Bench roster, High Court appeal chain, dates, and counsel from (1980) 4 SCC 162.",
    },
    preHearing: {
      filingMode: "TODO-verify: Appeal / SLP filing details by Municipal Council, Ratlam",
      aorAndScrutinyNote: "TODO-verify: Registry scrutiny and High Court judgment details.",
      listingAndNoticeNote: "TODO-verify: Special Leave / notice dates to Vardhichand & Respondents.",
      pleadingsExchangeNote: "TODO-verify: Appellant & Respondent written pleadings summary from report.",
      benchConstitutionNote: "TODO-verify: Bench assignment in Cause List (exact quorum & roster TODO-verify).",
      todoVerifyItems: [
        "TODO-verify: Exact docket number, lower court & High Court procedural history, and Supreme Court hearing dates.",
        "TODO-verify: Cross-check Section 152 BNSS, 2023 wording against Gazette bare Act.",
      ],
    },
    filings: {
      synopsisTitle: "Ratlam Municipality — Stub Chronology (Pending Primary Report Verification)",
      listOfDatesSummary: [
        { dateLabel: "Pre-1980 (TODO-verify)", event: "SDM initiated Section 133 CrPC nuisance proceedings on residents' petition.", verificationStatus: "TODO-verify" },
        { dateLabel: "1980 (TODO-verify dates)", event: "Supreme Court Bench decided appeal.", verificationStatus: "TODO-verify" },
        { dateLabel: "1 July 2024 (post-judgment update for Phase G)", event: "BNSS replaced CrPC (Sec. 133 CrPC → Sec. 152 BNSS — bare Act parity TODO-verify).", verificationStatus: "TODO-verify" },
      ],
      authoritiesCompilationIds: ["sec133", "municipal-act", "ward12", "art21-dignity"],
    },
    appearances: [
      {
        side: "petitioner",
        partyLabel: "Appellant (Municipal Council, Ratlam)",
        counselSummary: "TODO-verify: Counsel & AoR names from (1980) 4 SCC 162",
        verificationStatus: "TODO-verify",
      },
      {
        side: "respondent",
        partyLabel: "Respondents (Vardhichand & Residents)",
        counselSummary: "TODO-verify: Counsel & AoR names from (1980) 4 SCC 162",
        verificationStatus: "TODO-verify",
      },
    ],
    hasInterveners: false,
    opinions: [
      {
        id: "rt-op-main",
        author: "Justice V.R. Krishna Iyer (co-Judge concurrence TODO-verify)",
        stance: "unanimous",
        voteLabel: "2-Judge Bench (verify unanimity)",
        summary:
          "Summary: Rejected budget insufficiency as an excuse to avoid mandatory public-health sanitation duties and upheld time-bound Sec. 133 CrPC enforcement.",
        verificationStatus: "TODO-verify",
        verifyNote: "Stub: verify co-Judge agreement and exact compliance schedule from official judgment.",
      },
    ],
    postJudgment: {
      operativeOrder:
        "TODO-verify exact operative timetable/compliance intervals from AIR 1980 SC 1622.",
      consequence:
        "Summary: Confirmed mandatory municipal sanitation duties over fiscal inability pleas.",
      laterDevelopments: [
        "Statutory successor: Section 133 CrPC → Section 152 BNSS effective 1 July 2024 (TODO-verify bare Act parity).",
      ],
      doctrineLinkNote: "Links Maneka (1978) → Ratlam (1980) in Doctrine Map.",
    },
    todoVerify: [
      "Ratlam stub: Verify Criminal Appeal/SLP docket no., High Court chain, all dates, 2nd Justice, counsel names, operative timetable, and Sec. 152 BNSS bare Act parity.",
    ],
  },
  roles: [
    {
      id: "petitioner",
      label: "Residents’ Counsel",
      shortTitle: "Argue for Ward 12 Citizens",
      description: "Press for immediate enforcement of Sec. 133 CrPC (now Sec. 152 BNSS) against open sewage.",
      objective: "Prove mandatory civic duty overrides financial excuses",
      benchQuestion:
        "Hon’ble Judge: The Municipality says its treasury has no money. Why should the Court still compel action?",
      writtenPrompt:
        "Draft your IRAC submission explaining why Section 133 CrPC (now Sec. 152 BNSS) and Article 21 dignity override budget excuses.",
      options: [
        "Courts have no jurisdiction over municipal corporations.",
        "A mandatory statutory duty to protect public health cannot be defeated by pleading lack of funds.",
        "Residents should pay for and build city drains themselves.",
      ],
      correctIndex: 1,
      feedbackCorrect: "Strong reasoning! Mandatory public health duties cannot be defeated by budget pleas.",
      feedbackRetry: "Revisit the core holding: statutory duty to protect public health is obligatory.",
      cameraPreset: "petitioner",
    },
    {
      id: "state",
      label: "Municipality’s Counsel",
      shortTitle: "Argue for Ratlam Council",
      description: "Address resource constraints while proposing feasible compliance.",
      objective: "Balance fiscal limits with urgent phased sanitation",
      benchQuestion:
        "Hon’ble Judge: Can budgetary constraints justify leaving open sewage beside residential homes?",
      writtenPrompt:
        "Draft your IRAC submission proposing a low-cost, phased compliance plan that respects fiscal limits and human dignity.",
      options: [
        "Yes, financial shortage overrides all statutory duties.",
        "Funds are tight, so the Municipality should adopt a low-cost, phased sanitation scheme with State aid.",
        "Public sanitation is purely optional.",
      ],
      correctIndex: 1,
      feedbackCorrect: "Balanced advocacy! Phased, low-cost compliance respects both fiscal reality and human dignity.",
      feedbackRetry: "Leaving open sewage is unacceptable; look for constructive phased compliance.",
      cameraPreset: "state",
    },
    {
      id: "judge",
      label: "Presiding Judge",
      shortTitle: "Craft the Sanitation Order",
      description: "Issue a pragmatic, enforceable timetable protecting public health.",
      objective: "Uphold human dignity with time-bound judicial supervision",
      benchQuestion:
        "As Presiding Judge, what order best upholds human dignity and civic accountability?",
      writtenPrompt:
        "Draft your ratio decidendi enforcing a time-bound sanitation plan under Sec. 133 CrPC / Sec. 152 BNSS and Article 21.",
      options: [
        "Dismiss the residents’ complaint until municipal revenues grow.",
        "Direct the Municipality to construct drains and public toilets within a fixed timeframe.",
        "Abolish Section 133 of the CrPC.",
      ],
      correctIndex: 1,
      feedbackCorrect: "Exact match with Justice Krishna Iyer’s approach—time-bound civic enforcement!",
      feedbackRetry: "Dismissing the complaint leaves citizens exposed to health hazards.",
      cameraPreset: "bench",
    },
  ],
  questionBank: [
    {
      id: "rt-q1",
      type: "mcq",
      conceptTags: ["public_duty"],
      question: "Which body was ordered to provide drains and sanitation in the 1980 ruling?",
      options: [
        "Ratlam Municipal Council",
        "The Union Ministry of Finance",
        "A private housing society",
      ],
      correctIndex: 0,
      rationale: "The Ratlam Municipal Council bore the statutory duty under municipal law.",
    },
    {
      id: "rt-q2",
      type: "mcq",
      conceptTags: ["public_duty"],
      question: "Which CrPC section was invoked in 1980, and what is its updated BNSS equivalent from July 2024?",
      options: [
        "Section 133 CrPC → Section 152 BNSS",
        "Section 302 IPC → Section 110 BNSS",
        "Section 420 IPC → Section 368 BNSS",
      ],
      correctIndex: 0,
      rationale:
        "Section 133 CrPC empowered Magistrates against public nuisance; from 1 July 2024 it corresponds to Section 152 BNSS.",
    },
    {
      id: "rt-q3",
      type: "mcq",
      conceptTags: ["public_duty", "art21"],
      question: "Can a municipality plead lack of funds to escape basic sanitation duties?",
      options: [
        "Yes, whenever its annual budget shows a deficit",
        "No, statutory public health duties protecting human dignity cannot be evaded by lack of funds",
        "Only during monsoon months",
      ],
      correctIndex: 1,
      rationale:
        "Justice Krishna Iyer held that financial inability cannot excuse mandatory public health obligations.",
    },
    {
      id: "rt-q4",
      type: "mcq",
      conceptTags: ["public_duty"],
      question: "How did the Supreme Court make the sanitation order practical for a resource-strapped town?",
      options: [
        "Cancelled the drains completely",
        "Approved a time-bound, low-cost phased plan with State support",
        "Ordered residents to relocate",
      ],
      correctIndex: 1,
      rationale: "The Bench paired strict deadlines with low-cost engineering and State government aid.",
    },
    {
      id: "rt-q5",
      type: "authority",
      conceptTags: ["public_duty"],
      prompt:
        "Residents face toxic stagnant sewage in their street today (post-July 2024) and want an Executive Magistrate to issue a conditional order. Which current statutory authority applies?",
      hand: [
        {
          id: "rt-c-bnss152",
          title: "Section 152 BNSS, 2023 (ex-Sec. 133 CrPC)",
          citation: "BNSS 2023",
          summary: "Summary: Current statutory provision empowering Magistrates to remove public nuisances.",
          conceptTags: ["public_duty"],
        },
        {
          id: "rt-c-art368",
          title: "Article 368 Amending Clause",
          citation: "Constitution of India",
          summary: "Summary: Governs constitutional amendments.",
          conceptTags: ["basic_structure"],
        },
        {
          id: "rt-c-passports",
          title: "Section 10(3)(c) Passports Act",
          citation: "Passports Act 1967",
          summary: "Summary: Passport impounding power.",
          conceptTags: ["procedural_fairness"],
        },
        {
          id: "rt-c-cedaw",
          title: "CEDAW Convention",
          citation: "UN Treaty",
          summary: "Summary: Gender equality convention.",
          conceptTags: ["gender_equality"],
        },
      ],
      bestId: "rt-c-bnss152",
      why: {
        "rt-c-bnss152": "Correct—Section 152 BNSS replaced Section 133 CrPC from July 2024 for public nuisance removal orders.",
        "rt-c-art368": "Article 368 concerns constitutional amendments.",
        "rt-c-passports": "Passports Act governs travel documents.",
        "rt-c-cedaw": "CEDAW concerns workplace gender equality.",
      },
      rationale:
        "Section 152 BNSS is the active successor to Section 133 CrPC for Magistrate public nuisance orders.",
    },
    {
      id: "rt-q6",
      type: "authority",
      conceptTags: ["art21", "public_duty"],
      prompt:
        "Which constitutional linkage elevates clean municipal sanitation from mere local administration to an enforceable human right?",
      hand: [
        {
          id: "rt-c-art21",
          title: "Article 21 Human Dignity + Mandatory Statutory Duty",
          citation: "Constitution & Ratlam (1980)",
          summary: "Summary: Decency and dignity under Art. 21 reinforce statutory public health duties.",
          conceptTags: ["art21", "public_duty"],
        },
        {
          id: "rt-c-gopalan",
          title: "A.K. Gopalan Formalism",
          citation: "AIR 1950 SC 27",
          summary: "Summary: Overruled formalist reading of Article 21.",
          conceptTags: ["art21"],
        },
        {
          id: "rt-c-art110",
          title: "Article 110 Money Bills",
          citation: "Constitution of India",
          summary: "Summary: Money Bill definition.",
          conceptTags: ["judicial_review"],
        },
        {
          id: "rt-c-art310",
          title: "Article 310 Pleasure Doctrine",
          citation: "Constitution of India",
          summary: "Summary: Civil service tenure.",
          conceptTags: ["procedural_fairness"],
        },
      ],
      bestId: "rt-c-art21",
      why: {
        "rt-c-art21": "Exact—Ratlam grounded public sanitation in Article 21 human dignity and obligatory municipal statutes.",
        "rt-c-gopalan": "Gopalan narrowed Article 21 rather than expanding dignity.",
        "rt-c-art110": "Article 110 defines Money Bills.",
        "rt-c-art310": "Article 310 governs civil servants.",
      },
      rationale:
        "Post-Maneka Article 21 dignity underpins Ratlam's insistence on decent living conditions.",
    },
    {
      id: "rt-q7",
      type: "transfer",
      conceptTags: ["public_duty", "art21"],
      scenario:
        "A town panchayat leaves toxic garbage piled outside a primary school for months. When citizens seek a Magistrate order under Section 152 BNSS, the panchayat replies that its annual grant was exhausted on road paving.",
      prompt:
        "Apply Ratlam Municipality: how should the Magistrate rule, and how can the order address the panchayat's budget plea?",
      rubric: [
        {
          id: "issue",
          label: "Issue Spotted",
          promptHint: "Identify whether exhausted funds excuse removing toxic waste near a school.",
          keywords: ["panchayat", "garbage", "school", "funds", "budget", "whether", "nuisance"],
          weight: 1,
        },
        {
          id: "rule",
          label: "Rule Stated",
          promptHint: "Cite Ratlam, Section 152 BNSS (ex-133 CrPC), and Article 21 human dignity.",
          keywords: ["ratlam", "152", "133", "bnss", "21", "dignity", "mandatory"],
          weight: 1,
        },
        {
          id: "application",
          label: "Applied to Facts",
          promptHint: "Reject the budget excuse and order time-bound clearance/remediation.",
          keywords: ["reject", "time-bound", "order", "clean", "excuse", "health"],
          weight: 1,
        },
        {
          id: "counter",
          label: "Counter Anticipated",
          promptHint: "Address the exhausted grant by ordering a low-cost phased schedule / State assistance.",
          keywords: ["phased", "low-cost", "state", "grant", "however", "schedule"],
          weight: 1,
        },
      ],
      modelSummary:
        "Summary: Under Ratlam Municipality (1980) and Section 152 BNSS (replacing Section 133 CrPC), a town panchayat cannot evade mandatory public health duties by pleading exhausted funds. The Magistrate must compel cleanup via a practical, time-bound low-cost plan, seeking State aid if needed, to protect children's health and Article 21 dignity.",
      rationale:
        "Ratlam applies directly to civic bodies pleading competing budget priorities against public health hazards.",
    },
    {
      id: "rt-q8",
      type: "transfer",
      conceptTags: ["public_duty", "art21"],
      scenario:
        "A private factory discharges untreated dye into a residential canal while the local municipal board claims it lacks staff to enforce drainage rules.",
      prompt:
        "Apply Ratlam Municipality to assess both the factory's nuisance and the municipal board's excuse.",
      rubric: [
        {
          id: "issue",
          label: "Issue Spotted",
          promptHint: "Identify industrial pollution + municipal inaction.",
          keywords: ["factory", "dye", "canal", "municipal", "staff", "nuisance"],
          weight: 1,
        },
        {
          id: "rule",
          label: "Rule Stated",
          promptHint: "Cite Section 152 BNSS / 133 CrPC, Ratlam, and Article 21 clean environment.",
          keywords: ["ratlam", "152", "133", "21", "public health", "duty"],
          weight: 1,
        },
        {
          id: "application",
          label: "Applied to Facts",
          promptHint: "Order the factory to stop/treat discharge and the board to enforce drainage.",
          keywords: ["stop", "treat", "enforce", "time-bound", "remediate", "cannot"],
          weight: 1,
        },
        {
          id: "counter",
          label: "Counter Anticipated",
          promptHint: "Address the staff shortage excuse.",
          keywords: ["staff", "resource", "however", "excuse", "phased", "state"],
          weight: 1,
        },
      ],
      modelSummary:
        "Summary: Ratlam itself involved industrial effluent alongside municipal neglect. Neither resource/staff shortages nor industrial excuses defeat Section 152 BNSS (ex-133 CrPC) orders requiring abatement and clean surroundings under Article 21.",
      rationale:
        "Ratlam held both municipal authorities and polluting industries accountable under Magistrate nuisance orders.",
    },
    {
      id: "rt-q9",
      type: "flaw",
      conceptTags: ["public_duty"],
      prompt: "Spot the flaw in this municipal lawyer's argument:",
      argument:
        "Because Section 133 CrPC sits in a criminal procedure code, a Magistrate has zero authority to issue affirmative orders to a statutory municipal corporation—the Magistrate may only fine private citizens.",
      flaws: [
        "Ratlam explicitly held that Section 133 CrPC (now Section 152 BNSS) empowers Magistrates to compel affirmative public health duties from municipal bodies.",
        "Municipalities are exempt from all laws passed by Parliament.",
        "Only the Election Commission can regulate municipal drains.",
      ],
      correctFlawIndex: 0,
      rationale:
        "Ratlam transformed Section 133 CrPC (now Section 152 BNSS) into an affirmative civic accountability tool binding local authorities.",
    },
    {
      id: "rt-q10",
      type: "flaw",
      conceptTags: ["public_duty", "art21"],
      prompt: "Spot the flaw in this proposed judicial order:",
      argument:
        "Since Ward 12 residents proved the town's drains are overflowing, I hereby dismiss their petition until the Ratlam Municipality shows a budget surplus next decade.",
      flaws: [
        "Delaying relief for budget surplus ignores Ratlam's core rule that lack of funds never excuses mandatory public health duties.",
        "Magistrates cannot inspect Ward 12 personally.",
        "Article 21 only applies to passport disputes.",
      ],
      correctFlawIndex: 0,
      rationale:
        "Human dignity is non-negotiable; courts must order time-bound, low-cost compliance rather than postponing public health.",
    },
    {
      id: "rt-q11",
      type: "crosscase",
      conceptTags: ["public_duty", "art21"],
      prompt:
        "Citizens live beside overflowing open sewage and the civic body pleads an empty treasury. Which precedent directly defeats the 'lack of funds' defense?",
      options: [
        { slug: "maneka", label: "Maneka Gandhi v. Union of India (1978)" },
        { slug: "kesavananda", label: "Kesavananda Bharati v. State of Kerala (1973)" },
        { slug: "ratlam", label: "Municipal Council, Ratlam v. Vardhichand (1980)" },
        { slug: "vishaka", label: "Vishaka v. State of Rajasthan (1997)" },
      ],
      answerSlug: "ratlam",
      rationale:
        "Ratlam Municipality (1980) established that civic bodies cannot plead poverty to evade mandatory sanitation duties.",
    },
    {
      id: "rt-q12",
      type: "crosscase",
      conceptTags: ["art21", "public_duty"],
      prompt:
        "Which precedent extended post-Maneka Article 21 human dignity into local environmental and public health accountability?",
      options: [
        { slug: "maneka", label: "Maneka Gandhi v. Union of India (1978)" },
        { slug: "kesavananda", label: "Kesavananda Bharati v. State of Kerala (1973)" },
        { slug: "ratlam", label: "Municipal Council, Ratlam v. Vardhichand (1980)" },
        { slug: "vishaka", label: "Vishaka v. State of Rajasthan (1997)" },
      ],
      answerSlug: "ratlam",
      rationale:
        "Ratlam (1980) applied Article 21 dignity values to compel local municipal sanitation.",
    },
  ],
};
