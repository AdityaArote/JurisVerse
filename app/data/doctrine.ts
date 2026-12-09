import type { CaseSlug, ConceptTag } from "@/app/types/case";

export interface GlossaryTerm {
  id: string;
  term: string;
  plainEnglish: string;
  legalMeaning: string;
  relatedConcepts: ConceptTag[];
}

export const CONCEPT_LABELS: Record<ConceptTag, string> = {
  art14: "Article 14 · Equality & Non-Arbitrariness",
  art19: "Article 19 · Fundamental Freedoms",
  art21: "Article 21 · Life & Personal Liberty",
  natural_justice: "Natural Justice · Audi Alteram Partem",
  basic_structure: "Basic Structure Doctrine (Art. 368)",
  judicial_review: "Judicial Review & Constitutional Supremacy",
  public_duty: "Mandatory Public Health & Civic Duty",
  gender_equality: "Gender Equality & Safe Workplace (Art. 15)",
  legislative_vacuum: "Art. 141 Guidelines in Legislative Vacuum",
  procedural_fairness: "Fair, Just & Reasonable Procedure",
};

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: "audi-alteram-partem",
    term: "Audi Alteram Partem",
    plainEnglish: "Hear the other side before deciding against them.",
    legalMeaning:
      "A core rule of natural justice requiring notice and a fair opportunity to respond before an adverse state action (or promptly after in genuine emergencies).",
    relatedConcepts: ["natural_justice", "procedural_fairness"],
  },
  {
    id: "locus-standi",
    term: "Locus Standi",
    plainEnglish: "The legal right to bring a case to court.",
    legalMeaning:
      "Traditionally limited to the directly aggrieved party, but broadened in Public Interest Litigation (PIL) so citizens or groups can approach courts for public wrongs.",
    relatedConcepts: ["public_duty", "judicial_review"],
  },
  {
    id: "ratio-decidendi",
    term: "Ratio Decidendi",
    plainEnglish: "The binding legal reason behind a court's decision.",
    legalMeaning:
      "The core legal principle necessary to decide the dispute, which binds lower courts under Article 141.",
    relatedConcepts: ["judicial_review"],
  },
  {
    id: "obiter-dicta",
    term: "Obiter Dicta",
    plainEnglish: "Side remarks by a judge that are persuasive, not strictly binding.",
    legalMeaning:
      "Incidental observations made by the Bench that do not directly determine the outcome of the case.",
    relatedConcepts: ["judicial_review"],
  },
  {
    id: "procedure-established-by-law",
    term: "Procedure Established by Law",
    plainEnglish: "The constitutional test governing how law may restrict life or personal liberty under Article 21.",
    legalMeaning:
      "Constitutional phrase in Article 21: traditionally contrasted formal enactment of any statute (as applied in 1950) against substantive fairness, non-arbitrariness, and reasonableness.",
    relatedConcepts: ["art21", "procedural_fairness"],
  },
  {
    id: "golden-triangle",
    term: "Golden Triangle (Arts. 14, 19, 21)",
    plainEnglish: "Reading equality, personal freedoms, and liberty as one connected test rather than separate boxes.",
    legalMeaning:
      "Constitutional interpretive approach under which a law restricting personal liberty (Art. 21) may also be tested against non-arbitrariness (Art. 14) and reasonable restrictions (Art. 19).",
    relatedConcepts: ["art14", "art19", "art21"],
  },
  {
    id: "basic-structure",
    term: "Basic Structure Doctrine",
    plainEnglish: "The constitutional theory that amendment power cannot destroy foundational features like democracy or judicial review.",
    legalMeaning:
      "Implied constitutional limitation doctrine asking whether Article 368 permits Parliament to amend all provisions without damaging core identity (democracy, secularism, federalism, judicial review).",
    relatedConcepts: ["basic_structure", "judicial_review"],
  },
  {
    id: "post-decisional-hearing",
    term: "Post-Decisional Hearing",
    plainEnglish: "Giving someone a fair hearing immediately after urgent action is taken.",
    legalMeaning:
      "Where prior notice would defeat urgent public interest (such as preventing flight), natural justice is satisfied by giving reasons and an immediate hearing afterward.",
    relatedConcepts: ["natural_justice", "procedural_fairness"],
  },
  {
    id: "public-nuisance",
    term: "Public Nuisance (Sec. 133 CrPC / Sec. 152 BNSS)",
    plainEnglish: "A hazard harming community health or safety that a Magistrate can order fixed.",
    legalMeaning:
      "Statutory preventive power empowering Executive Magistrates to issue conditional and final orders abating hazards like open sewage or blocked public ways.",
    relatedConcepts: ["public_duty", "art21"],
  },
  {
    id: "article-141",
    term: "Article 141 Binding Law",
    plainEnglish: "Supreme Court rulings apply like law across all of India.",
    legalMeaning:
      "Declares that law declared by the Supreme Court is binding on all courts within the territory of India.",
    relatedConcepts: ["legislative_vacuum", "judicial_review"],
  },
  {
    id: "cedaw",
    term: "CEDAW & International Norms",
    plainEnglish: "Global women's rights treaty used in constitutional equality interpretation.",
    legalMeaning:
      "Convention on the Elimination of All Forms of Discrimination Against Women; international framework raising questions about reading treaty obligations alongside Articles 14, 15, 19(1)(g), and 21.",
    relatedConcepts: ["gender_equality", "legislative_vacuum"],
  },
  {
    id: "writ-art-32",
    term: "Article 32 Writ Petition",
    plainEnglish: "Direct right to ask the Supreme Court to protect Fundamental Rights.",
    legalMeaning:
      "Guaranteed constitutional remedy (described by Dr. B.R. Ambedkar as the heart and soul of the Constitution) to enforce Part III rights directly.",
    relatedConcepts: ["judicial_review", "art21"],
  },
];

