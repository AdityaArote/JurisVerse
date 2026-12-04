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
  facts: [
    "In July 1977, the Government of India impounded journalist Maneka Gandhi’s passport “in the interests of the general public” under Section 10(3)(c) of the Passports Act, 1967.",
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
        "The Central Government impounded Maneka Gandhi’s passport in the public interest under Section 10(3)(c) of the Passports Act, 1967.",
      extract:
        "The impounding communication directed her to surrender her passport within seven days in the interest of the general public, without initially disclosing reasons.",
      sourceLabel: "Supreme Court Judgment",
      sourceLocator: "Fact summary & submissions",
      sourceUrl: "https://api.sci.gov.in/jonew/judis/5154.pdf",
    },
    {
      id: "article21",
      title: "Article 21 — Protection of Life & Liberty",
      classification: "Primary law",
      summary:
        "Protects life and personal liberty against arbitrary executive or legislative deprivation.",
      extract:
        "“No person shall be deprived of his life or personal liberty except according to procedure established by law.”",
      sourceLabel: "Constitution of India",
      sourceLocator: "Article 21",
      sourceUrl: "https://legislative.gov.in/constitution-of-india/",
    },
    {
      id: "article19",
      title: "Article 19(1)(a) & Freedom of Expression",
      classification: "Primary law",
      summary:
        "The passport restriction implicated the right to travel abroad in connection with free expression and journalism.",
      extract:
        "Article 19 protects fundamental freedoms subject to reasonable restrictions under Articles 19(2)–(6), connecting liberty and expression.",
      sourceLabel: "Constitution of India",
      sourceLocator: "Article 19",
      sourceUrl: "https://legislative.gov.in/constitution-of-india/",
    },
    {
      id: "passports-act",
      title: "Passports Act, 1967 — Section 10(3)(c) & 10(5)",
      classification: "Primary law",
      summary:
        "Authorized impounding a passport in the interests of the general public and allowed withholding reasons in public interest.",
      extract:
        "The validity of the statutory impounding power and the duty to afford a post-decisional hearing were central to the challenge.",
      sourceLabel: "Supreme Court Judgment",
      sourceLocator: "Statutory provisions & Section 10",
      sourceUrl: "https://api.sci.gov.in/jonew/judis/5154.pdf",
    },
    {
      id: "writ-petition",
      title: "Article 32 Writ Petition",
      classification: "Historical fact",
      summary:
        "Maneka Gandhi petitioned the Supreme Court directly for enforcement of her fundamental rights.",
      extract:
        "The petition framed the unreasoned impounding as an arbitrary restriction violating equality, expression, and personal liberty.",
      sourceLabel: "Supreme Court Judgment",
      sourceLocator: "Petition & parties’ submissions",
      sourceUrl: "https://api.sci.gov.in/jonew/judis/5154.pdf",
    },
    {
      id: "gopalan",
      title: "A.K. Gopalan v. State of Madras (1950)",
      classification: "Teaching note",
      summary:
        "Earlier precedent treated Fundamental Rights as isolated compartments; Maneka Gandhi replaced it with the Golden Triangle.",
      extract:
        "The 7-judge bench revisited prior authorities to hold that Articles 14, 19, and 21 are mutually reinforcing rather than mutually exclusive.",
      sourceLabel: "Supreme Court Judgment",
      sourceLocator: "Prior authorities & analysis",
      sourceUrl: "https://api.sci.gov.in/jonew/judis/5154.pdf",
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
      speaker: "Immigration Officer",
      dialogue:
        "Ms. Gandhi, your passport has been impounded by the Government of India. You cannot travel abroad.",
      secondarySpeaker: "Maneka Gandhi",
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
      speaker: "Immigration Officer",
      dialogue:
        "We have received instructions from the Ministry under Section 10(3)(c) of the Passports Act, 1967.",
      secondarySpeaker: "Maneka Gandhi",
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
      speaker: "Petitioner’s Counsel",
      dialogue:
        "The impounding of the passport without a fair opportunity violates Articles 14, 19(1)(a) and 21 of the Constitution.",
      narration:
        "Petitioner's Counsel argues that impounding a passport without reasons or a fair hearing violates Articles 14, 19(1)(a), and 21 of the Constitution.",
      calloutBadge: "Golden Triangle",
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
      speaker: "State’s Counsel",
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
      speaker: "Hon’ble Supreme Court",
      dialogue:
        "The procedure under Article 21 must be fair, just and reasonable. It cannot be arbitrary, fanciful or oppressive.",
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
        "The right to travel abroad is part of the personal liberty under Article 21.",
        "Articles 14, 19 and 21 are interconnected.",
        "The Government must follow a fair, just and reasonable procedure before impounding a passport.",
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
        "Outcome: The impounding order was set aside, laying down a lasting precedent for the protection of personal liberty and the right to travel.",
      dialogue:
        "The impounding order was set aside, laying down a lasting precedent for the protection of personal liberty and the right to travel.",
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
    stateTitle: "Respondent’s Submissions (Union of India)",
    statePoints: [
      "Section 10(3)(c) of the Passports Act, 1967 empowers the Central Government to impound a passport in the interests of the general public.",
      "Under Section 10(5), reasons may be withheld from the passport holder where disclosure is contrary to public interest.",
      "Under the earlier A.K. Gopalan doctrine, Article 21 is satisfied once a valid statutory procedure exists.",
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
  judgment: {
    headline:
      "“Procedure established by law” under Article 21 must be fair, just, and reasonable—not arbitrary, fanciful, or oppressive.",
    reasoning:
      "The 7-judge Constitution Bench overruled the siloed approach of A.K. Gopalan (1950), holding that Articles 14, 19, and 21 form an interconnected Golden Triangle. While Section 10(3)(c) of the Passports Act was saved by reading natural justice into it, the Court mandated that citizens receive reasons and a fair (at minimum post-decisional) hearing.",
    holdings: [
      "The right to travel abroad is part of personal liberty under Article 21.",
      "Articles 14, 19 and 21 are interconnected.",
      "The Government must follow a fair, just and reasonable procedure before impounding a passport.",
    ],
    outcome:
      "The impounding order was set aside following the Government’s undertaking to grant a post-decisional hearing, establishing India’s modern substantive due process standard.",
    takeaway:
      "Maneka Gandhi v. Union of India (1978) ensures that the State cannot curtail a citizen’s freedom to travel abroad without following a fair, just and reasonable procedure.",
    officialPdfUrl: "https://api.sci.gov.in/jonew/judis/5154.pdf",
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
        "Summarize why Section 10(3)(c) cannot operate arbitrarily and how Articles 14, 19, and 21 connect.",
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
        "Explain the statutory basis under Section 10 and how a post-decisional hearing balances urgent public interest.",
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
        "Draft your ratio decidendi connecting Article 21, Article 14, and the Passports Act, 1967.",
      options: [
        "Accept any harsh procedure so long as it appears in a statute.",
        "Strike down the entire Passports Act permanently.",
        "Uphold the Act by reading natural justice into it: procedure under Article 21 must be fair, just, and reasonable.",
      ],
      correctIndex: 2,
      feedbackCorrect:
        "Judicial precision! Reading natural justice into Section 10(3)(c) harmonized statutory power with Article 21 liberty.",
      feedbackRetry:
        "Revisit Justice Bhagwati’s majority opinion: the Court preserved the statute while reading in fair procedure.",
      cameraPreset: "bench",
    },
  ],
  quiz: [
    {
      id: "mg-q1",
      question: "What document did the government impound in July 1977?",
      options: ["Her passport", "Her property title", "Her press accreditation"],
      correctIndex: 0,
      rationale: "The Central Government impounded Maneka Gandhi’s passport under Section 10(3)(c) of the Passports Act, 1967.",
    },
    {
      id: "mg-q2",
      question: "In which year did the Supreme Court deliver the Maneka Gandhi judgment?",
      options: ["1950", "1978", "1991"],
      correctIndex: 1,
      rationale: "The landmark 7-judge bench judgment was delivered in January 1978 (AIR 1978 SC 597).",
    },
    {
      id: "mg-q3",
      question: "Which three Articles form the “Golden Triangle” read together by the Court?",
      options: [
        "Articles 14, 19 and 21",
        "Articles 51, 52 and 53",
        "Articles 352, 356 and 360",
      ],
      correctIndex: 0,
      rationale: "Articles 14 (equality), 19 (fundamental freedoms), and 21 (life & personal liberty) must be read together.",
    },
    {
      id: "mg-q4",
      question: "What standard must a procedure under Article 21 satisfy?",
      options: [
        "Any procedure passed by ordinance",
        "Just, fair, and reasonable",
        "Approved by the Cabinet alone",
      ],
      correctIndex: 1,
      rationale: "Procedure established by law under Article 21 cannot be arbitrary, fanciful, or oppressive; it must be fair, just, and reasonable.",
    },
  ],
};
