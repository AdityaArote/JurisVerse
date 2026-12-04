import type { LandmarkCase } from "@/app/types/case";

export const ratlamCase: LandmarkCase = {
  slug: "ratlam",
  name: "Municipal Council, Ratlam v. Vardichan (1980)",
  shortTitle: "Ratlam Municipality (1980)",
  year: 1980,
  citation: "AIR 1980 SC 1622 • Justice V.R. Krishna Iyer",
  benchSize: "2-Judge Bench",
  articles: "Section 133 CrPC & Art. 21",
  difficulty: "Public Interest & Environment",
  estimatedMinutes: "20–30 min",
  badgeTitle: "Public Health Scholar",
  badgeIcon: "🌿",
  heroImage: "/images/storyboard/ratlam-case.jpg",
  constitutionalBackground:
    "Local municipalities frequently cited budgetary shortages to avoid building drains and sanitation facilities, threatening community health and dignity.",
  facts: [
    "Residents of Ward No. 12 in Ratlam, Madhya Pradesh, suffered from overflowing open drains, stinking filth, industrial effluent, and no public toilets.",
    "Led by Vardichan, citizens petitioned the Sub-Divisional Magistrate under Section 133 of the Criminal Procedure Code (CrPC) to abate the public nuisance.",
    "The Magistrate ordered the Municipality to build drains and public latrines. The Municipality appealed, pleading lack of financial funds.",
    "Legal Issue: Can a statutory municipal body escape its mandatory duty to provide basic sanitation by pleading lack of funds?",
  ],
  exhibits: [
    {
      id: "sec133",
      title: "Section 133 CrPC — Removal of Public Nuisance",
      classification: "Primary law",
      summary:
        "Empowers a Magistrate to pass conditional and final orders directing local bodies or persons to abate public nuisances.",
      extract:
        "Public nuisance harming community health empowers judicial intervention to compel statutory remediation.",
      sourceLabel: "Code of Criminal Procedure",
      sourceLocator: "Section 133",
      sourceUrl: "https://www.indiacode.nic.in/",
    },
    {
      id: "municipal-act",
      title: "M.P. Municipalities Act — Statutory Duty",
      classification: "Primary law",
      summary:
        "Places an affirmative, obligatory duty on the Municipal Council to construct drains and maintain public sanitation.",
      extract:
        "Statutory duties affecting human health cannot be treated as discretionary spending.",
      sourceLabel: "Supreme Court Judgment",
      sourceLocator: "AIR 1980 SC 1622",
      sourceUrl: "https://main.sci.gov.in/",
    },
    {
      id: "ward12",
      title: "Ward No. 12 Inspection Record",
      classification: "Historical fact",
      summary:
        "Residents lived amid stagnant sewage, mosquito breeding grounds, and factory discharge with zero public sanitation.",
      extract:
        "The Magistrate personally inspected the locality before ordering time-bound remedial construction.",
      sourceLabel: "Supreme Court Judgment",
      sourceLocator: "Factual Background",
      sourceUrl: "https://main.sci.gov.in/",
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
      speaker: "Ward 12 Residents",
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
      location: "Section 133 CrPC Appeal",
      title: "Municipal Council, Ratlam v. Vardichan (1980)",
      titleTone: "navy",
      imageSrc: "/images/courtroom/supreme-court.jpg",
      imageAlt: "Supreme Court hearing the municipal sanitation appeal",
      speaker: "Municipality’s Counsel",
      dialogue:
        "Our treasury lacks the funds required to construct an entire drainage and sanitation network.",
      secondarySpeaker: "Residents’ Counsel",
      secondaryDialogue:
        "Public health and human dignity are mandatory statutory duties—lack of funds is no excuse!",
      narration:
        "Scene 2. The Municipality appeals the Magistrate's Section 133 CrPC order, pleading financial poverty. Residents argue statutory public health duties are non-negotiable.",
      calloutBadge: "Sec. 133 CrPC",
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
      speaker: "Justice V.R. Krishna Iyer",
      dialogue:
        "Decency and dignity are non-negotiable facets of human rights. A municipality cannot plead poverty to evade statutory sanitation duties.",
      bullets: [
        "Statutory bodies cannot plead lack of funds to evade mandatory public health duties.",
        "Magistrates hold wide affirmative power under Section 133 CrPC to abate public nuisance.",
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
    petitionerTitle: "Residents’ Submissions (Vardichan)",
    petitionerPoints: [
      "Open drains and filth create a severe public nuisance threatening community health.",
      "Section 133 CrPC empowers a Magistrate to direct removal of public nuisances.",
      "Maintaining clean drains and sanitation is an obligatory statutory duty of the Municipality.",
    ],
    stateTitle: "Municipality’s Submissions",
    statePoints: [
      "The Municipal Council lacks sufficient funds and faces competing budget priorities.",
      "Constructing drainage networks and public toilets requires major capital and time.",
      "Criminal courts under Section 133 CrPC should not dictate municipal spending.",
    ],
    keyQuestions: [
      "Can a municipal council plead lack of funds to avoid statutory sanitation duties?",
      "Does Section 133 CrPC empower a Magistrate to issue affirmative civic directions?",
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
      prompt: "What judicial remedy works best under Section 133 CrPC?",
      options: [
        { id: "phased", label: "Enforce a practical, time-bound low-cost sanitation & drainage plan" },
        { id: "fine", label: "Only impose a symbolic fine with no drains built" },
      ],
    },
  ],
  judgment: {
    headline:
      "Decency and dignity are non-negotiable facets of human rights—a municipality cannot plead poverty to evade public sanitation.",
    reasoning:
      "Justice V.R. Krishna Iyer held that statutory obligations to maintain public health override budgetary excuses, affirming the Magistrate’s authority under Section 133 CrPC to mandate time-bound drains and public latrines.",
    holdings: [
      "Lack of funds does not excuse non-performance of mandatory statutory public health duties.",
      "Section 133 CrPC empowers Magistrates to compel affirmative municipal action.",
      "Social justice requires clean, dignified living conditions for all citizens.",
    ],
    outcome:
      "The Magistrate’s order was upheld with a supervised, practical schedule for drains, mosquito abatement, and public sanitation.",
    takeaway:
      "Ratlam Municipality (1980) turned criminal nuisance law into a vibrant constitutional tool for environmental and civic accountability.",
    officialPdfUrl: "https://main.sci.gov.in/",
  },
  roles: [
    {
      id: "petitioner",
      label: "Residents’ Counsel",
      shortTitle: "Argue for Ward 12 Citizens",
      description: "Press for immediate enforcement of Section 133 CrPC against open sewage.",
      objective: "Prove mandatory civic duty overrides financial excuses",
      benchQuestion:
        "Hon’ble Judge: The Municipality says its treasury has no money. Why should the Court still compel action?",
      writtenPrompt: "Explain why Section 133 CrPC applies to municipal inaction.",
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
      writtenPrompt: "Propose how the Municipality can comply within realistic budgets.",
      options: [
        "Yes, financial shortage overrides all statutory duties.",
        "Funds are tight, so the Municipality should adopt a low-cost, phased sanitation scheme with State aid.",
        "Public sanitation is purely optional.",
      ],
      correctIndex: 1,
      feedbackCorrect: "Balanced advocacy! Phased, low-cost compliance respects both fiscal reality and human dignity.",
      feedbackRetry: "Leaving open sewage is unconstitutional; look for constructive phased compliance.",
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
      writtenPrompt: "Frame an enforceable directive under Section 133 CrPC.",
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
  quiz: [
    {
      id: "rt-q1",
      question: "Which body was ordered to provide drains and sanitation?",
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
      question: "Which section of the CrPC was invoked to stop the public nuisance?",
      options: ["Section 133 CrPC", "Section 302 IPC", "Section 420 IPC"],
      correctIndex: 0,
      rationale: "Section 133 CrPC authorizes Magistrates to remove public nuisances.",
    },
    {
      id: "rt-q3",
      question: "In which year did the Supreme Court decide the Ratlam case?",
      options: ["1960", "1980", "2005"],
      correctIndex: 1,
      rationale: "The judgment was delivered in 1980 (AIR 1980 SC 1622).",
    },
    {
      id: "rt-q4",
      question: "Can a municipality plead lack of funds to avoid basic sanitation?",
      options: [
        "Yes, in all cases",
        "No, statutory public health duties cannot be evaded by lack of funds",
        "Only during monsoon",
      ],
      correctIndex: 1,
      rationale: "The Court ruled that financial inability cannot excuse mandatory public health obligations.",
    },
  ],
};