export interface DoctrineNode {
  id: string;
  title: string;
  year: number;
  lineage: "liberty" | "structure";
  caseSlug?: CaseSlug;
  isHistoricalAnchor?: boolean;
  summary: string;
  concepts: ConceptTag[];
  x: number;
  y: number;
}

export interface DoctrineEdge {
  from: string;
  to: string;
  label: string;
  kind: "overrules" | "expands" | "reinforces";
}

export const DOCTRINE_NODES: DoctrineNode[] = [
  {
    id: "gopalan",
    title: "A.K. Gopalan v. State of Madras",
    year: 1950,
    lineage: "liberty",
    isHistoricalAnchor: true,
    summary:
      "Summary: Treated Fundamental Rights as isolated silos; any enacted statutory procedure satisfied Article 21.",
    concepts: ["art21"],
    x: 90,
    y: 72,
  },
  {
    id: "maneka",
    title: "Maneka Gandhi v. Union of India",
    year: 1978,
    lineage: "liberty",
    caseSlug: "maneka",
    summary:
      "Summary: Overruled Gopalan's silos, linking Arts. 14, 19 & 21 into the Golden Triangle requiring fair, just, and reasonable procedure.",
    concepts: ["art14", "art19", "art21", "natural_justice", "procedural_fairness"],
    x: 310,
    y: 72,
  },
  {
    id: "ratlam",
    title: "Ratlam Municipality v. Vardhichand",
    year: 1980,
    lineage: "liberty",
    caseSlug: "ratlam",
    summary:
      "Summary: Extended human dignity and public health accountability—municipalities cannot plead lack of funds to evade mandatory civic duties.",
    concepts: ["art21", "public_duty"],
    x: 530,
    y: 72,
  },
  {
    id: "vishaka",
    title: "Vishaka v. State of Rajasthan",
    year: 1997,
    lineage: "liberty",
    caseSlug: "vishaka",
    summary:
      "Summary: Enforced workplace dignity and gender equality under Arts. 14, 15, 19(1)(g), 21 & 141 when Parliament had not yet legislated.",
    concepts: ["art14", "art19", "art21", "gender_equality", "legislative_vacuum"],
    x: 750,
    y: 72,
  },
  {
    id: "golaknath",
    title: "I.C. Golaknath v. State of Punjab",
    year: 1967,
    lineage: "structure",
    isHistoricalAnchor: true,
    summary:
      "Summary: Held Parliament could not amend Part III Fundamental Rights at all—sparking the 24th Amendment clash.",
    concepts: ["judicial_review"],
    x: 170,
    y: 218,
  },
  {
    id: "kesavananda",
    title: "Kesavananda Bharati v. State of Kerala",
    year: 1973,
    lineage: "structure",
    caseSlug: "kesavananda",
    summary:
      "Summary: Overruled Golaknath's total ban while creating the Basic Structure Doctrine: Parliament may amend, but never destroy the Constitution's core.",
    concepts: ["basic_structure", "judicial_review"],
    x: 470,
    y: 218,
  },
];

