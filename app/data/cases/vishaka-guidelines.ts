import type { LandmarkCase } from "@/app/types/case";

export const vishakaCase: LandmarkCase = {
  slug: "vishaka",
  name: "Vishaka v. State of Rajasthan (1997)",
  shortTitle: "Vishaka Guidelines (1997)",
  year: 1997,
  citation: "AIR 1997 SC 3011 • 3-Judge Bench",
  benchSize: "3-Judge Bench (CJI J.S. Verma)",
  articles: "Articles 14, 15, 19(1)(g) & 21",
  difficulty: "Gender Justice & Rights",
  estimatedMinutes: "20–30 min",
  badgeTitle: "Equality Advocate",
  badgeIcon: "⚖️",
  heroImage: "/images/storyboard/vishaka-case.jpg",
  constitutionalBackground:
    "In 1997, India lacked specific statutory legislation addressing sexual harassment of women at workplaces, leaving a major enforcement vacuum.",
  plainEnglishBackground:
    "In 1997, there was no law in India specifically protecting women from workplace sexual harassment. When women's groups brought a PIL to the Supreme Court, the judges had to decide: wait for Parliament, or create binding rules immediately?",
  conceptTags: ["art14", "art19", "art21", "gender_equality", "legislative_vacuum"],
  commonMisconceptions: [
    {
      id: "vk-misc-1",
      myth: "The Vishaka Guidelines were merely non-binding moral advice until the POSH Act, 2013 passed.",
      reality:
        "Summary: Under Article 141, the Supreme Court declared the Vishaka Guidelines to be binding and enforceable law across all public and private workplaces until Parliament legislated.",
      conceptTag: "legislative_vacuum",
    },
    {
      id: "vk-misc-2",
      myth: "International treaties like CEDAW automatically override Indian statutes.",
      reality:
        "Summary: The Court used CEDAW harmoniously to interpret and enrich Fundamental Rights only where no domestic statutory conflict existed.",
      conceptTag: "gender_equality",
    },
    {
      id: "vk-misc-3",
      myth: "Vishaka only protects government employees.",
      reality:
        "Summary: The Guidelines expressly covered both public and private sector workplaces, including unorganized settings.",
      conceptTag: "gender_equality",
    },
  ],
  facts: [
    "Bhanwari Devi, a grassroots social worker in Rajasthan, was brutally assaulted while working to stop child marriage.",
    "Women’s rights collectives led by Vishaka filed a Public Interest Litigation (PIL) under Article 32 seeking enforceable protection for working women.",
    "No domestic Act specifically prevented workplace sexual harassment at the time.",
    "Legal Issue: Can the Supreme Court frame binding guidelines under Articles 32 and 141 to protect Fundamental Rights until Parliament enacts a law?",
  ],
  exhibits: [
    {
      id: "cedaw",
      title: "CEDAW International Convention",
      classification: "Primary law",
      summary:
        "Summary: The UN Convention on the Elimination of All Forms of Discrimination Against Women, ratified by India.",
      plainEnglish:
        "India had signed this UN women's rights treaty; the Court used it to define what equality requires at work.",
      extract:
        "Summary: International conventions consistent with Fundamental Rights can be read into constitutional protections to fill domestic legislative gaps.",
      sourceLabel: "United Nations / SC Citation",
      sourceLocator: "AIR 1997 SC 3011",
      sourceUrl: "https://main.sci.gov.in/",
      sourceStatus: "widely-reported-citation-pending",
    },
    {
      id: "art141",
      title: "Articles 32 & 141 — Supreme Court Writ & Law Declaration",
      classification: "Primary law",
      summary:
        "Summary: Article 32 empowers citizens to petition the Supreme Court directly to enforce Fundamental Rights, and Article 141 declares Supreme Court law binding on all courts in India.",
      plainEnglish:
        "Article 32 lets citizens ask the Supreme Court to protect rights, and Article 141 makes Supreme Court declarations binding across India.",
      extract:
        "Summary: At issue in Vishaka was whether Articles 32 and 141 authorize enforceable judicial directions when Parliament has not yet enacted a statute protecting a Fundamental Right.",
      sourceLabel: "Constitution of India",
      sourceLocator: "Articles 32 & 141",
      sourceUrl: "https://legislative.gov.in/constitution-of-india/",
      sourceStatus: "widely-reported-citation-pending",
    },
    {
      id: "art15-19-21",
      title: "Articles 14, 15, 19(1)(g) & 21 — Workplace Dignity",
      classification: "Primary law",
      summary:
        "Summary: Sexual harassment violates equality (Arts. 14 & 15), safe practice of any profession (Art. 19(1)(g)), and life with dignity (Art. 21).",
      plainEnglish:
        "Harassment at work isn't just misconduct—it blocks women's right to equality, safe work, and personal dignity.",
      extract:
        "Summary: Gender equality includes protection from sexual harassment and the right to work with dignity.",
      sourceLabel: "Constitution of India",
      sourceLocator: "Articles 14, 15, 19(1)(g) & 21",
      sourceUrl: "https://legislative.gov.in/constitution-of-india/",
      sourceStatus: "widely-reported-citation-pending",
    },
    {
      id: "bhanwari-pil",
      title: "Article 32 Public Interest Litigation Record",
      classification: "Historical fact",
      summary:
        "Summary: Triggered by the brutal assault on social worker Bhanwari Devi, women's organizations sought systemic workplace safeguards rather than isolated criminal prosecution.",
      plainEnglish:
        "After a social worker in Rajasthan was attacked for doing her job, collectives asked the Court for systemic rules protecting all working women.",
      extract:
        "Summary: The PIL highlighted the absence of preventive and redressal mechanisms across Indian workplaces.",
      sourceLabel: "Supreme Court Judgment",
      sourceLocator: "Factual Background",
      sourceUrl: "https://main.sci.gov.in/",
      sourceStatus: "widely-reported-citation-pending",
    },
    {
      id: "posh-2013",
      title: "Codification: POSH Act, 2013",
      classification: "Teaching note",
      summary:
        "Summary: Parliament later codified the Vishaka framework into the Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013.",
      plainEnglish:
        "Sixteen years later, Parliament turned the Court's Vishaka Guidelines into a permanent statutory law—the POSH Act, 2013.",
      extract:
        "Summary: Mandatory Internal Complaints Committees and employer preventive duties trace directly to Vishaka's 1997 directions.",
      sourceLabel: "Parliament of India",
      sourceLocator: "Act 14 of 2013",
      sourceUrl: "https://www.indiacode.nic.in/",
      sourceStatus: "widely-reported-citation-pending",
      postPronouncementOnly: true,
    },
  ],
  storyboard: [
    {
      id: "vk-s1",
      sceneNumber: 1,
      sceneLabel: "Scene 1: Petition for Workplace Safety",
      location: "Rajasthan • New Delhi (1992–1997)",
      titleTone: "gold",
      imageSrc: "/images/storyboard/vishaka-case.jpg",
      imageAlt: "Women's rights advocates outside the Supreme Court of India",
      speaker: "Vishaka Collectives (Summary)",
      dialogue:
        "Summary: Every working woman has a constitutional right to a safe, dignified workplace free from harassment.",
      narration:
        "Scene 1. Following the assault on grassroots worker Bhanwari Devi, women's collectives file a PIL in the Supreme Court demanding enforceable workplace safeguards.",
      calloutBadge: "Article 32 PIL",
      panelType: "dialogue",
      cameraPreset: "hall",
    },
    {
      id: "vk-s2",
      sceneNumber: 2,
      sceneLabel: "Scene 2: Bridging the Legislative Gap",
      location: "Supreme Court of India",
      title: "Vishaka v. State of Rajasthan (1997)",
      titleTone: "navy",
      imageSrc: "/images/courtroom/supreme-court.jpg",
      imageAlt: "Supreme Court hearing the Vishaka PIL",
      speaker: "Petitioner’s Counsel (Summary)",
      dialogue:
        "Summary: Workplace harassment violates Articles 14, 15, 19(1)(g), and 21. Read CEDAW into domestic rights under Article 141!",
      secondarySpeaker: "State’s Counsel (Summary)",
      secondaryDialogue:
        "Summary: Legislation belongs to Parliament, though the State supports stronger safety measures for women.",
      narration:
        "Scene 2. Faced with no specific domestic statute, the Court examines Articles 14, 15, 19(1)(g), and 21 alongside India's CEDAW commitments.",
      calloutBadge: "CEDAW & Art. 21",
      panelType: "argument",
      cameraPreset: "petitioner",
    },
    {
      id: "vk-s3",
      sceneNumber: 3,
      sceneLabel: "Scene 3: The Vishaka Guidelines",
      location: "August 1997 • CJI J.S. Verma",
      title: "The Court Held:",
      titleTone: "gold",
      imageSrc: "/images/storyboard/maneka-judgment.jpg",
      imageAlt: "Chief Justice Verma laying down the Vishaka Guidelines",
      speaker: "Chief Justice J.S. Verma (Summary)",
      dialogue:
        "Summary: Gender equality includes protection from sexual harassment and the right to work with dignity.",
      bullets: [
        "Workplace sexual harassment violates Articles 14, 15, 19(1)(g), and 21.",
        "Employers must establish Complaints Committees and preventive mechanisms.",
        "The Vishaka Guidelines bind all workplaces under Article 141—later codified in the POSH Act, 2013.",
      ],
      narration:
        "Scene 3, August 1997. Chief Justice J.S. Verma issues the legally binding Vishaka Guidelines, later codified into the POSH Act of 2013.",
      panelType: "holding",
      cameraPreset: "bench",
    },
    {
      id: "vk-s3-takeaway",
      sceneNumber: 3,
      sceneLabel: "Game Takeaway",
      title: "Game Takeaway",
      titleTone: "purple",
      imageSrc: "/images/storyboard/vishaka-case.jpg",
      imageAlt: "Vishaka Guidelines takeaway",
      dialogue:
        "Vishaka (1997) proved that when legislation is absent, the Supreme Court can invoke international human rights norms to protect constitutional dignity.",
      narration:
        "Game Takeaway: When legislation is absent, the Supreme Court can enforce constitutional dignity using Articles 32 and 141.",
      panelType: "takeaway",
      cameraPreset: "hall",
    },
  ],
  arguments: {
    petitionerTitle: "Petitioner’s Submissions (Vishaka)",
    petitionerPoints: [
      "Sexual harassment at the workplace violates gender equality (Articles 14 & 15), safe profession (Article 19(1)(g)), and dignity (Article 21).",
      "Under Articles 32 and 141, the Supreme Court can issue binding guidelines to fill a legislative vacuum.",
      "International conventions like CEDAW can be read into Fundamental Rights where consistent.",
    ],
    petitionerPlainPoints: [
      "Harassment at work violates women's equality, right to work safely, and dignity.",
      "When Parliament has not passed a law yet, the Supreme Court can issue temporary binding rules under Articles 32 and 141.",
      "Global women's rights treaties signed by India help define constitutional duties.",
    ],
    stateTitle: "State’s Submissions",
    statePoints: [
      "Legislation is primarily the domain of Parliament rather than the judiciary.",
      "Existing criminal provisions apply generally, though specialized workplace rules are not yet enacted.",
      "The State supports measures to enhance women’s safety at workplaces.",
    ],
    statePlainPoints: [
      "Making new laws is usually Parliament's job, not the judges' job.",
      "General criminal laws already exist, even without a specific workplace statute.",
      "The government agrees women's safety matters and welcomes practical guidance.",
    ],
    keyQuestions: [
      "Does workplace sexual harassment violate Articles 14, 15, 19(1)(g), and 21?",
      "Can the Supreme Court issue binding law under Article 141 to fill a legislative vacuum?",
      "How do international conventions like CEDAW inform domestic Fundamental Rights?",
    ],
  },
  decisions: [
    {
      id: "vacuum",
      prompt: "How should the Court respond to a legislative vacuum affecting Fundamental Rights?",
      options: [
        { id: "guidelines", label: "Lay down binding guidelines under Articles 32 & 141 until Parliament legislates" },
        { id: "wait", label: "Take no action until Parliament passes a Bill" },
      ],
    },
    {
      id: "international-norms",
      prompt: "How should CEDAW be used alongside Indian Fundamental Rights?",
      options: [
        { id: "harmonize", label: "Read CEDAW into Arts. 14, 15, 19(1)(g) & 21 where no domestic conflict exists" },
        { id: "ignore", label: "Ignore ratified international conventions completely" },
      ],
    },
  ],
  predictionPrompt:
    "Before the Bench rules: With no specific workplace harassment statute enacted by Parliament in 1997, how should the Supreme Court decide Vishaka?",
  predictionOptions: [
    {
      id: "pred-wait",
      label:
        "Dismiss the PIL: framing workplace rules belongs solely to Parliament, so the Court must wait for legislation.",
      isCorrect: false,
      explanation:
        "Leaving Fundamental Rights unenforceable indefinitely would defeat Article 32's constitutional guarantee.",
    },
    {
      id: "pred-guidelines",
      label:
        "Frame binding Vishaka Guidelines under Articles 32 & 141—reading CEDAW into Arts. 14, 15, 19(1)(g) & 21—until Parliament legislates.",
      isCorrect: true,
      explanation:
        "Exact holding: the Bench issued binding guidelines governing all workplaces until the POSH Act, 2013 was enacted.",
    },
    {
      id: "pred-voluntary",
      label:
        "Publish non-binding suggestions for public-sector offices only.",
      isCorrect: false,
      explanation:
        "The Guidelines were declared binding law under Article 141 across both public and private workplaces.",
    },
  ],
  authorityChallenges: [
    {
      id: "vk-auth-1",
      judgeRole: "Chief Justice J.S. Verma (Bench 4)",
      topic: "Filling a Legislative Vacuum",
      questionSummary:
        "Counsel, Parliament has not enacted a workplace sexual harassment statute. Under what constitutional authority can this Court issue rules that bind employers nationwide?",
      hint: "Combine the Fundamental Rights enforcement clause with the clause making SC law binding.",
      hand: [
        {
          id: "vk-card-32-141",
          title: "Articles 32 & 141 (Binding Interim Law)",
          citation: "Constitution of India",
          summary: "Summary: Art. 32 enforces rights; Art. 141 makes Supreme Court declarations binding law until Parliament acts.",
          conceptTags: ["legislative_vacuum", "judicial_review"],
        },
        {
          id: "vk-card-sec133",
          title: "Section 133 CrPC",
          citation: "Code of Criminal Procedure",
          summary: "Summary: Magistrate power against public nuisance.",
          conceptTags: ["public_duty"],
        },
        {
          id: "vk-card-art368",
          title: "Article 368 Amending Power",
          citation: "Constitution of India",
          summary: "Summary: Parliamentary amendment procedure.",
          conceptTags: ["basic_structure"],
        },
        {
          id: "vk-card-art280",
          title: "Article 280 Finance Commission",
          citation: "Constitution of India",
          summary: "Summary: Union-State tax distribution.",
          conceptTags: ["art14"],
        },
      ],
      bestId: "vk-card-32-141",
      why: {
        "vk-card-32-141": "Exact constitutional foundation! Articles 32 and 141 authorized binding guidelines until Parliament enacted legislation.",
        "vk-card-sec133": "Section 133 CrPC governs municipal/public nuisances, not nationwide workplace guidelines.",
        "vk-card-art368": "Article 368 governs constitutional amendments.",
        "vk-card-art280": "Article 280 concerns fiscal distribution.",
      },
    },
    {
      id: "vk-auth-2",
      judgeRole: "Bench 2 (International Norms)",
      topic: "Using International Conventions",
      questionSummary:
        "Where no conflicting domestic statute exists, what international instrument informs our interpretation of workplace gender equality?",
      hint: "Look for the UN women's rights convention ratified by India.",
      hand: [
        {
          id: "vk-card-cedaw",
          title: "CEDAW (Read with Arts. 51(c) & 253)",
          citation: "UN Women's Convention",
          summary: "Summary: Ratified treaty norms harmonious with Fundamental Rights enrich constitutional interpretation.",
          conceptTags: ["gender_equality", "legislative_vacuum"],
        },
        {
          id: "vk-card-gopalan",
          title: "A.K. Gopalan Silo Doctrine",
          citation: "AIR 1950 SC 27",
          summary: "Summary: Isolated reading of Fundamental Rights.",
          conceptTags: ["art21"],
        },
        {
          id: "vk-card-passports",
          title: "Passports Act s.10(5)",
          citation: "Passports Act 1967",
          summary: "Summary: Withholding reasons for passport orders.",
          conceptTags: ["procedural_fairness"],
        },
        {
          id: "vk-card-art110",
          title: "Article 110 Money Bills",
          citation: "Constitution of India",
          summary: "Summary: Parliamentary Money Bills.",
          conceptTags: ["judicial_review"],
        },
      ],
      bestId: "vk-card-cedaw",
      why: {
        "vk-card-cedaw": "Spot on! CJI Verma read India's CEDAW commitments harmoniously into Arts. 14, 15, 19(1)(g), and 21.",
        "vk-card-gopalan": "Gopalan's compartmentalized approach was overruled in Maneka Gandhi.",
        "vk-card-passports": "The Passports Act is unrelated to workplace safety.",
        "vk-card-art110": "Article 110 governs Money Bills.",
      },
    },
    {
      id: "vk-auth-3",
      judgeRole: "Bench 3 (Fundamental Rights Matrix)",
      topic: "Rights Violated by Harassment",
      questionSummary:
        "Which cluster of Fundamental Rights is directly implicated when sexual harassment makes a workplace unsafe for women?",
      hint: "Think equality + non-discrimination + safe trade/profession + dignity.",
      hand: [
        {
          id: "vk-card-matrix",
          title: "Articles 14, 15, 19(1)(g) & 21",
          citation: "Constitution of India",
          summary: "Summary: Equality, non-discrimination on sex, freedom to practice any occupation safely, and life with dignity.",
          conceptTags: ["art14", "art19", "art21", "gender_equality"],
        },
        {
          id: "vk-card-pleasure",
          title: "Article 310 Pleasure Doctrine",
          citation: "Constitution of India",
          summary: "Summary: Tenure of civil servants.",
          conceptTags: ["procedural_fairness"],
        },
        {
          id: "vk-card-schedule9",
          title: "Ninth Schedule Protection",
          citation: "Constitution of India",
          summary: "Summary: Relates to listed agrarian enactments.",
          conceptTags: ["basic_structure"],
        },
        {
          id: "vk-card-art352",
          title: "Article 352 Emergency",
          citation: "Constitution of India",
          summary: "Summary: National Emergency proclamation.",
          conceptTags: ["art21"],
        },
      ],
      bestId: "vk-card-matrix",
      why: {
        "vk-card-matrix": "Comprehensive citation! Workplace harassment violates equality (14, 15), safe profession (19(1)(g)), and dignity (21).",
        "vk-card-pleasure": "Article 310 does not protect against harassment.",
        "vk-card-schedule9": "Ninth Schedule is unrelated to workplace rights.",
        "vk-card-art352": "Article 352 concerns National Emergencies.",
      },
    },
  ],
  argumentRubric: [
    {
      id: "issue",
      label: "Issue Spotted",
      promptHint: "Frame whether the Court can enforce workplace harassment safeguards when no dedicated statute exists.",
      keywords: ["harassment", "workplace", "vacuum", "whether", "statute", "legislation", "issue"],
      weight: 1,
    },
    {
      id: "rule",
      label: "Rule Stated",
      promptHint: "State the governing constitutional provisions (Arts. 14, 15, 19(1)(g), 21, 32, 141) and CEDAW.",
      keywords: ["14", "15", "19", "21", "32", "141", "cedaw", "dignity", "equality"],
      weight: 1,
    },
    {
      id: "application",
      label: "Applied to Facts",
      promptHint: "Apply those provisions to workplace safety duties and institutional redressal in a 1997 legislative gap.",
      keywords: ["employer", "committee", "complaints", "binding", "guidelines", "preventive", "private", "workplace", "women"],
      weight: 1,
    },
    {
      id: "counter",
      label: "Counter Anticipated",
      promptHint: "Anticipate the opposing claim regarding separation of powers and Parliament's legislative sphere.",
      keywords: ["parliament", "separation", "until", "however", "interim", "legislate", "statute", "even if"],
      weight: 1,
    },
  ],
  judgment: {
    headline:
      "Every employer must ensure a safe workplace free from sexual harassment through binding Complaints Committees.",
    plainEnglishHeadline:
      "Workplace sexual harassment violates women's equality and dignity—all employers must follow binding safety and complaints rules until Parliament passes a law.",
    reasoning:
      "Summary: Invoking Articles 14, 15, 19(1)(g), 21, 32, and 141 alongside CEDAW, the Bench led by CJI J.S. Verma issued the binding Vishaka Guidelines, which governed India for 16 years until Parliament enacted the POSH Act, 2013.",
    holdings: [
      "Sexual harassment violates gender equality and the right to work with dignity.",
      "International conventions (CEDAW) aid constitutional interpretation where no conflict exists.",
      "Complaints Committees headed by women and third-party NGO representation are mandatory.",
    ],
    outcome:
      "The Vishaka Guidelines became binding law across public and private workplaces, directly inspiring the Sexual Harassment of Women at Workplace (POSH) Act, 2013.",
    takeaway:
      "Vishaka (1997) transformed workplace safety in India and demonstrated creative constitutional enforcement.",
    officialPdfUrl: "https://main.sci.gov.in/",
    holdingSources: [
      {
        holdingIndex: 0,
        exhibitId: "art15-19-21",
        citationNote: "Workplace sexual harassment as violation of Articles 14, 15, 19(1)(g), and 21",
      },
      {
        holdingIndex: 1,
        exhibitId: "cedaw",
        citationNote: "Harmonious reliance on ratified CEDAW international norms in absence of conflicting domestic law",
      },
      {
        holdingIndex: 2,
        exhibitId: "art141",
        citationNote: "Binding Vishaka Guidelines issued under Articles 32 & 141 until POSH Act, 2013",
      },
    ],
  },
  proceeding: {
    templateId: "pil_writ_art32",
    recordStatus: "stub",
    docketReference: "TODO-verify: Article 32 PIL docket number against (1997) 6 SCC 241 / AIR 1997 SC 3011",
    benchComposition: {
      label: "Bench Composition (TODO-verify; 3-Judge Bench with CJI J.S. Verma widely reported)",
      constitutionalProvision: "Article 32 Writ Jurisdiction (exact Bench roster & rules TODO-verify)",
      justices: [
        "TODO-verify: Full Bench roster from (1997) 6 SCC 241 (CJI J.S. Verma widely reported)",
      ],
      verificationStatus: "TODO-verify",
      verifyNote: "Stub record: verify complete Bench roster, docket number, dates, counsel, and amici/interveners from (1997) 6 SCC 241.",
    },
    preHearing: {
      filingMode: "TODO-verify: Article 32 PIL Writ Petition AoR & filing particulars",
      aorAndScrutinyNote: "TODO-verify: Registry scrutiny & PIL listing order.",
      listingAndNoticeNote: "TODO-verify: Notice to State of Rajasthan & Union of India dates.",
      pleadingsExchangeNote: "TODO-verify: Counter-affidavit / intervention pleadings from official report.",
      benchConstitutionNote: "TODO-verify: Bench assignment under Supreme Court PIL listing rules (exact roster TODO-verify).",
      todoVerifyItems: [
        "TODO-verify: Exact PIL Writ Petition docket number, dates, and Supreme Court PIL guidelines/Rules applicable in 1997.",
      ],
    },
    filings: {
      synopsisTitle: "Vishaka — Stub Chronology (Pending Primary Report Verification)",
      listOfDatesSummary: [
        { dateLabel: "1992–1997 (TODO-verify)", event: "PIL filed under Article 32 following assault on Bhanwari Devi.", verificationStatus: "TODO-verify" },
        { dateLabel: "1997 (TODO-verify exact date)", event: "3-Judge Bench pronounced Vishaka Guidelines under Article 141.", verificationStatus: "TODO-verify" },
        { dateLabel: "2013", event: "Enactment of POSH Act, 2013 (exact commencement date TODO-verify).", verificationStatus: "TODO-verify" },
      ],
      authoritiesCompilationIds: ["art15-19-21", "art141", "cedaw", "bhanwari-pil"],
    },
    appearances: [
      {
        side: "petitioner",
        partyLabel: "Petitioners (Vishaka & Women's Organisations)",
        counselSummary: "TODO-verify: Counsel & AoR names from (1997) 6 SCC 241",
        verificationStatus: "TODO-verify",
      },
      {
        side: "respondent",
        partyLabel: "Respondents (State of Rajasthan & Union of India)",
        counselSummary: "TODO-verify: Counsel & Law Officer names from (1997) 6 SCC 241",
        verificationStatus: "TODO-verify",
      },
    ],
    hasInterveners: false,
    intervenerSummary: "TODO-verify: Check official judgment report for any formal interveners / Amicus Curiae before activating intervener phase.",
    opinions: [
      {
        id: "vk-op-unanimous",
        author: "CJI J.S. Verma (co-Justices & unanimity TODO-verify)",
        stance: "unanimous",
        voteLabel: "3-Judge Bench",
        summary:
          "Summary: Declared workplace sexual harassment violative of Articles 14, 15, 19(1)(g), and 21 and laid down binding Vishaka Guidelines under Article 141 aided by CEDAW.",
        verificationStatus: "TODO-verify",
        verifyNote: "Stub: verify co-Justices and full judgment text structure in (1997) 6 SCC 241.",
      },
    ],
    postJudgment: {
      operativeOrder:
        "TODO-verify exact operative paragraphs of the Vishaka Guidelines from AIR 1997 SC 3011.",
      consequence:
        "Summary: Binding workplace guidelines under Article 141 until Parliamentary legislation.",
      laterDevelopments: [
        "Enactment of POSH Act, 2013 (Act 14 of 2013; exact commencement date TODO-verify).",
      ],
      doctrineLinkNote: "Completes Maneka (1978) → Ratlam (1980) → Vishaka (1997) in Doctrine Map.",
    },
    todoVerify: [
      "Vishaka stub: Verify PIL Writ Petition docket no., dates, other 2 Justices, counsel/amici names in (1997) 6 SCC 241, and POSH Act commencement date.",
    ],
  },
  roles: [
    {
      id: "petitioner",
      label: "Petitioner’s Counsel",
      shortTitle: "Argue for Working Women",
      description: "Invoke Articles 32, 141, and CEDAW to demand enforceable rules.",
      objective: "Bridge the statutory vacuum with binding constitutional guidelines",
      benchQuestion:
        "Hon’ble Judge: Parliament has not yet passed a workplace harassment statute. How can the Court grant enforceable relief today?",
      writtenPrompt:
        "Draft your IRAC submission citing Articles 32, 141, 14/15/19(1)(g)/21, CEDAW, and why separation of powers permits interim guidelines.",
      options: [
        "Wait indefinitely until a Bill is introduced in Parliament.",
        "Exercise powers under Articles 32 and 141, aided by CEDAW, to lay down binding guidelines as law under Article 141.",
        "Dismiss the PIL for lack of a statute.",
      ],
      correctIndex: 1,
      feedbackCorrect: "Spot on! Articles 32 and 141 empowered the Court to fill the vacuum.",
      feedbackRetry: "Waiting indefinitely leaves Fundamental Rights unenforceable.",
      cameraPreset: "petitioner",
    },
    {
      id: "state",
      label: "State’s Counsel",
      shortTitle: "Clarify Employer Duties",
      description: "Address employer responsibilities under Article 21.",
      objective: "Recognize institutional responsibility for workplace dignity",
      benchQuestion:
        "Hon’ble Judge: What duty does a public or private employer owe under Article 21’s right to life with dignity?",
      writtenPrompt:
        "Draft your IRAC submission outlining preventive and redressal duties for employers while respecting Parliament's future legislative role.",
      options: [
        "Employers have no responsibility for workplace safety.",
        "Employers must ensure a safe, dignified working environment and establish an internal complaints mechanism.",
        "Only factory workers are covered by the Constitution.",
      ],
      correctIndex: 1,
      feedbackCorrect: "Correct! Internal complaints mechanisms and safe workplaces are mandatory duties.",
      feedbackRetry: "Employer accountability is central to Article 21 workplace dignity.",
      cameraPreset: "state",
    },
    {
      id: "judge",
      label: "Chief Justice",
      shortTitle: "Issue the Guidelines",
      description: "Craft enforceable standards until Parliament enacts legislation.",
      objective: "Establish binding Vishaka Guidelines under Article 141",
      benchQuestion:
        "As Chief Justice, how do you bridge the legislative gap to protect working women’s Fundamental Rights?",
      writtenPrompt:
        "Draft your ratio decidendi issuing binding guidelines under Article 141, harmonized with CEDAW, until Parliament legislates.",
      options: [
        "Issue the binding Vishaka Guidelines enforceable under Article 141 until Parliament enacts a comprehensive law.",
        "Rule that workplace dignity is not part of Article 21.",
        "Leave enforcement purely voluntary.",
      ],
      correctIndex: 0,
      feedbackCorrect: "Landmark ruling! Those binding guidelines protected millions until the POSH Act, 2013.",
      feedbackRetry: "Voluntary compliance would not protect constitutional rights.",
      cameraPreset: "bench",
    },
  ],
  questionBank: [
    {
      id: "vk-q1",
      type: "mcq",
      conceptTags: ["art14", "art19", "art21", "gender_equality"],
      question: "Which Fundamental Rights did the Supreme Court hold are violated by workplace sexual harassment?",
      options: [
        "Articles 14, 15, 19(1)(g) and 21",
        "Articles 280 and 300A",
        "Articles 352 and 360",
      ],
      correctIndex: 0,
      rationale: "Workplace harassment violates equality (14, 15), safe profession (19(1)(g)), and dignity (21).",
    },
    {
      id: "vk-q2",
      type: "mcq",
      conceptTags: ["gender_equality", "legislative_vacuum"],
      question: "Which international convention did the Court rely on to interpret gender equality?",
      options: ["CEDAW", "Kyoto Protocol", "Geneva Convention on Sea"],
      correctIndex: 0,
      rationale: "India’s ratification of CEDAW reinforced the constitutional right to safe workplaces.",
    },
    {
      id: "vk-q3",
      type: "mcq",
      conceptTags: ["gender_equality"],
      question: "Which 2013 Act later codified the Vishaka Guidelines into statutory law?",
      options: ["The POSH Act, 2013", "The RTI Act, 2005", "The Companies Act, 2013"],
      correctIndex: 0,
      rationale: "The Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013.",
    },
    {
      id: "vk-q4",
      type: "mcq",
      conceptTags: ["legislative_vacuum"],
      question: "Under which Article are Supreme Court guidelines binding law across India until legislation is passed?",
      options: ["Article 141", "Article 110", "Article 245"],
      correctIndex: 0,
      rationale: "Article 141 makes law declared by the Supreme Court binding on all courts and authorities.",
    },
    {
      id: "vk-q5",
      type: "authority",
      conceptTags: ["legislative_vacuum", "gender_equality"],
      prompt:
        "A private tech firm argues the Vishaka Guidelines were never binding because Parliament hadn't passed an Act in 1998. Which authority refutes that?",
      hand: [
        {
          id: "vk-c-141",
          title: "Article 141 + Article 32 Enforcement",
          citation: "Constitution of India",
          summary: "Summary: Makes SC guidelines binding law until Parliament enacts a statute.",
          conceptTags: ["legislative_vacuum"],
        },
        {
          id: "vk-c-152",
          title: "Section 152 BNSS",
          citation: "BNSS 2023",
          summary: "Summary: Public nuisance abatement.",
          conceptTags: ["public_duty"],
        },
        {
          id: "vk-c-10",
          title: "Section 10(3)(c) Passports Act",
          citation: "Passports Act 1967",
          summary: "Summary: Passport impounding.",
          conceptTags: ["procedural_fairness"],
        },
        {
          id: "vk-c-368",
          title: "Article 368 Amending Power",
          citation: "Constitution of India",
          summary: "Summary: Constitutional amendments.",
          conceptTags: ["basic_structure"],
        },
      ],
      bestId: "vk-c-141",
      why: {
        "vk-c-141": "Exact—the Vishaka Guidelines operated as binding law under Article 141 across public and private employers.",
        "vk-c-152": "Section 152 BNSS addresses public nuisance orders.",
        "vk-c-10": "Passports Act is unrelated to workplace safety.",
        "vk-c-368": "Article 368 governs constitutional amendments.",
      },
      rationale: "Article 141 gave the Vishaka Guidelines binding force until the POSH Act, 2013.",
    },
    {
      id: "vk-q6",
      type: "authority",
      conceptTags: ["gender_equality"],
      prompt:
        "Which international framework did CJI Verma invoke to fill the statutory gap without contradicting domestic law?",
      hand: [
        {
          id: "vk-c-cedaw",
          title: "CEDAW + Arts. 51(c) & 253",
          citation: "UN Convention",
          summary: "Summary: Harmonious use of ratified women's equality convention.",
          conceptTags: ["gender_equality"],
        },
        {
          id: "vk-c-gopalan",
          title: "A.K. Gopalan Formalism",
          citation: "AIR 1950 SC 27",
          summary: "Summary: Narrow statutory formality under Art. 21.",
          conceptTags: ["art21"],
        },
        {
          id: "vk-c-satwant",
          title: "Satwant Singh Sawhney",
          citation: "AIR 1967 SC 1836",
          summary: "Summary: Right to travel abroad.",
          conceptTags: ["art21"],
        },
        {
          id: "vk-c-133",
          title: "Section 133 CrPC",
          citation: "CrPC 1973",
          summary: "Summary: Magistrate nuisance abatement.",
          conceptTags: ["public_duty"],
        },
      ],
      bestId: "vk-c-cedaw",
      why: {
        "vk-c-cedaw": "Correct—CEDAW reinforced Articles 14, 15, 19(1)(g), and 21 where domestic law was silent.",
        "vk-c-gopalan": "Gopalan was overruled in Maneka Gandhi.",
        "vk-c-satwant": "Satwant Singh concerned passport travel.",
        "vk-c-133": "Section 133 CrPC concerned public nuisances.",
      },
      rationale: "CEDAW informed domestic constitutional interpretation in the absence of conflicting statute.",
    },
    {
      id: "vk-q7",
      type: "transfer",
      conceptTags: ["gender_equality", "legislative_vacuum", "art21"],
      scenario:
        "In a newly emerging gig-economy sector with no dedicated statutory safety rules yet, delivery workers face systematic gender-based harassment and their platform claims it owes no duty because they are outside traditional office statutes.",
      prompt:
        "Apply Vishaka: how can a constitutional court intervene, and what would the platform argue?",
      rubric: [
        {
          id: "issue",
          label: "Issue Spotted",
          promptHint: "Identify harassment in a regulatory vacuum affecting safe work.",
          keywords: ["gig", "harassment", "vacuum", "statute", "platform", "whether"],
          weight: 1,
        },
        {
          id: "rule",
          label: "Rule Stated",
          promptHint: "Cite Vishaka, Arts. 14, 15, 19(1)(g), 21, and Art. 32/141 (plus CEDAW/POSH principles).",
          keywords: ["vishaka", "14", "15", "19", "21", "32", "141", "cedaw"],
          weight: 1,
        },
        {
          id: "application",
          label: "Applied to Facts",
          promptHint: "Require preventive safeguards and an internal redressal mechanism regardless of private/platform label.",
          keywords: ["committee", "redressal", "preventive", "private", "dignity", "binding"],
          weight: 1,
        },
        {
          id: "counter",
          label: "Counter Anticipated",
          promptHint: "Address the platform's legislative-domain / non-employee defense.",
          keywords: ["parliament", "legislation", "however", "until", "statute", "platform"],
          weight: 1,
        },
      ],
      modelSummary:
        "Summary: Although the platform may argue that regulating gig work belongs to Parliament, Vishaka holds that workplace dignity and safety under Articles 14, 15, 19(1)(g), and 21 cannot wait in a legislative vacuum. Under Articles 32 and 141, the Court can mandate interim preventive rules and accessible complaints mechanisms until Parliament legislates.",
      rationale:
        "Vishaka provides the blueprint for enforcing Fundamental Rights through interim guidelines when statutes lag behind social realities.",
    },
    {
      id: "vk-q8",
      type: "transfer",
      conceptTags: ["gender_equality", "art14", "art21"],
      scenario:
        "A private college refuses to form an Internal Complaints Committee with an external member, claiming constitutional Fundamental Rights only restrain government colleges.",
      prompt:
        "Apply Vishaka to explain why private institutions are bound to maintain harassment redressal committees.",
      rubric: [
        {
          id: "issue",
          label: "Issue Spotted",
          promptHint: "Identify private college's refusal to set up an external-member committee.",
          keywords: ["private", "college", "committee", "external", "refuses"],
          weight: 1,
        },
        {
          id: "rule",
          label: "Rule Stated",
          promptHint: "Cite Vishaka Guidelines under Art. 141 (and POSH Act, 2013) + Arts. 14, 15, 19(1)(g), 21.",
          keywords: ["vishaka", "141", "posh", "14", "15", "21", "cedaw"],
          weight: 1,
        },
        {
          id: "application",
          label: "Applied to Facts",
          promptHint: "Explain that Vishaka mandated committees with NGO/third-party representation across ALL employers.",
          keywords: ["ngo", "third-party", "mandatory", "all employers", "both public and private", "dignity"],
          weight: 1,
        },
        {
          id: "counter",
          label: "Counter Anticipated",
          promptHint: "Rebut the 'private entity' exemption claim.",
          keywords: ["private", "however", "binding", "law", "public"],
          weight: 1,
        },
      ],
      modelSummary:
        "Summary: Vishaka expressly bound both public and private employers under Article 141, requiring Complaints Committees headed by a woman with third-party NGO representation—now codified in the POSH Act, 2013. A private college cannot evade this duty.",
      rationale:
        "Vishaka and the POSH Act bind both public and private institutions.",
    },
    {
      id: "vk-q9",
      type: "flaw",
      conceptTags: ["legislative_vacuum", "gender_equality"],
      prompt: "Spot the flaw in this defense counsel's submission:",
      argument:
        "Because the Supreme Court cannot pass statutes, the Vishaka Guidelines were merely polite recommendations that private employers were legally free to ignore until 2013.",
      flaws: [
        "Under Article 141, the Supreme Court declared the Vishaka Guidelines binding and enforceable law across India until Parliament enacted legislation.",
        "Parliament passed the POSH Act in 1995 before Vishaka.",
        "CEDAW only applies to maritime trade.",
      ],
      correctFlawIndex: 0,
      rationale:
        "Vishaka Guidelines operated as enforceable law under Article 141 for 16 years until the POSH Act, 2013.",
    },
    {
      id: "vk-q10",
      type: "flaw",
      conceptTags: ["gender_equality"],
      prompt: "Spot the flaw in this summary of international law in Vishaka:",
      argument:
        "In Vishaka, the Supreme Court struck down an existing Act of Parliament because CEDAW overrides all Indian domestic statutes automatically.",
      flaws: [
        "There was NO conflicting domestic statute—the Court used CEDAW harmoniously to fill a legislative vacuum alongside Fundamental Rights.",
        "India had never ratified CEDAW.",
        "The Court relied on Section 133 CrPC instead of Article 21.",
      ],
      correctFlawIndex: 0,
      rationale:
        "CJI Verma clarified that international conventions consistent with Fundamental Rights fill domestic gaps where no contrary statute exists.",
    },
    {
      id: "vk-q11",
      type: "crosscase",
      conceptTags: ["legislative_vacuum", "gender_equality"],
      prompt:
        "When Parliament has left a statutory vacuum affecting Fundamental Rights and an international convention ratified by India speaks directly to the issue, which precedent supports issuing binding guidelines under Article 141?",
      options: [
        { slug: "maneka", label: "Maneka Gandhi v. Union of India (1978)" },
        { slug: "kesavananda", label: "Kesavananda Bharati v. State of Kerala (1973)" },
        { slug: "ratlam", label: "Municipal Council, Ratlam v. Vardhichand (1980)" },
        { slug: "vishaka", label: "Vishaka v. State of Rajasthan (1997)" },
      ],
      answerSlug: "vishaka",
      rationale:
        "Vishaka (1997) established the framework for binding Article 141 guidelines informed by ratified conventions when legislation is absent.",
    },
    {
      id: "vk-q12",
      type: "crosscase",
      conceptTags: ["art14", "art19", "art21", "gender_equality"],
      prompt:
        "Which precedent held that workplace sexual harassment violates Articles 14, 15, 19(1)(g), and 21, and mandated Complaints Committees?",
      options: [
        { slug: "maneka", label: "Maneka Gandhi v. Union of India (1978)" },
        { slug: "kesavananda", label: "Kesavananda Bharati v. State of Kerala (1973)" },
        { slug: "ratlam", label: "Municipal Council, Ratlam v. Vardhichand (1980)" },
        { slug: "vishaka", label: "Vishaka v. State of Rajasthan (1997)" },
      ],
      answerSlug: "vishaka",
      rationale:
        "Vishaka v. State of Rajasthan (1997) laid down mandatory Complaints Committees and linked harassment to Arts. 14, 15, 19(1)(g), and 21.",
    },
  ],
};
