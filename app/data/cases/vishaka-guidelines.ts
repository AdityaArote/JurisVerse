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
        "The UN Convention on the Elimination of All Forms of Discrimination Against Women, ratified by India.",
      extract:
        "International conventions consistent with Fundamental Rights can be read into constitutional protections to fill domestic legislative gaps.",
      sourceLabel: "United Nations / SC Citation",
      sourceLocator: "AIR 1997 SC 3011",
      sourceUrl: "https://main.sci.gov.in/",
    },
    {
      id: "art141",
      title: "Articles 32 & 141 — Enforceable Judicial Guidelines",
      classification: "Primary law",
      summary:
        "Article 32 empowers enforcement of Fundamental Rights, and Article 141 makes Supreme Court declarations binding law across India.",
      extract:
        "Until Parliament enacts suitable legislation, the Vishaka Guidelines operated as binding law under Article 141.",
      sourceLabel: "Constitution of India",
      sourceLocator: "Articles 32 & 141",
      sourceUrl: "https://legislative.gov.in/constitution-of-india/",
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
      speaker: "Vishaka Collectives",
      dialogue:
        "Every working woman has a constitutional right to a safe, dignified workplace free from harassment.",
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
      speaker: "Petitioner’s Counsel",
      dialogue:
        "Workplace harassment violates Articles 14, 15, 19(1)(g), and 21. Read CEDAW into domestic rights under Article 141!",
      secondarySpeaker: "State’s Counsel",
      secondaryDialogue:
        "Legislation belongs to Parliament, though the State supports stronger safety measures for women.",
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
      speaker: "Chief Justice J.S. Verma",
      dialogue:
        "Gender equality includes protection from sexual harassment and the right to work with dignity.",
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
    stateTitle: "State’s Submissions",
    statePoints: [
      "Legislation is primarily the domain of Parliament rather than the judiciary.",
      "Existing criminal provisions apply generally, though specialized workplace rules are not yet enacted.",
      "The State supports measures to enhance women’s safety at workplaces.",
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
  ],
  judgment: {
    headline:
      "Every employer must ensure a safe workplace free from sexual harassment through binding Complaints Committees.",
    reasoning:
      "Invoking Articles 14, 15, 19(1)(g), 21, 32, and 141 alongside CEDAW, the Bench led by CJI J.S. Verma issued the binding Vishaka Guidelines, which governed India for 16 years until Parliament enacted the POSH Act, 2013.",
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
      writtenPrompt: "Cite Articles 32, 141, and CEDAW to justify binding guidelines.",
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
      writtenPrompt: "Outline preventive and redressal duties for employers.",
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
      writtenPrompt: "Draft the operative direction binding employers across India.",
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
  quiz: [
    {
      id: "vk-q1",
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
      question: "Which international convention did the Court rely on to interpret gender equality?",
      options: ["CEDAW", "Kyoto Protocol", "Geneva Convention on Sea"],
      correctIndex: 0,
      rationale: "India’s ratification of CEDAW reinforced the constitutional right to safe workplaces.",
    },
    {
      id: "vk-q3",
      question: "Which 2013 Act later codified the Vishaka Guidelines into statutory law?",
      options: ["The POSH Act, 2013", "The RTI Act, 2005", "The Companies Act, 2013"],
      correctIndex: 0,
      rationale: "The Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013.",
    },
    {
      id: "vk-q4",
      question: "Under which Article are Supreme Court guidelines binding law across India until legislation is passed?",
      options: ["Article 141", "Article 110", "Article 245"],
      correctIndex: 0,
      rationale: "Article 141 makes law declared by the Supreme Court binding on all courts and authorities.",
    },
  ],
};