export const DOCTRINE_EDGES: DoctrineEdge[] = [
  { from: "gopalan", to: "maneka", label: "Overruled Silos", kind: "overrules" },
  { from: "maneka", to: "ratlam", label: "Dignity & Public Duty", kind: "expands" },
  { from: "ratlam", to: "vishaka", label: "Art. 21 + Art. 32 Enforcement", kind: "expands" },
  { from: "golaknath", to: "kesavananda", label: "Replaced with Basic Structure", kind: "overrules" },
  { from: "kesavananda", to: "maneka", label: "Constitutional Supremacy", kind: "reinforces" },
  { from: "kesavananda", to: "vishaka", label: "Judicial Review Anchor", kind: "reinforces" },
];

export interface DiagnosticQuestion {
  id: string;
  coveredCaseSlug: CaseSlug;
  prompt: string;
  options: string[];
  correctIndex: number;
  conceptTag: ConceptTag;
  rationale: string;
}

export const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  {
    id: "diag-1",
    coveredCaseSlug: "maneka",
    prompt:
      "If Parliament passes a statute authorizing detention without telling the citizen why or letting them respond, how does Article 21 apply today?",
    options: [
      "Article 21 is satisfied automatically because Parliament enacted a statute.",
      "The statute must still satisfy fairness, non-arbitrariness (Art. 14), and reasonableness (Art. 19).",
      "Only the President can examine whether a statutory procedure is fair.",
    ],
    correctIndex: 1,
    conceptTag: "art21",
    rationale:
      "Under Maneka Gandhi (1978), 'procedure established by law' in Article 21 must be fair, just, and reasonable—interlocking with Articles 14 and 19.",
  },
  {
    id: "diag-2",
    coveredCaseSlug: "kesavananda",
    prompt:
      "Suppose Parliament passes a constitutional amendment under Article 368 abolishing judicial review over all Fundamental Rights. What is the constitutional position?",
    options: [
      "Valid, because Article 368 contains no express textual limit.",
      "Invalid, because judicial review belongs to the Constitution's unamendable Basic Structure.",
      "Valid only if passed by state assemblies as well.",
    ],
    correctIndex: 1,
    conceptTag: "basic_structure",
    rationale:
      "Kesavananda Bharati (1973) established implied limits in Article 368: amendments cannot damage or destroy the Basic Structure, including judicial review.",
  },
  {
    id: "diag-3",
    coveredCaseSlug: "ratlam",
    prompt:
      "A municipal council leaves raw sewage flowing beside homes, arguing its budget has no surplus funds for drains. How should a court respond?",
    options: [
      "Stay all relief until the city passes a surplus budget.",
      "Compel a time-bound, practical sanitation plan because mandatory public health duties override financial excuses.",
      "Order residents to build drains privately.",
    ],
    correctIndex: 1,
    conceptTag: "public_duty",
    rationale:
      "In Ratlam Municipality (1980), the Court held that lack of funds cannot excuse statutory public health duties protecting human dignity.",
  },
  {
    id: "diag-4",
    coveredCaseSlug: "vishaka",
    prompt:
      "When a fundamental right is violated in an area where Parliament has not yet enacted a specific statute, can the Supreme Court frame enforceable interim rules?",
    options: [
      "No, courts must wait indefinitely for Parliament to legislate.",
      "Yes, under Articles 32 and 141—using compatible international conventions like CEDAW—until Parliament enacts a law.",
      "Only if the Attorney General drafts the bill first.",
    ],
    correctIndex: 1,
    conceptTag: "legislative_vacuum",
    rationale:
      "Vishaka (1997) laid down binding guidelines under Articles 32 and 141 aided by CEDAW until the POSH Act, 2013 was enacted.",
  },
  {
    id: "diag-5",
    coveredCaseSlug: "maneka",
    prompt:
      "An authority must act urgently to stop a suspect from fleeing abroad with forged papers, so prior notice would defeat the order. What does natural justice require?",
    options: [
      "No hearing is ever required because urgency existed.",
      "Urgent action is permitted, paired with recorded reasons and a prompt post-decisional hearing.",
      "The authority must seek prior Supreme Court approval for every order.",
    ],
    correctIndex: 1,
    conceptTag: "natural_justice",
    rationale:
      "Maneka Gandhi harmonized urgent public interest with audi alteram partem by requiring a fair post-decisional hearing.",
  },
  {
    id: "diag-6",
    coveredCaseSlug: "ratlam",
    prompt:
      "Under India's updated criminal procedure code (BNSS, effective 1 July 2024), which section carries forward Section 133 CrPC's magistrate power against public nuisance?",
    options: [
      "Section 152 BNSS",
      "Section 498A IPC",
      "Section 368 BNSS",
    ],
    correctIndex: 0,
    conceptTag: "public_duty",
    rationale:
      "Section 152 of the Bharatiya Nagarik Suraksha Sanhita, 2023 (BNSS) directly replaces Section 133 CrPC for conditional orders removing public nuisances.",
  },
];

