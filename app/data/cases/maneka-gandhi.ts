import type { LandmarkCase } from "@/app/types/case";

export const manekaGandhiCase: LandmarkCase = {
  slug: "maneka",
  name: "Maneka Gandhi v. Union of India (1978)",
  shortTitle: "Maneka Gandhi (1978)",
  year: 1978,
  citation: "AIR 1978 SC 597 • (1978) 1 SCC 248",
  benchSize: "7-Judge Constitution Bench",
  articles: "Articles 14, 19 & 21",
  difficulty: "Core Constitutional",
  estimatedMinutes: "25–40 min",
  badgeTitle: "Fair Procedure Scholar",
  badgeIcon: "🗽",
  heroImage: "/images/courtroom/supreme-court.jpg",
  constitutionalBackground:
    "Before 1978, under A.K. Gopalan (1950), Article 21 was read strictly: any procedure enacted by Parliament—even if harsh or arbitrary—could deprive personal liberty.",
  plainEnglishBackground:
    "Before 1978, courts asked only one question: did Parliament pass a law? If yes, the government could restrict your freedom—even if the process was unfair. Maneka Gandhi changed that rule forever.",
  conceptTags: ["art14", "art19", "art21", "natural_justice", "procedural_fairness"],
  commonMisconceptions: [
    {
      id: "mg-misc-1",
      myth: "Maneka Gandhi struck down Section 10(3)(c) of the Passports Act as unconstitutional.",
      reality:
        "Summary: The Court actually upheld Section 10(3)(c) by reading natural justice (a post-decisional hearing and reasons) into the statute rather than striking it down.",
      conceptTag: "natural_justice",
    },
    {
      id: "mg-misc-2",
      myth: "Prior hearing is mandatory before every passport impounding order, without exception.",
      reality:
        "Summary: The Bench recognized that urgent public interest can justify impounding first, provided the citizen receives reasons and a fair post-decisional hearing immediately after.",
      conceptTag: "procedural_fairness",
    },
    {
      id: "mg-misc-3",
      myth: "The right to travel abroad is expressly written in Article 19(1)(a).",
      reality:
        "Summary: Travel abroad falls within 'personal liberty' under Article 21 (affirming Satwant Singh), though restricting travel can also burden Article 19(1)(a) expression.",
      conceptTag: "art21",
    },
  ],
  facts: [
    "In July 1977, the Government of India impounded journalist Maneka Gandhi’s passport 'in the interests of the general public' under Section 10(3)(c) of the Passports Act, 1967.",
    "She received no prior notice and was refused a statement of reasons when she asked why her passport had been impounded.",
    "She filed a Writ Petition under Article 32 before the Supreme Court challenging the order as violative of Articles 14, 19(1)(a), and 21.",
    "Legal Issue: Can personal liberty under Article 21 be curtailed by any statutory procedure, or must the procedure itself be fair, just, and reasonable?",
  ],
  exhibits: [
    {
      id: "passport",
      title: "Passport Impounding Order",
      classification: "Historical fact",
      summary:
        "Summary: The Central Government impounded Maneka Gandhi’s passport in the public interest under Section 10(3)(c) of the Passports Act, 1967.",
      plainEnglish:
        "The government ordered Maneka Gandhi to surrender her passport within 7 days without explaining why.",
      extract:
        "Summary: The impounding communication directed her to surrender her passport within seven days in the interest of the general public, without initially disclosing reasons.",
      sourceLabel: "Supreme Court Judgment",
      sourceLocator: "Fact summary & submissions",
      sourceUrl: "https://api.sci.gov.in/jonew/judis/5154.pdf",
      sourceStatus: "widely-reported-citation-pending",
    },
    {
      id: "article21",
      title: "Article 21 — Protection of Life & Liberty",
      classification: "Primary law",
      summary:
        "Summary: Protects life and personal liberty against arbitrary executive or legislative deprivation.",
      plainEnglish:
        "The government cannot take away your life or personal freedom unless it follows a fair legal process.",
      extract:
        "“No person shall be deprived of his life or personal liberty except according to procedure established by law.”",
      sourceLabel: "Constitution of India",
      sourceLocator: "Article 21",
      sourceUrl: "https://legislative.gov.in/constitution-of-india/",
      sourceStatus: "widely-reported-citation-pending",
    },
    {
      id: "article19",
      title: "Article 19(1)(a) & Freedom of Expression",
      classification: "Primary law",
      summary:
        "Summary: The passport restriction implicated the right to travel abroad in connection with free expression and journalism.",
      plainEnglish:
        "Blocking a journalist from traveling abroad can directly restrict her freedom of speech and reporting.",
      extract:
        "Summary: Article 19 protects fundamental freedoms subject to reasonable restrictions under Articles 19(2)–(6), connecting liberty and expression.",
      sourceLabel: "Constitution of India",
      sourceLocator: "Article 19",
      sourceUrl: "https://legislative.gov.in/constitution-of-india/",
      sourceStatus: "widely-reported-citation-pending",
    },
    {
      id: "passports-act",
      title: "Passports Act, 1967 — Section 10(3)(c) & 10(5)",
      classification: "Primary law",
      summary:
        "Summary: Authorized impounding a passport in the interests of the general public and allowed withholding reasons in public interest.",
      plainEnglish:
        "Section 10(3)(c) let officials seize a passport for 'general public interest', and 10(5) let them hide reasons in sensitive cases.",
      extract:
        "Summary: The validity of the statutory impounding power and the duty to afford a post-decisional hearing were central to the challenge.",
      sourceLabel: "Supreme Court Judgment",
      sourceLocator: "Statutory provisions & Section 10",
      sourceUrl: "https://api.sci.gov.in/jonew/judis/5154.pdf",
      sourceStatus: "widely-reported-citation-pending",
    },
    {
      id: "writ-petition",
      title: "Article 32 Writ Petition",
      classification: "Historical fact",
      summary:
        "Summary: Maneka Gandhi petitioned the Supreme Court directly for enforcement of her fundamental rights.",
      plainEnglish:
        "She went straight to the Supreme Court using Article 32, which lets citizens seek immediate help when Fundamental Rights are violated.",
      extract:
        "Summary: The petition framed the unreasoned impounding as an arbitrary restriction violating equality, expression, and personal liberty.",
      sourceLabel: "Supreme Court Judgment",
      sourceLocator: "Petition & parties’ submissions",
      sourceUrl: "https://api.sci.gov.in/jonew/judis/5154.pdf",
      sourceStatus: "widely-reported-citation-pending",
    },
    {
      id: "gopalan",
      title: "A.K. Gopalan v. State of Madras (1950)",
      classification: "Teaching note",
      summary:
        "Summary: Earlier 1950 precedent read Fundamental Rights as distinct, isolated compartments (silos).",
      plainEnglish:
        "An older 1950 case said each Fundamental Right sat in its own separate box, so a validly passed law could satisfy Article 21 without testing Article 19 or fairness.",
      extract:
        "Summary: Under A.K. Gopalan (1950), 'procedure established by law' meant any procedure enacted by statute, raising the key 1978 question of whether Articles 14, 19, and 21 interact.",
      sourceLabel: "Supreme Court Record (Prior Precedent)",
      sourceLocator: "AIR 1950 SC 27 (summary context)",
      sourceUrl: "https://api.sci.gov.in/jonew/judis/5154.pdf",
      sourceStatus: "widely-reported-citation-pending",
    },
  ],
  storyboard: [
    {
      id: "mg-s1-p1",
      sceneNumber: 1,
      sceneLabel: "Scene 1: At the Airport",
      location: "Mumbai International Airport",
      titleTone: "gold",
      imageSrc: "/images/storyboard/maneka-airport.jpg",
      imageAlt: "Maneka Gandhi holding her Indian passport in the airport departures hall",
      narration:
        "Scene 1, At the Airport. In July 1977, journalist Maneka Gandhi prepares to travel abroad with her Indian passport when she is stopped by authorities.",
      calloutBadge: "Departures Gate • July 1977",
      panelType: "dialogue",
      cameraPreset: "hall",
    },
    {
      id: "mg-s1-p2",
      sceneNumber: 1,
      sceneLabel: "Scene 1: Immigration Counter",
      location: "Immigration Desk",
      titleTone: "gold",
      imageSrc: "/images/storyboard/maneka-immigration.jpg",
      imageAlt: "Immigration officer informing Maneka Gandhi that her passport is impounded",
      speaker: "Immigration Officer (Dramatised Summary)",
      dialogue:
        "Ms. Gandhi, your passport has been impounded by the Government of India. You cannot travel abroad.",
      secondarySpeaker: "Maneka Gandhi (Dramatised Summary)",
      secondaryDialogue:
        "On what grounds? I am an Indian citizen and have a fundamental right to travel abroad!",
      narration:
        "At the immigration counter, the officer informs Ms. Gandhi that her passport has been impounded by the Government of India. She asks on what grounds her fundamental right to travel is being blocked.",
      calloutBadge: "Immigration Hold",
      panelType: "dialogue",
      cameraPreset: "podium",
    },
    {
      id: "mg-s1-p3",
      sceneNumber: 1,
      sceneLabel: "Scene 1: Statutory Order",
      location: "Section 10(3)(c), Passports Act 1967",
      titleTone: "gold",
      imageSrc: "/images/storyboard/maneka-immigration.jpg",
      imageAlt: "Officer citing Section 10(3)(c) of the Passports Act, 1967",
      speaker: "Immigration Officer (Dramatised Summary)",
      dialogue:
        "We have received instructions from the Ministry under Section 10(3)(c) of the Passports Act, 1967.",
      secondarySpeaker: "Maneka Gandhi (Dramatised Summary)",
      secondaryDialogue:
        "But I have not been given any reason or opportunity to explain my position. This is unfair!",
      narration:
        "The Ministry cites Section 10(3)(c) of the Passports Act, 1967, in the public interest—yet provides no prior hearing or statement of reasons.",
      calloutBadge: "No Hearing Given",
      panelType: "dialogue",
      cameraPreset: "podium",
    },
    {
      id: "mg-s2-p1",
      sceneNumber: 2,
      sceneLabel: "Scene 2: In the Supreme Court of India",
      location: "Courtroom No. 1 • New Delhi",
      title: "Maneka Gandhi v. Union of India (1978)",
      titleTone: "gold",
      imageSrc: "/images/courtroom/supreme-court.jpg",
      imageAlt: "Seven-judge Constitution Bench inside the Supreme Court of India",
      narration:
        "Scene 2, In the Supreme Court of India. Maneka Gandhi files an Article 32 petition before a historic seven-judge Constitution Bench.",
      calloutBadge: "Article 32 Petition",
      panelType: "dialogue",
      cameraPreset: "bench",
    },
    {
      id: "mg-s2-p2",
      sceneNumber: 2,
      sceneLabel: "Petitioner's Argument",
      location: "For Maneka Gandhi",
      title: "Petitioner’s Argument (For Maneka Gandhi)",
      titleTone: "navy",
      imageSrc: "/images/storyboard/maneka-petitioner.jpg",
      imageAlt: "Petitioner counsel arguing before the Supreme Court bench",
      speaker: "Petitioner’s Counsel (Summary)",
      dialogue:
        "The impounding of the passport without a fair opportunity violates Articles 14, 19(1)(a) and 21 of the Constitution.",
      narration:
        "Petitioner's Counsel argues that impounding a passport without reasons or a fair hearing violates Articles 14, 19(1)(a), and 21 of the Constitution.",
      calloutBadge: "Arts. 14, 19 & 21",
      panelType: "argument",
      cameraPreset: "petitioner",
    },
    {
      id: "mg-s2-p3",
      sceneNumber: 2,
      sceneLabel: "Government's Argument",
      location: "For the Union of India",
      title: "Government’s Argument (For the Union of India)",
      titleTone: "crimson",
      imageSrc: "/images/storyboard/maneka-respondent.jpg",
      imageAlt: "Government counsel defending statutory authority under the Passports Act",
      speaker: "State’s Counsel (Summary)",
      dialogue:
        "The Government has statutory authority under the Passports Act, 1967. The decision was taken in the interest of the nation.",
      narration:
        "Government Counsel responds that Parliament granted statutory authority under the Passports Act, 1967, and the order was made in the public interest.",
      calloutBadge: "Statutory Authority",
      panelType: "argument",
      cameraPreset: "state",
    },
    {
      id: "mg-s2-p4",
      sceneNumber: 2,
      sceneLabel: "Key Constitutional Questions",
      title: "Key Constitutional Questions",
      titleTone: "gold",
      imageSrc: "/images/courtroom/supreme-court.jpg",
      imageAlt: "Key constitutional questions before the Bench",
      narration:
        "Three core constitutional questions confront the Bench: Is the procedure fair, just, and reasonable? Does the right to travel abroad fall within Article 21? Can the State act arbitrarily without giving reasons?",
      bullets: [
        "Is the procedure followed fair, just and reasonable?",
        "Does the right to travel abroad fall within Article 21?",
        "Can the State act arbitrarily without giving reasons?",
      ],
      panelType: "questions",
      cameraPreset: "constitution",
    },
    {
      id: "mg-s3-p1",
      sceneNumber: 3,
      sceneLabel: "Scene 3: The Judgment",
      location: "Supreme Court of India (1978)",
      title: "Scene 3: The Judgment",
      titleTone: "gold",
      imageSrc: "/images/storyboard/maneka-judgment.jpg",
      imageAlt: "Presiding Judge delivering the 1978 Maneka Gandhi judgment",
      speaker: "Hon’ble Supreme Court (Summary)",
      dialogue:
        "Summary: The procedure under Article 21 must be fair, just and reasonable—never arbitrary, fanciful or oppressive.",
      narration:
        "Scene 3, The Judgment. The Supreme Court rules that any procedure under Article 21 must be fair, just, and reasonable—never arbitrary, fanciful, or oppressive.",
      calloutBadge: "AIR 1978 SC 597",
      panelType: "judgment",
      cameraPreset: "bench",
    },
    {
      id: "mg-s3-p2",
      sceneNumber: 3,
      sceneLabel: "The Court Held",
      title: "The Court Held:",
      titleTone: "gold",
      imageSrc: "/images/storyboard/maneka-judgment.jpg",
      imageAlt: "Summary of the Supreme Court holdings",
      narration:
        "The Court held three landmark principles: First, the right to travel abroad is part of personal liberty under Article 21. Second, Articles 14, 19, and 21 are interconnected. Third, the Government must follow a fair, just, and reasonable procedure before impounding a passport.",
      bullets: [
        "The right to travel abroad is part of personal liberty under Article 21.",
        "Articles 14, 19 and 21 are interconnected (Golden Triangle).",
        "The Government must follow a fair, just and reasonable procedure (at minimum a post-decisional hearing).",
      ],
      panelType: "holding",
      cameraPreset: "bench",
    },
    {
      id: "mg-s3-p3",
      sceneNumber: 3,
      sceneLabel: "Outcome",
      title: "Outcome",
      titleTone: "gold",
      imageSrc: "/images/storyboard/maneka-outcome.jpg",
      imageAlt: "Airplane ascending into sunset sky as passport rights are restored",
      narration:
        "Outcome: The impounding order was set aside following the Government's undertaking to grant a post-decisional hearing, establishing a lasting precedent for personal liberty.",
      dialogue:
        "Summary: The impounding order was set aside following the Government's undertaking to provide a hearing, establishing a lasting precedent for personal liberty.",
      panelType: "outcome",
      cameraPreset: "hall",
    },
    {
      id: "mg-s3-p4",
      sceneNumber: 3,
      sceneLabel: "Game Takeaway",
      title: "Game Takeaway",
      titleTone: "purple",
      imageSrc: "/images/storyboard/maneka-outcome.jpg",
      imageAlt: "Constitutional takeaway badge",
      narration:
        "Game Takeaway: Maneka Gandhi versus Union of India (1978) ensures that the State cannot curtail a citizen's freedom to travel abroad without following a fair, just, and reasonable procedure.",
      dialogue:
        "Maneka Gandhi v. Union of India (1978) ensures that the State cannot curtail a citizen’s freedom to travel abroad without following a fair, just and reasonable procedure.",
      panelType: "takeaway",
      cameraPreset: "hall",
    },
  ],
  arguments: {
    petitionerTitle: "Petitioner’s Submissions (Maneka Gandhi)",
    petitionerPoints: [
      "The right to travel abroad is an integral facet of personal liberty under Article 21 (affirming Satwant Singh Sawhney).",
      "Impounding a passport without supplying reasons or granting a fair hearing violates Natural Justice (Audi Alteram Partem) and Article 14.",
      "Articles 14, 19, and 21 are interconnected: a law restricting personal liberty must also pass the tests of reasonableness and non-arbitrariness.",
    ],
    petitionerPlainPoints: [
      "Traveling abroad is part of personal liberty protected by Article 21.",
      "Taking a passport away without explaining why or letting the person reply is unfair and arbitrary.",
      "Articles 14 (equality), 19 (freedoms), and 21 (liberty) must all be satisfied together.",
    ],
    stateTitle: "Respondent’s Submissions (Union of India)",
    statePoints: [
      "Section 10(3)(c) of the Passports Act, 1967 empowers the Central Government to impound a passport in the interests of the general public.",
      "Under Section 10(5), reasons may be withheld from the passport holder where disclosure is contrary to public interest.",
      "Under the earlier A.K. Gopalan doctrine, Article 21 is satisfied once a valid statutory procedure exists.",
    ],
    statePlainPoints: [
      "Parliament passed the Passports Act giving the government power to seize passports for public interest.",
      "Section 10(5) allows officials to withhold reasons if sharing them could harm public interest.",
      "Under the older 1950 Gopalan ruling, any validly passed law was enough for Article 21.",
    ],
    keyQuestions: [
      "Is the procedure followed fair, just and reasonable?",
      "Does the right to travel abroad fall within Article 21?",
      "Can the State act arbitrarily without giving reasons?",
    ],
  },
  decisions: [
    {
      id: "liberty",
      prompt: "What is the central constitutional issue?",
      options: [
        { id: "article21", label: "Article 21 procedure for deprivation of personal liberty" },
        { id: "passport", label: "Only the administrative format of a passport order" },
        { id: "speech", label: "Only Article 19 freedom of speech" },
      ],
    },
    {
      id: "hearing",
      prompt: "Which procedural safeguard must govern Article 21?",
      options: [
        { id: "fair", label: "Fair, just and reasonable procedure (not arbitrary)" },
        { id: "nothing", label: "No hearing is ever required under a statute" },
        { id: "judicial", label: "Only courts can issue passports" },
      ],
    },
    {
      id: "authority",
      prompt: "How should Articles 14, 19, and 21 be read?",
      options: [
        { id: "triangle", label: "As an interconnected Golden Triangle rejecting Gopalan’s silos" },
        { id: "silos", label: "As completely isolated provisions" },
        { id: "statutory", label: "Subordinate to ordinary statutes" },
      ],
    },
  ],
  predictionPrompt:
    "Before the Bench rules: How should the Supreme Court decide Maneka Gandhi's challenge to Section 10(3)(c) and the unreasoned passport order?",
  predictionOptions: [
    {
      id: "pred-gopalan",
      label:
        "Dismiss the petition: Parliament validly enacted Section 10(3)(c), which satisfies Article 21 under A.K. Gopalan.",
      isCorrect: false,
      explanation:
        "This reflects the older 1950 Gopalan formalism that the 7-Judge Bench decisively moved beyond.",
    },
    {
      id: "pred-golden-triangle",
      label:
        "Uphold Section 10(3)(c) only by reading natural justice into it: Article 21 procedure must be fair, just, and reasonable alongside Arts. 14 & 19.",
      isCorrect: true,
      explanation:
        "Exact synthesis: the Court saved the statute by reading in a post-decisional hearing and establishing the Golden Triangle across Arts. 14, 19, and 21.",
    },
    {
      id: "pred-strike-all",
      label:
        "Strike down the entire Passports Act permanently and declare the State can never impound passports.",
      isCorrect: false,
      explanation:
        "The Court did not abolish passport regulation; it required fairness and a post-decisional hearing when urgent impounding occurs.",
    },
  ],
  authorityChallenges: [
    {
      id: "mg-auth-1",
      judgeRole: "Chief Justice (Bench 4)",
      topic: "Procedure Established by Law",
      questionSummary:
        "Counsel, the Union relies on A.K. Gopalan (1950) to argue that any enacted statute satisfies Article 21. What is your strongest constitutional authority to break open that silo?",
      hint: "Look for the authority that links Articles 14, 19, and 21 rather than treating Fundamental Rights as isolated boxes.",
      hand: [
        {
          id: "card-rc-cooper",
          title: "R.C. Cooper + Golden Triangle (Arts. 14, 19, 21)",
          citation: "AIR 1970 SC 564 & Constitution",
          summary: "Summary: Fundamental Rights overlap; a law restricting liberty must also satisfy Art. 14 non-arbitrariness and Art. 19 reasonableness.",
          conceptTags: ["art14", "art19", "art21"],
        },
        {
          id: "card-art368",
          title: "Article 368 — Amending Power",
          citation: "Constitution of India",
          summary: "Summary: Governs Parliament's power to amend the Constitution.",
          conceptTags: ["basic_structure"],
        },
        {
          id: "card-sec133",
          title: "Section 133 CrPC",
          citation: "Code of Criminal Procedure",
          summary: "Summary: Empowers Magistrates to abate public nuisances.",
          conceptTags: ["public_duty"],
        },
        {
          id: "card-art280",
          title: "Article 280 — Finance Commission",
          citation: "Constitution of India",
          summary: "Summary: Governs fiscal distribution between Union and States.",
          conceptTags: ["art14"],
        },
      ],
      bestId: "card-rc-cooper",
      why: {
        "card-rc-cooper": "Precise citation! R.C. Cooper undermined Gopalan's watertight compartments, anchoring the Golden Triangle across Arts. 14, 19, and 21.",
        "card-art368": "Article 368 concerns constitutional amendments, not executive passport orders under an ordinary statute.",
        "card-sec133": "Section 133 CrPC governs Magistrate orders for public nuisance, unrelated to passport liberty.",
        "card-art280": "Article 280 deals with Finance Commission revenues, not personal liberty.",
      },
    },
    {
      id: "mg-auth-2",
      judgeRole: "Justice Bhagwati (Bench 2)",
      topic: "Right to Travel Abroad",
      questionSummary:
        "Article 19 does not explicitly mention traveling abroad. What authority establishes that foreign travel sits inside Article 21 personal liberty?",
      hint: "Recall the 1967 passport precedent affirmed by the Maneka Bench.",
      hand: [
        {
          id: "card-satwant",
          title: "Satwant Singh Sawhney v. Passport Officer",
          citation: "AIR 1967 SC 1836",
          summary: "Summary: Held that 'personal liberty' in Article 21 includes the right to travel abroad.",
          conceptTags: ["art21"],
        },
        {
          id: "card-cedaw",
          title: "CEDAW Convention",
          citation: "UN Treaty (1979)",
          summary: "Summary: International convention on eliminating discrimination against women.",
          conceptTags: ["gender_equality"],
        },
        {
          id: "card-golaknath",
          title: "Golaknath v. State of Punjab",
          citation: "AIR 1967 SC 1643",
          summary: "Summary: Concerned whether Parliament could amend Fundamental Rights.",
          conceptTags: ["judicial_review"],
        },
        {
          id: "card-art352",
          title: "Article 352 — Emergency Proclamation",
          citation: "Constitution of India",
          summary: "Summary: Governs National Emergency powers.",
          conceptTags: ["art21"],
        },
      ],
      bestId: "card-satwant",
      why: {
        "card-satwant": "Spot on! Satwant Singh Sawhney (1967) directly established that personal liberty under Article 21 includes the right to travel abroad.",
        "card-cedaw": "CEDAW concerns gender equality (relied on in Vishaka), not passport travel.",
        "card-golaknath": "Golaknath addressed constitutional amendment limits, not passport rights.",
        "card-art352": "Article 352 addresses Emergency proclamations rather than personal liberty to travel.",
      },
    },
    {
      id: "mg-auth-3",
      judgeRole: "Bench 3 (Procedural Fairness)",
      topic: "Audi Alteram Partem & Urgency",
      questionSummary:
        "If advance notice lets a person flee before impounding takes effect, what principle reconciles urgent public interest with natural justice?",
      hint: "Think of a hearing that happens promptly after an urgent preventive order.",
      hand: [
        {
          id: "card-post-hearing",
          title: "Audi Alteram Partem + Post-Decisional Hearing",
          citation: "Natural Justice Principle",
          summary: "Summary: Where urgency bars prior notice, the authority must supply reasons and a fair hearing immediately afterward.",
          conceptTags: ["natural_justice", "procedural_fairness"],
        },
        {
          id: "card-absolute-silence",
          title: "Executive Secrecy Doctrine",
          citation: "Distractor",
          summary: "Summary: Claims administrative discretion never requires recorded reasons.",
          conceptTags: ["art14"],
        },
        {
          id: "card-art110",
          title: "Article 110 — Money Bills",
          citation: "Constitution of India",
          summary: "Summary: Defines Money Bills in Parliament.",
          conceptTags: ["judicial_review"],
        },
        {
          id: "card-pleasure",
          title: "Doctrine of Pleasure (Art. 310)",
          citation: "Constitution of India",
          summary: "Summary: Governs civil service tenure at the pleasure of the President/Governor.",
          conceptTags: ["procedural_fairness"],
        },
      ],
      bestId: "card-post-hearing",
      why: {
        "card-post-hearing": "Judicial precision! Post-decisional hearing preserves urgent public safety while honoring audi alteram partem.",
        "card-absolute-silence": "Unguided executive silence violates Article 14 non-arbitrariness.",
        "card-art110": "Article 110 concerns legislative Money Bills, irrelevant to administrative hearings.",
        "card-pleasure": "Article 310 governs civil servant tenure, not citizen passports.",
      },
    },
  ],
  argumentRubric: [
    {
      id: "issue",
      label: "Issue Spotted",
      promptHint: "Frame whether unreasoned passport impounding under Sec. 10(3)(c) complies with Art. 21 and natural justice.",
      keywords: ["passport", "impound", "section 10", "whether", "issue", "personal liberty", "hearing"],
      weight: 1,
    },
    {
      id: "rule",
      label: "Rule Stated",
      promptHint: "State your governing constitutional test under Articles 14, 19, and 21 (e.g., Gopalan formal test vs. interconnected fairness).",
      keywords: ["21", "14", "19", "fair", "just", "reasonable", "golden triangle", "natural justice", "audi alteram", "gopalan"],
      weight: 1,
    },
    {
      id: "application",
      label: "Applied to Facts",
      promptHint: "Apply your constitutional test to the impounding order, travel restriction, and absence of notice/reasons.",
      keywords: ["reasons", "notice", "arbitrary", "travel", "maneka", "statute", "gopalan", "satwant", "public interest"],
      weight: 1,
    },
    {
      id: "counter",
      label: "Counter Anticipated",
      promptHint: "Anticipate the opposing party's strongest claim on urgency, secrecy under Sec. 10(5), or fundamental rights.",
      keywords: ["post-decisional", "public interest", "urgent", "urgency", "however", "balance", "10(5)", "even if", "although"],
      weight: 1,
    },
  ],
  judgment: {
    headline:
      "“Procedure established by law” under Article 21 must be fair, just, and reasonable—not arbitrary, fanciful, or oppressive.",
    plainEnglishHeadline:
      "Any government procedure that restricts personal liberty must be fair, reasonable, and non-arbitrary—and give the person a fair chance to be heard.",
    reasoning:
      "Summary: The 7-judge Constitution Bench overruled the siloed approach of A.K. Gopalan (1950), holding that Articles 14, 19, and 21 form an interconnected Golden Triangle. While Section 10(3)(c) of the Passports Act was saved by reading natural justice into it, the Court mandated that citizens receive reasons and a fair (at minimum post-decisional) hearing.",
    holdings: [
      "The right to travel abroad is part of personal liberty under Article 21.",
      "Articles 14, 19 and 21 are interconnected.",
      "The Government must follow a fair, just and reasonable procedure (including natural justice) when impounding a passport.",
    ],
    outcome:
      "The impounding order was set aside following the Government’s undertaking to grant a post-decisional hearing, establishing India’s modern substantive due process standard.",
    takeaway:
      "Maneka Gandhi v. Union of India (1978) ensures that the State cannot curtail a citizen’s freedom to travel abroad without following a fair, just and reasonable procedure.",
    officialPdfUrl: "https://api.sci.gov.in/jonew/judis/5154.pdf",
    holdingSources: [
      {
        holdingIndex: 0,
        exhibitId: "article21",
        citationNote: "Article 21 personal liberty & Satwant Singh travel-abroad precedent",
      },
      {
        holdingIndex: 1,
        exhibitId: "article19",
        citationNote: "Golden Triangle nexus linking Articles 14, 19, and 21",
      },
      {
        holdingIndex: 2,
        exhibitId: "passports-act",
        citationNote: "Natural justice / post-decisional hearing read into Passports Act Sec. 10(3)(c)",
      },
    ],
  },
  proceeding: {
    templateId: "constitution_bench_art32",
    recordStatus: "widely-reported-citation-pending",
    docketReference: "Writ Petition under Article 32 (Docket No. TODO-verify against (1978) 1 SCC 248)",
    benchComposition: {
      label: "7-Judge Constitution Bench",
      constitutionalProvision: "Article 145(3), Constitution of India (min. 5 Judges for substantial constitutional questions)",
      justices: [
        "TODO-verify: Full 7-Justice roster and presiding CJI from AIR 1978 SC 597 / (1978) 1 SCC 248",
      ],
      verificationStatus: "TODO-verify",
      verifyNote: "Official SCI judgment PDF URL is linked; exact 7-Justice roster and opinion-by-opinion authorship require pinpoint check.",
    },
    preHearing: {
      filingMode: "Article 32 Writ Petition filed via Advocate-on-Record",
      aorAndScrutinyNote: "Writ Petition challenging the July 1977 passport impounding order placed through Registry scrutiny (exact defects/dates TODO-verify).",
      listingAndNoticeNote: "Listed for preliminary hearing; notice issued to the Union of India (dates TODO-verify).",
      pleadingsExchangeNote: "Union of India relied on Section 10(3)(c) & 10(5) of the Passports Act, 1967; Petitioner challenged unreasoned seizure under Arts. 14, 19 & 21.",
      benchConstitutionNote: "Constituted under Article 145(3) as a 7-Judge Constitution Bench given the substantial question revisiting A.K. Gopalan (1950).",
      todoVerifyItems: [
        "TODO-verify: Exact Writ Petition number, AoR names, filing/notice/counter-affidavit/rejoinder dates, and reference order.",
        "TODO-verify: Exact Supreme Court Rules, 1966 Order/Rule provisions invoked during 1977–1978.",
      ],
    },
    filings: {
      synopsisTitle: "Maneka Gandhi — Writ Synopsis & List of Dates",
      listOfDatesSummary: [
        { dateLabel: "July 1977", event: "Central Government impounded Maneka Gandhi's passport under Sec. 10(3)(c) without prior notice or reasons.", verificationStatus: "widely-reported-citation-pending" },
        { dateLabel: "1977–1978 (TODO-verify exact dates)", event: "Writ Petition under Article 32 filed; pleadings exchanged; referred to 7-Judge Constitution Bench.", verificationStatus: "TODO-verify" },
        { dateLabel: "1978 (TODO-verify exact pronouncement date)", event: "7-Judge Bench pronounced judgment (citation AIR 1978 SC 597 / (1978) 1 SCC 248).", verificationStatus: "TODO-verify" },
      ],
      authoritiesCompilationIds: ["article21", "article19", "passports-act", "writ-petition", "gopalan", "passport"],
    },
    appearances: [
      {
        side: "petitioner",
        partyLabel: "Petitioner (Maneka Gandhi)",
        counselSummary: "Appearing Senior Counsel & AoR (names TODO-verify from (1978) 1 SCC 248)",
        verificationStatus: "TODO-verify",
        verifyNote: "Verify exact Senior Counsel, junior counsel, and AoR names from official judgment header.",
      },
      {
        side: "respondent",
        partyLabel: "Respondent (Union of India)",
        counselSummary: "Law Officers & Counsel for Union of India (names TODO-verify from (1978) 1 SCC 248)",
        verificationStatus: "TODO-verify",
        verifyNote: "Verify whether Attorney General / Solicitor General / Additional Solicitor General appeared and exact names.",
      },
    ],
    hasInterveners: false,
    opinions: [
      {
        id: "mg-op-majority",
        author: "Majority / Separate Concurring Opinions (TODO-verify exact Judge-by-Judge authorship)",
        stance: "majority",
        voteLabel: "7-Judge Bench — Overruled Gopalan silos (TODO-verify exact split/partial dissent)",
        summary:
          "Summary: Held that 'procedure established by law' under Article 21 cannot be arbitrary, fanciful, or oppressive; linked Articles 14, 19, and 21 (Golden Triangle); and saved Section 10(3)(c) by reading in natural justice (reasons & post-decisional hearing).",
        verificationStatus: "TODO-verify",
        verifyNote: "Verify exact authorship of each concurring/separate opinion and any partial dissent from AIR 1978 SC 597.",
      },
    ],
    postJudgment: {
      operativeOrder:
        "Section 10(3)(c) was not struck down as void; the Court recorded the Union Government's undertaking to supply reasons/representation and afford a post-decisional hearing.",
      consequence:
        "Transformed Article 21 from formal statutory compliance under Gopalan (1950) into India's foundational substantive-due-process standard.",
      laterDevelopments: [
        "Expanded Article 21 jurisprudence (linking Articles 14, 19 & 21) into environmental dignity (Ratlam, 1980) and workplace safety (Vishaka, 1997).",
      ],
      doctrineLinkNote: "Links Gopalan (1950) → Maneka (1978) → Ratlam (1980) → Vishaka (1997) in Doctrine Map.",
    },
    todoVerify: [
      "Maneka Gandhi: Verify Writ Petition docket no., exact dates of filing/notice/counter-affidavit/rejoinder/reserved/pronouncement.",
      "Maneka Gandhi: Verify all 7 Justices on the Bench and exact authorship/dissents in AIR 1978 SC 597 / (1978) 1 SCC 248.",
      "Maneka Gandhi: Verify named counsel and AoRs for Petitioner and Union of India, plus exact wording of Government undertaking.",
    ],
  },
  roles: [
    {
      id: "petitioner",
      label: "Petitioner’s Counsel",
      shortTitle: "Argue for Maneka Gandhi",
      description:
        "Challenge the unreasoned passport impounding order under Articles 14, 19(1)(a), and 21.",
      objective: "Establish that fair procedure and natural justice govern Article 21",
      benchQuestion:
        "Hon’ble Judge: Article 21 says ‘procedure established by law’. The State followed the Passports Act. Why is that not enough?",
      writtenPrompt:
        "Draft your IRAC submission: (1) Issue on Section 10(3)(c), (2) Rule linking Arts. 14/19/21, (3) Application to unreasoned impounding, (4) Counter on urgency via post-decisional hearing.",
      options: [
        "Any procedure written in a statute automatically satisfies Article 21.",
        "The procedure itself must be just, fair, and reasonable—not arbitrary—and must respect natural justice.",
        "Passports are completely outside Indian statutory law.",
      ],
      correctIndex: 1,
      feedbackCorrect:
        "Commendable submission! You articulated the core Maneka principle: statutory procedure must itself be fair, just, and reasonable.",
      feedbackRetry:
        "Review the Petitioner’s argument: mere existence of a statute does not satisfy Article 21 if the procedure is arbitrary or denies natural justice.",
      cameraPreset: "petitioner",
    },
    {
      id: "state",
      label: "State’s Counsel",
      shortTitle: "Argue for the Union of India",
      description:
        "Defend statutory authority under Section 10(3)(c) while addressing constitutional fairness.",
      objective: "Reconcile public-interest urgency with post-decisional hearing",
      benchQuestion:
        "Hon’ble Judge: Can the government impound a citizen’s passport without giving a fair opportunity to be heard?",
      writtenPrompt:
        "Draft your IRAC submission: explain Section 10(3)(c) urgency while conceding how a post-decisional hearing satisfies Article 21 fairness.",
      options: [
        "Yes, executive orders can never be reviewed by any court.",
        "Public interest allows urgent action, but fairness and a post-decisional hearing cannot be ignored.",
        "Fundamental Rights do not apply to travel documents.",
      ],
      correctIndex: 1,
      feedbackCorrect:
        "Measured advocacy! Recognizing post-decisional hearing saved Section 10(3)(c) from unconstitutionality.",
      feedbackRetry:
        "Consider the Court’s synthesis: urgent public interest cannot permanently erase the duty to afford a fair hearing.",
      cameraPreset: "state",
    },
    {
      id: "judge",
      label: "Presiding Judge",
      shortTitle: "Deliver the Bench Ruling",
      description:
        "Weigh both counsel submissions on the Constitution Bench and craft a balanced order.",
      objective: "Read natural justice into statutory procedure under Article 21",
      benchQuestion:
        "As Presiding Judge, which ruling best balances public interest and constitutional personal liberty?",
      writtenPrompt:
        "Draft your ratio decidendi (Issue, Golden Triangle Rule, Application to Passports Act, and Post-Decisional Counterbalance).",
      options: [
        "Accept any harsh procedure so long as it appears in a statute.",
        "Strike down the entire Passports Act permanently.",
        "Uphold the Act by reading natural justice into it: procedure under Article 21 must be fair, just, and reasonable.",
      ],
      correctIndex: 2,
      feedbackCorrect:
        "Judicial precision! Reading natural justice into Section 10(3)(c) harmonized statutory power with Article 21 liberty.",
      feedbackRetry:
        "Revisit the majority opinion: the Court preserved the statute while reading in fair procedure.",
      cameraPreset: "bench",
    },
  ],
  questionBank: [
    {
      id: "mg-q1",
      type: "mcq",
      conceptTags: ["art21", "procedural_fairness"],
      question: "What standard must a procedure under Article 21 satisfy after Maneka Gandhi?",
      options: [
        "Any procedure passed by ordinance",
        "Fair, just, and reasonable—not arbitrary, fanciful, or oppressive",
        "Approved by the Cabinet alone",
      ],
      correctIndex: 1,
      rationale:
        "Procedure established by law under Article 21 cannot be arbitrary, fanciful, or oppressive; it must be fair, just, and reasonable.",
    },
    {
      id: "mg-q2",
      type: "mcq",
      conceptTags: ["art14", "art19", "art21"],
      question: "Which three Articles form the “Golden Triangle” read together by the Court?",
      options: [
        "Articles 14, 19 and 21",
        "Articles 51, 52 and 53",
        "Articles 352, 356 and 360",
      ],
      correctIndex: 0,
      rationale:
        "Articles 14 (equality), 19 (fundamental freedoms), and 21 (life & personal liberty) operate as an interconnected code.",
    },
    {
      id: "mg-q3",
      type: "mcq",
      conceptTags: ["natural_justice", "procedural_fairness"],
      question: "How did the Bench treat Section 10(3)(c) of the Passports Act, 1967?",
      options: [
        "Struck it down as void",
        "Upheld it by reading natural justice (a post-decisional hearing) into the provision",
        "Held passports are outside judicial review",
      ],
      correctIndex: 1,
      rationale:
        "The Court saved Section 10(3)(c) by reading audi alteram partem into the statutory scheme via post-decisional hearing.",
    },
    {
      id: "mg-q4",
      type: "mcq",
      conceptTags: ["art21"],
      question: "Which 1950 precedent's watertight-compartments reading of Fundamental Rights did Maneka Gandhi reject?",
      options: [
        "A.K. Gopalan v. State of Madras",
        "Kesavananda Bharati v. State of Kerala",
        "Ratlam Municipality v. Vardhichand",
      ],
      correctIndex: 0,
      rationale:
        "A.K. Gopalan (1950) treated Article 21 as isolated from Articles 14 and 19; Maneka Gandhi overruled that siloed approach.",
    },
    {
      id: "mg-q5",
      type: "authority",
      conceptTags: ["art21", "art19"],
      prompt:
        "A client's right to travel abroad for journalism is blocked. Which authority establishes that going abroad is part of Article 21 personal liberty?",
      hand: [
        {
          id: "mg-c-satwant",
          title: "Satwant Singh Sawhney v. Passport Officer",
          citation: "AIR 1967 SC 1836",
          summary: "Summary: Recognized foreign travel within Article 21 personal liberty.",
          conceptTags: ["art21"],
        },
        {
          id: "mg-c-art368",
          title: "Article 368 Amending Clause",
          citation: "Constitution of India",
          summary: "Summary: Constitutional amendment power.",
          conceptTags: ["basic_structure"],
        },
        {
          id: "mg-c-sec152",
          title: "Section 152 BNSS (ex-133 CrPC)",
          citation: "BNSS 2023",
          summary: "Summary: Magistrate power over public nuisance.",
          conceptTags: ["public_duty"],
        },
        {
          id: "mg-c-cedaw",
          title: "CEDAW Convention",
          citation: "UN Treaty",
          summary: "Summary: Workplace gender equality norms.",
          conceptTags: ["gender_equality"],
        },
      ],
      bestId: "mg-c-satwant",
      why: {
        "mg-c-satwant": "Satwant Singh Sawhney (1967) directly established that personal liberty includes the right to travel abroad.",
        "mg-c-art368": "Article 368 governs constitutional amendments, not travel liberty.",
        "mg-c-sec152": "Section 152 BNSS addresses public nuisance orders, not passports.",
        "mg-c-cedaw": "CEDAW was relied on in Vishaka for workplace equality.",
      },
      rationale:
        "Maneka Gandhi affirmed Satwant Singh Sawhney (1967) to anchor foreign travel inside Article 21 personal liberty.",
    },
    {
      id: "mg-q6",
      type: "authority",
      conceptTags: ["natural_justice", "art14"],
      prompt:
        "An officer withholds all reasons for seizing a travel document indefinitely without ever granting a hearing. Which principle defeats this?",
      hand: [
        {
          id: "mg-c-audi",
          title: "Audi Alteram Partem & Art. 14 Non-Arbitrariness",
          citation: "Natural Justice & Art. 14",
          summary: "Summary: Requires reasons and a fair (at least post-decisional) hearing.",
          conceptTags: ["natural_justice", "art14"],
        },
        {
          id: "mg-c-pleasure",
          title: "Article 310 Pleasure Doctrine",
          citation: "Constitution of India",
          summary: "Summary: Applies to civil service tenure.",
          conceptTags: ["procedural_fairness"],
        },
        {
          id: "mg-c-schedule9",
          title: "Ninth Schedule Immunity",
          citation: "Constitution of India",
          summary: "Summary: Relates to specified land/agrarian statutes.",
          conceptTags: ["basic_structure"],
        },
        {
          id: "mg-c-art110",
          title: "Article 110 Money Bill",
          citation: "Constitution of India",
          summary: "Summary: Governs Money Bills.",
          conceptTags: ["judicial_review"],
        },
      ],
      bestId: "mg-c-audi",
      why: {
        "mg-c-audi": "Correct—audi alteram partem and Article 14 forbid unreasoned, indefinite deprivation without a fair hearing.",
        "mg-c-pleasure": "Article 310 applies to civil posts, not citizens' travel rights.",
        "mg-c-schedule9": "Ninth Schedule is unrelated to executive passport orders.",
        "mg-c-art110": "Article 110 concerns legislative Money Bills.",
      },
      rationale:
        "Fair procedure under Article 21 and non-arbitrariness under Article 14 require reasons and a hearing.",
    },
    {
      id: "mg-q7",
      type: "transfer",
      conceptTags: ["art14", "art19", "art21", "natural_justice"],
      scenario:
        "A State authority cancels a student activist's passport overnight to stop her from attending an international conference, giving zero reasons and refusing any post-order hearing.",
      prompt:
        "Apply Maneka Gandhi: which parts of the ruling help the student, and how would the State try to defend its action?",
      rubric: [
        {
          id: "issue",
          label: "Issue Spotted",
          promptHint: "Identify unreasoned cancellation of passport blocking foreign travel.",
          keywords: ["passport", "cancel", "travel", "conference", "without reasons", "hearing"],
          weight: 1,
        },
        {
          id: "rule",
          label: "Rule Stated",
          promptHint: "Invoke Art. 21 fair, just & reasonable procedure, Art. 14, and Art. 19(1)(a).",
          keywords: ["21", "14", "19", "fair", "reasonable", "golden triangle", "maneka"],
          weight: 1,
        },
        {
          id: "application",
          label: "Applied to Facts",
          promptHint: "Explain why refusing reasons and any hearing makes the order arbitrary.",
          keywords: ["arbitrary", "post-decisional", "reasons", "natural justice", "audi alteram"],
          weight: 1,
        },
        {
          id: "counter",
          label: "State Argument Anticipated",
          promptHint: "Note the State's public interest / urgency claim and why it still cannot deny a post-decisional hearing.",
          keywords: ["state", "public interest", "urgent", "security", "statute", "however", "still"],
          weight: 1,
        },
      ],
      modelSummary:
        "Summary: Under Maneka Gandhi, traveling abroad is part of Article 21 personal liberty and implicates Article 19(1)(a) expression. While the State may argue urgent public interest under statute, it cannot permanently withhold reasons or deny a prompt post-decisional hearing—doing so violates Article 14 non-arbitrariness and Article 21 fair procedure.",
      rationale:
        "Maneka Gandhi protects citizens against arbitrary travel bans by requiring fair, reasoned procedure and at least a post-decisional hearing.",
    },
    {
      id: "mg-q8",
      type: "transfer",
      conceptTags: ["procedural_fairness", "art21", "natural_justice"],
      scenario:
        "An administrative board blacklists a freelance journalist from government press briefings under an internal circular that provides no hearing and no written order.",
      prompt:
        "Apply Maneka Gandhi's procedural fairness rule to evaluate this blacklisting order.",
      rubric: [
        {
          id: "issue",
          label: "Issue Spotted",
          promptHint: "Identify unreasoned blacklisting affecting livelihood/expression.",
          keywords: ["blacklist", "journalist", "press", "hearing", "written"],
          weight: 1,
        },
        {
          id: "rule",
          label: "Rule Stated",
          promptHint: "State Arts. 14, 19(1)(a), and 21 require fair, non-arbitrary procedure.",
          keywords: ["14", "19", "21", "fair", "reasonable", "natural justice"],
          weight: 1,
        },
        {
          id: "application",
          label: "Applied to Facts",
          promptHint: "Show that an internal circular without reasons or hearing is arbitrary.",
          keywords: ["arbitrary", "reasons", "notice", "opportunity", "circular"],
          weight: 1,
        },
        {
          id: "counter",
          label: "Counter Anticipated",
          promptHint: "Address administrative discretion vs constitutional accountability.",
          keywords: ["discretion", "however", "security", "state", "review", "post-decisional"],
          weight: 1,
        },
      ],
      modelSummary:
        "Summary: Even where an administrative circular grants discretion, Maneka Gandhi demands that state action affecting Article 19(1)(a) expression and Article 21 liberty be fair, non-arbitrary (Article 14), and accompanied by reasons and an opportunity to be heard.",
      rationale:
        "Maneka Gandhi transformed administrative law by making fairness and non-arbitrariness mandatory across state action.",
    },
    {
      id: "mg-q9",
      type: "flaw",
      conceptTags: ["art21", "art14", "art19"],
      prompt: "Spot the constitutional flaw in this counsel's submission:",
      argument:
        "My Lords, because Parliament validly passed the Passports Act under its legislative power, the procedure in Section 10 is automatically valid under Article 21—Articles 14 and 19 have no bearing once Article 21 is invoked.",
      flaws: [
        "It wrongly relies on the overruled A.K. Gopalan silo theory instead of Maneka Gandhi's Golden Triangle (Arts. 14, 19 & 21).",
        "It forgets that Parliament has no power to enact passport statutes.",
        "It claims Article 32 only applies to criminal trials.",
      ],
      correctFlawIndex: 0,
      rationale:
        "Maneka Gandhi rejected Gopalan's silo theory: any law depriving liberty under Article 21 must also pass Article 14 non-arbitrariness and Article 19 reasonableness.",
    },
    {
      id: "mg-q10",
      type: "flaw",
      conceptTags: ["natural_justice", "procedural_fairness"],
      prompt: "Spot the legal flaw in this student's summary of Maneka Gandhi:",
      argument:
        "The Supreme Court struck down Section 10(3)(c) of the Passports Act entirely and held that the Government can never impound a passport before completing a full trial-like prior hearing.",
      flaws: [
        "The Court actually upheld Section 10(3)(c) by reading in natural justice and allowed urgent impounding followed by a prompt post-decisional hearing.",
        "The Court ruled that only High Courts may issue or cancel passports.",
        "The Court dismissed Maneka Gandhi's petition for lack of locus standi.",
      ],
      correctFlawIndex: 0,
      rationale:
        "The Bench saved Section 10(3)(c) via constitutional interpretation and recognized post-decisional hearings for genuine urgency.",
    },
    {
      id: "mg-q11",
      type: "crosscase",
      conceptTags: ["art21", "procedural_fairness", "natural_justice"],
      prompt:
        "A citizen's driver's license is suspended indefinitely by a statutory official with zero reasons and zero hearing. Which precedent directly establishes that statutory procedure restricting liberty must be fair, just, and reasonable?",
      options: [
        { slug: "maneka", label: "Maneka Gandhi v. Union of India (1978)" },
        { slug: "kesavananda", label: "Kesavananda Bharati v. State of Kerala (1973)" },
        { slug: "ratlam", label: "Municipal Council, Ratlam v. Vardhichand (1980)" },
        { slug: "vishaka", label: "Vishaka v. State of Rajasthan (1997)" },
      ],
      answerSlug: "maneka",
      rationale:
        "Maneka Gandhi is the foundational precedent requiring statutory procedures under Article 21 to be fair, just, and reasonable.",
    },
    {
      id: "mg-q12",
      type: "crosscase",
      conceptTags: ["art14", "art19", "art21"],
      prompt:
        "Which precedent overruled the 1950 A.K. Gopalan compartments approach and fused Articles 14, 19, and 21 into the 'Golden Triangle'?",
      options: [
        { slug: "maneka", label: "Maneka Gandhi v. Union of India (1978)" },
        { slug: "kesavananda", label: "Kesavananda Bharati v. State of Kerala (1973)" },
        { slug: "ratlam", label: "Municipal Council, Ratlam v. Vardhichand (1980)" },
        { slug: "vishaka", label: "Vishaka v. State of Rajasthan (1997)" },
      ],
      answerSlug: "maneka",
      rationale:
        "Maneka Gandhi (1978) established the Golden Triangle uniting Articles 14, 19, and 21.",
    },
  ],
};