export interface DoctrineAntecedent {
  name: string;
  year: number;
  relation: "overruled" | "distinguished" | "foundation";
  summary: string;
}

export interface DoctrineProgeny {
  name: string;
  year: number | string;
  impact: string;
  linkedCaseSlug?: CaseSlug;
}

export interface CaseDoctrineAnalysis {
  slug: CaseSlug;
  title: string;
  year: number;
  constitutionalAnchor: string;
  concepts: ConceptTag[];
  antecedents: DoctrineAntecedent[];
  turningPoint: {
    headlineSummary: string;
    doctrinalShift: string;
    mechanisms: string[];
  };
  progeny: DoctrineProgeny[];
  crossCaseLink: string;
  crossCaseDeps: CaseSlug[];
}

export const CASE_DOCTRINE_ANALYSES: Record<CaseSlug, CaseDoctrineAnalysis> = {
  maneka: {
    slug: "maneka",
    title: "Maneka Gandhi v. Union of India",
    year: 1978,
    constitutionalAnchor: "Articles 14, 19(1)(a), 21 & Passports Act s.10(3)(c)",
    concepts: ["art14", "art19", "art21", "natural_justice", "procedural_fairness"],
    antecedents: [
      {
        name: "A.K. Gopalan v. State of Madras",
        year: 1950,
        relation: "overruled",
        summary:
          "Summary: Treated Fundamental Rights as separate watertight compartments; any enacted statutory procedure satisfied Article 21.",
      },
      {
        name: "Satwant Singh Sawhney v. Asst. Passport Officer",
        year: 1967,
        relation: "foundation",
        summary:
          "Summary: Held that 'personal liberty' under Article 21 encompasses the right to travel abroad.",
      },
      {
        name: "R.C. Cooper v. Union of India (Bank Nationalisation)",
        year: 1970,
        relation: "foundation",
        summary:
          "Summary: Rejected Gopalan's silo test by checking the direct effect of state action across multiple Fundamental Rights.",
      },
    ],
    turningPoint: {
      headlineSummary:
        "Summary: Transformed Article 21 from formal statutory compliance into substantive procedural fairness across the Golden Triangle (Arts. 14, 19, 21).",
      doctrinalShift:
        "Any law or executive order depriving personal liberty must be fair, just, and reasonable—and satisfy Article 14 non-arbitrariness and Article 19 reasonableness.",
      mechanisms: [
        "Golden Triangle integration (Arts. 14 + 19 + 21)",
        "Reading audi alteram partem into Section 10(3)(c) via post-decisional hearing",
        "Saving the statute through constitutional interpretation rather than striking it down",
      ],
    },
    progeny: [
      {
        name: "Hussainara Khatoon v. State of Bihar",
        year: 1979,
        impact: "Summary: Derived the right to a speedy trial and free legal aid from Article 21 fair procedure.",
      },
      {
        name: "Municipal Council, Ratlam v. Vardhichand",
        year: 1980,
        linkedCaseSlug: "ratlam",
        impact: "Summary: Applied post-Maneka Article 21 human dignity to compel municipal sanitation.",
      },
      {
        name: "K.S. Puttaswamy v. Union of India",
        year: 2017,
        impact: "Summary: Built on Maneka's Golden Triangle to recognize privacy and proportionality under Articles 14, 19, and 21.",
      },
    ],
    crossCaseLink:
      "Connects directly forward to Ratlam (1980) and Vishaka (1997): once Maneka infused Article 21 with substantive dignity and fairness, later benches used Article 21 to enforce civic sanitation and workplace equality.",
    crossCaseDeps: ["maneka", "ratlam", "vishaka"],
  },
  kesavananda: {
    slug: "kesavananda",
    title: "Kesavananda Bharati v. State of Kerala",
    year: 1973,
    constitutionalAnchor: "Article 368, Article 31C, Preamble & 24th/25th/29th Amendments",
    concepts: ["basic_structure", "judicial_review"],
    antecedents: [
      {
        name: "Shankari Prasad v. Union of India",
        year: 1951,
        relation: "distinguished",
        summary:
          "Summary: Initially treated constitutional amendments under Article 368 as outside Article 13(2) review, giving Parliament broad amending power.",
      },
      {
        name: "I.C. Golaknath v. State of Punjab",
        year: 1967,
        relation: "overruled",
        summary:
          "Summary: Reversed Shankari Prasad to bar Parliament from amending Part III Fundamental Rights at all—triggering the 24th Amendment.",
      },
      {
        name: "24th & 25th Constitutional Amendments",
        year: 1971,
        relation: "distinguished",
        summary:
          "Summary: Asserted unlimited amending power under Article 368 and sought to exclude judicial review under Article 31C.",
      },
    ],
    turningPoint: {
      headlineSummary:
        "Summary: By a 7:6 majority, overruled Golaknath's total freeze while imposing an implied Basic Structure limit on Article 368.",
      doctrinalShift:
        "The power to 'amend' permits modifying the Constitution (including Fundamental Rights) to advance socio-economic reform, but never destroying its core identity.",
      mechanisms: [
        "Distinguished constitutional modification from constitutional destruction",
        "Protected democracy, secularism, federalism, separation of powers & judicial review",
        "Upheld the 24th Amendment while striking down the 25th Amendment's judicial-review exclusion clause",
      ],
    },
    progeny: [
      {
        name: "Indira Nehru Gandhi v. Raj Narain",
        year: 1975,
        impact: "Summary: Applied Basic Structure to strike down a constitutional amendment shielding election disputes from courts.",
      },
      {
        name: "Minerva Mills v. Union of India",
        year: 1980,
        impact: "Summary: Reaffirmed limited amending power and the harmony between Fundamental Rights and Directive Principles as Basic Structure.",
      },
      {
        name: "I.R. Coelho v. State of Tamil Nadu",
        year: 2007,
        impact: "Summary: Held post-1973 Ninth Schedule laws remain testable against the Basic Structure and Golden Triangle.",
      },
    ],
    crossCaseLink:
      "Anchors Maneka (1978) and Vishaka (1997): by preserving judicial review and constitutional supremacy as unamendable Basic Structure, Kesavananda secured the Court's institutional authority to protect Fundamental Rights.",
    crossCaseDeps: ["kesavananda", "maneka", "vishaka"],
  },
  ratlam: {
    slug: "ratlam",
    title: "Municipal Council, Ratlam v. Vardhichand",
    year: 1980,
    constitutionalAnchor: "Sec. 133 CrPC (now Sec. 152 BNSS, 2023), Art. 21 & Art. 47",
    concepts: ["public_duty", "art21"],
    antecedents: [
      {
        name: "Maneka Gandhi v. Union of India",
        year: 1978,
        relation: "foundation",
        summary:
          "Summary: Expanded Article 21 beyond bare physical survival toward substantive human dignity and non-arbitrary state action.",
      },
      {
        name: "M.P. Municipalities Act & Sec. 133 CrPC",
        year: 1973,
        relation: "foundation",
        summary:
          "Summary: Paired obligatory municipal drainage duties with the Executive Magistrate's preventive jurisdiction over public nuisance.",
      },
      {
        name: "Traditional Fiscal-Inability Defense",
        year: 1979,
        relation: "overruled",
        summary:
          "Summary: Local bodies routinely argued lack of funds to postpone statutory sanitation and public health obligations.",
      },
    ],
    turningPoint: {
      headlineSummary:
        "Summary: Held that human decency and dignity are non-negotiable—municipalities cannot plead poverty to evade mandatory public health duties.",
      doctrinalShift:
        "Converted criminal public-nuisance procedure into an affirmative, time-bound social-justice remedy binding local governments and polluting industries.",
      mechanisms: [
        "Rejected budgetary shortage as an excuse for statutory non-feasance",
        "Empowered Magistrates to supervise practical, low-cost phased sanitation plans",
        "Linked local civic sanitation directly to Article 21 human dignity",
      ],
    },
    progeny: [
      {
        name: "M.C. Mehta v. Union of India (Ganga / Oleum Gas)",
        year: 1987,
        impact: "Summary: Built on Ratlam's environmental PIL model to compel pollution abatement by municipalities and industry.",
      },
      {
        name: "Subhash Kumar v. State of Bihar",
        year: 1991,
        impact: "Summary: Expressly recognized the right to pollution-free water and air within Article 21.",
      },
      {
        name: "Bharatiya Nagarik Suraksha Sanhita (BNSS) Sec. 152",
        year: "2024",
        impact: "Summary: Replaced Section 133 CrPC from 1 July 2024 while preserving Magistrate powers to abate public nuisances.",
      },
    ],
    crossCaseLink:
      "Bridges Maneka (1978) and Vishaka (1997): Ratlam translated Article 21 dignity from individual liberty against the Union into affirmative civic accountability via accessible Magistrate & PIL remedies.",
    crossCaseDeps: ["maneka", "ratlam", "vishaka"],
  },
  vishaka: {
    slug: "vishaka",
    title: "Vishaka v. State of Rajasthan",
    year: 1997,
    constitutionalAnchor: "Articles 14, 15, 19(1)(g), 21, 32, 141 & CEDAW",
    concepts: ["art14", "art19", "art21", "gender_equality", "legislative_vacuum"],
    antecedents: [
      {
        name: "Maneka Gandhi & Francis Coralie Mullin",
        year: 1981,
        relation: "foundation",
        summary:
          "Summary: Established that Article 21 guarantees life with human dignity and interconnects with Articles 14 and 19.",
      },
      {
        name: "India's Ratification of CEDAW",
        year: 1993,
        relation: "foundation",
        summary:
          "Summary: International treaty commitments obligating elimination of workplace discrimination and violence against women.",
      },
      {
        name: "Pre-1997 Statutory Vacuum",
        year: 1997,
        relation: "distinguished",
        summary:
          "Summary: India had no dedicated legislation defining or preventing workplace sexual harassment, leaving women without institutional redressal.",
      },
    ],
    turningPoint: {
      headlineSummary:
        "Summary: Declared workplace sexual harassment a violation of Arts. 14, 15, 19(1)(g) & 21 and issued binding guidelines under Art. 141 until Parliament legislated.",
      doctrinalShift:
        "Harmonized ratified international conventions (CEDAW) with Part III Fundamental Rights to enforce binding preventive duties across public and private employers.",
      mechanisms: [
        "Binding interim law under Articles 32 and 141 in a legislative vacuum",
        "Mandatory Complaints Committees with women leadership and third-party NGO members",
        "Employer accountability across both public and private workplaces",
      ],
    },
    progeny: [
      {
        name: "Apparel Export Promotion Council v. A.K. Chopra",
        year: 1999,
        impact: "Summary: Applied Vishaka strictly, holding that attempted sexual harassment violates gender equality even without physical contact.",
      },
      {
        name: "Medha Kotwal Lele v. Union of India",
        year: 2012,
        impact: "Summary: Issued nationwide enforcement directions ensuring Vishaka Complaints Committees operated effectively.",
      },
      {
        name: "POSH Act, 2013 (Parliamentary Codification)",
        year: 2013,
        impact: "Summary: Codified the Vishaka Guidelines into the Sexual Harassment of Women at Workplace Act, 2013.",
      },
    ],
    crossCaseLink:
      "Synthesizes Kesavananda (1973) and Maneka (1978): using Article 32/141 judicial review (Kesavananda) and interlocking Arts. 14, 19 & 21 dignity (Maneka), Vishaka forged enforceable equality rules until Parliament enacted the POSH Act.",
    crossCaseDeps: ["kesavananda", "maneka", "vishaka"],
  },
};


