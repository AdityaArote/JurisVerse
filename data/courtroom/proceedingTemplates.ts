import type { ProceedingTemplateId, RoleType } from "@/app/types/case";
import type { ShotId } from "./shots";

export type { ProceedingTemplateId };

export type ProceedingSectionId = "A" | "B" | "C" | "D" | "E" | "F" | "G";

export type ProceedingPhaseId =
  | "A1_PETITION_FILED"
  | "A2_REGISTRY_SCRUTINY"
  | "A3_LISTING_NOTICE"
  | "A4_PLEADINGS_EXCHANGE"
  | "A5_BENCH_CONSTITUTION"
  | "B1_SYNOPSIS_DATES"
  | "B2_WRITTEN_SUBMISSIONS"
  | "B3_AUTHORITIES_COMPILATION"
  | "C1_COURT_ASSEMBLES"
  | "C2_MATTER_CALLED_APPEARANCES"
  | "D1_PETITIONER_OPENS"
  | "D2_BENCH_INTERRUPTIONS"
  | "D3_RESPONDENT_REPLIES"
  | "D4_PETITIONER_REJOINDER"
  | "D5_INTERVENERS_AMICUS"
  | "E1_JUDGMENT_RESERVED"
  | "F1_OPEN_COURT_PRONOUNCEMENT"
  | "G1_POST_JUDGMENT_FOLLOWUP";

export type ProceedingActor =
  | "AOR"
  | "REGISTRY"
  | "COURT_MASTER"
  | "PETITIONER_COUNSEL"
  | "RESPONDENT_COUNSEL"
  | "INTERVENER_AMICUS"
  | "CHIEF_JUSTICE"
  | "COMPANION_JUSTICE"
  | "BENCH";

export type PhaseScoringCriterion =
  | "irac"
  | "authority"
  | "decorum"
  | "calibration"
  | "opinion_draft";

export interface ProceedingRoleActionSpec {
  primaryActionLabel: string;
  secondaryActionLabel?: string;
  allowedActions: string[];
  rolePrompt: string;
}

export interface ProceedingPhaseSpec {
  id: ProceedingPhaseId;
  section: ProceedingSectionId;
  sectionTitle: string;
  title: string;
  cameraShot: ShotId;
  actors: ProceedingActor[];
  whoSpeaks: string;
  allowedActionsByRole: Record<RoleType, ProceedingRoleActionSpec>;
  benchQuestionHooks: string[];
  clerkCoachText: string;
  ruleReference: string;
  timingSec: number | null;
  scoringCriteria: PhaseScoringCriterion[];
  optionalIntervenerStep?: boolean;
  reusesStage1Source?: "facts" | "pre_judgment_exhibits";
}

export interface ProceedingTemplate {
  id: ProceedingTemplateId;
  title: string;
  forumLabel: string;
  constitutionalBasis: string;
  rulesCitation: string;
  defaultBenchNotice: string;
  phases: ProceedingPhaseSpec[];
}

const SECTION_TITLES: Record<ProceedingSectionId, string> = {
  A: "A. Pre-Hearing",
  B: "B. Filings",
  C: "C. Court Assembles",
  D: "D. Oral Hearing",
  E: "E. Judgment Reserved",
  F: "F. Pronouncement in Open Court",
  G: "G. Post-Judgment",
};

function makeArt32CorePhases(opts: {
  benchSizeNote: string;
  forumFilingLabel: string;
  pleadingPartyLabel: string;
  filingRuleRef: string;
  benchRuleRef: string;
}): ProceedingPhaseSpec[] {
  return [
    {
      id: "A1_PETITION_FILED",
      section: "A",
      sectionTitle: SECTION_TITLES.A,
      title: opts.forumFilingLabel,
      cameraShot: "constitution_insert",
      actors: ["AOR", "PETITIONER_COUNSEL"],
      whoSpeaks: "Advocate-on-Record (Filing Counter Record)",
      allowedActionsByRole: {
        petitioner: {
          primaryActionLabel: "Verify AoR Filing & Advance",
          allowedActions: ["INSPECT_DOCKET", "ADVANCE_PHASE"],
          rolePrompt:
            "As Petitioner's side, confirm the petition is filed through a registered Advocate-on-Record (AoR) invoking Supreme Court jurisdiction.",
        },
        state: {
          primaryActionLabel: "Note Petition Lodged & Advance",
          allowedActions: ["INSPECT_DOCKET", "ADVANCE_PHASE"],
          rolePrompt:
            "Note the originating filing served on the State/Respondent law officers before notice.",
        },
        judge: {
          primaryActionLabel: "Observe Originating Docket",
          allowedActions: ["OBSERVE_PREHEARING", "ADVANCE_PHASE"],
          rolePrompt:
            "Bench observation only: review what petition/jurisdiction Counsel lodged at the Registry before the Court acts.",
        },
      },
      benchQuestionHooks: ["Does the petition disclose a triable constitutional or statutory question?"],
      clerkCoachText:
        "Clerk Note: Before a regular Bench hears a case in open court, pleadings in the Supreme Court must be presented through an Advocate-on-Record (AoR).",
      ruleReference: opts.filingRuleRef,
      timingSec: null,
      scoringCriteria: [],
    },
    {
      id: "A2_REGISTRY_SCRUTINY",
      section: "A",
      sectionTitle: SECTION_TITLES.A,
      title: "Registry Scrutiny & Defect Curing",
      cameraShot: "constitution_insert",
      actors: ["REGISTRY", "AOR"],
      whoSpeaks: "Supreme Court Registry",
      allowedActionsByRole: {
        petitioner: {
          primaryActionLabel: "Cure Defects & Clear Scrutiny",
          allowedActions: ["CHECK_REGISTRY", "ADVANCE_PHASE"],
          rolePrompt:
            "Ensure court fees, vakalatnama, index pagination, and certified copies satisfy Registry scrutiny before numbering.",
        },
        state: {
          primaryActionLabel: "Review Registered Docket",
          allowedActions: ["CHECK_REGISTRY", "ADVANCE_PHASE"],
          rolePrompt: "Verify numbered cause title and annexures compiled by Petitioner's AoR.",
        },
        judge: {
          primaryActionLabel: "Observe Registry Scrutiny",
          allowedActions: ["OBSERVE_PREHEARING", "ADVANCE_PHASE"],
          rolePrompt: "Bench observation: confirm formal Registry defect clearance prior to Cause List placement.",
        },
      },
      benchQuestionHooks: [],
      clerkCoachText:
        "Clerk Note: The Registry checks formal defects (vakalatnama, pagination, annexures). Uncured defects delay listing.",
      ruleReference: "Supreme Court Rules, 2013 (TODO-verify exact Order/Rule vs. 1966 Rules)",
      timingSec: null,
      scoringCriteria: [],
    },
    {
      id: "A3_LISTING_NOTICE",
      section: "A",
      sectionTitle: SECTION_TITLES.A,
      title: "Preliminary Listing & Rule Nisi / Notice",
      cameraShot: "bench_wide",
      actors: ["CHIEF_JUSTICE", "COURT_MASTER", "PETITIONER_COUNSEL"],
      whoSpeaks: "Preliminary Bench & Court Master",
      allowedActionsByRole: {
        petitioner: {
          primaryActionLabel: "Pray for Notice & Advance",
          allowedActions: ["NOTE_NOTICE", "ADVANCE_PHASE"],
          rolePrompt: "Present urgency and prima facie grounds for issuing notice to the Respondent.",
        },
        state: {
          primaryActionLabel: "Accept / Waive Notice",
          allowedActions: ["NOTE_NOTICE", "ADVANCE_PHASE"],
          rolePrompt: "Accept notice on behalf of the Respondent/Union and seek time for counter-affidavit.",
        },
        judge: {
          primaryActionLabel: "Observe Listing & Notice Record",
          allowedActions: ["OBSERVE_PREHEARING", "ADVANCE_PHASE"],
          rolePrompt: "Observe preliminary listing and service of notice recorded on the docket.",
        },
      },
      benchQuestionHooks: ["Why should notice issue rather than dismissing the petition in limine?"],
      clerkCoachText:
        "Clerk Note: Once numbered, the matter is listed on the Board. On satisfaction of a prima facie issue, the Court issues notice to the opposite side.",
      ruleReference: "Supreme Court Rules, 2013 (TODO-verify Order on Preliminary Hearing & Notice)",
      timingSec: null,
      scoringCriteria: [],
    },
    {
      id: "A4_PLEADINGS_EXCHANGE",
      section: "A",
      sectionTitle: SECTION_TITLES.A,
      title: "Counter-Affidavit & Rejoinder Exchange",
      cameraShot: "gallery_reverse",
      actors: ["RESPONDENT_COUNSEL", "PETITIONER_COUNSEL", "AOR"],
      whoSpeaks: opts.pleadingPartyLabel,
      allowedActionsByRole: {
        petitioner: {
          primaryActionLabel: "Inspect Counter & File Rejoinder",
          allowedActions: ["INSPECT_PLEADINGS", "ADVANCE_PHASE"],
          rolePrompt:
            "Review Respondent's counter-affidavit defenses and note points requiring a sworn rejoinder.",
        },
        state: {
          primaryActionLabel: "Place Counter-Affidavit on Record",
          allowedActions: ["INSPECT_PLEADINGS", "ADVANCE_PHASE"],
          rolePrompt:
            "Place statutory justification and factual defenses on affidavit for the Bench's paperbook.",
        },
        judge: {
          primaryActionLabel: "Observe Pleadings Record",
          allowedActions: ["OBSERVE_PREHEARING", "ADVANCE_PHASE"],
          rolePrompt:
            "Observe counter-affidavit and rejoinder points lodged before oral submissions open.",
        },
      },
      benchQuestionHooks: ["Which factual premises remain undisputed across counter-affidavit and rejoinder?"],
      clerkCoachText:
        "Clerk Note: Notice triggers written pleadings—the Respondent files a Counter-Affidavit, and the Petitioner may answer new facts in a Rejoinder.",
      ruleReference: "Supreme Court Rules, 2013 (TODO-verify Affidavit & Rejoinder timelines)",
      timingSec: null,
      scoringCriteria: [],
    },
    {
      id: "A5_BENCH_CONSTITUTION",
      section: "A",
      sectionTitle: SECTION_TITLES.A,
      title: "Bench Constitution",
      cameraShot: "bench_wide",
      actors: ["CHIEF_JUSTICE", "BENCH", "COURT_MASTER"],
      whoSpeaks: "Master of the Roster / Chief Justice of India",
      allowedActionsByRole: {
        petitioner: {
          primaryActionLabel: "Note Bench Constitution",
          allowedActions: ["NOTE_BENCH", "ADVANCE_PHASE"],
          rolePrompt: "Verify reference order and quorum assigned to hear your constitutional question.",
        },
        state: {
          primaryActionLabel: "Note Bench Constitution",
          allowedActions: ["NOTE_BENCH", "ADVANCE_PHASE"],
          rolePrompt: "Prepare submissions suited to the Bench strength fixed on the Cause List.",
        },
        judge: {
          primaryActionLabel: "Convene Seated Bench",
          allowedActions: ["NOTE_BENCH", "ADVANCE_PHASE"],
          rolePrompt: opts.benchSizeNote,
        },
      },
      benchQuestionHooks: ["Does the case involve a substantial question of law as to constitutional interpretation?"],
      clerkCoachText: opts.benchSizeNote,
      ruleReference: opts.benchRuleRef,
      timingSec: null,
      scoringCriteria: [],
    },
    {
      id: "B1_SYNOPSIS_DATES",
      section: "B",
      sectionTitle: SECTION_TITLES.B,
      title: "Synopsis & List of Dates",
      cameraShot: "constitution_insert",
      actors: ["AOR", "PETITIONER_COUNSEL", "RESPONDENT_COUNSEL"],
      whoSpeaks: "AOR / Drafting Counsel",
      reusesStage1Source: "facts",
      allowedActionsByRole: {
        petitioner: {
          primaryActionLabel: "Confirm Synopsis from Stage 1 Facts",
          allowedActions: ["REVIEW_SYNOPSIS", "ADVANCE_PHASE"],
          rolePrompt: "Confirm chronological facts (drawn from Stage 1 Facts) and pre-judgment milestones before oral arguments begin.",
        },
        state: {
          primaryActionLabel: "Cross-Check Respondent Dates",
          allowedActions: ["REVIEW_SYNOPSIS", "ADVANCE_PHASE"],
          rolePrompt: "Inspect the chronological events and impugned order dates from Stage 1 Facts.",
        },
        judge: {
          primaryActionLabel: "Read Both Sides' Synopsis & Chronology",
          allowedActions: ["READ_SYNOPSIS", "ADVANCE_PHASE"],
          rolePrompt: "Read the parties' Synopsis and List of Dates (no Judge filing) ahead of reading written submissions.",
        },
      },
      benchQuestionHooks: [],
      clerkCoachText:
        "Clerk Note: Every Supreme Court brief opens with a concise Synopsis and chronological List of Dates so the Bench grasps facts before oral opening.",
      ruleReference: "Supreme Court Rules, 2013 (TODO-verify Order on Paperbooks/Synopsis)",
      timingSec: null,
      scoringCriteria: [],
    },
    {
      id: "B2_WRITTEN_SUBMISSIONS",
      section: "B",
      sectionTitle: SECTION_TITLES.B,
      title: "Written Submissions (IRAC Brief)",
      cameraShot: "podium_pov",
      actors: ["PETITIONER_COUNSEL", "RESPONDENT_COUNSEL", "BENCH"],
      whoSpeaks: "Filed by Counsel for Bench Perusal",
      allowedActionsByRole: {
        petitioner: {
          primaryActionLabel: "File Written IRAC Submissions",
          allowedActions: ["FILE_WRITTEN_IRAC", "ADVANCE_PHASE"],
          rolePrompt:
            "File your written IRAC brief (Issue, Rule, Application, Counter) ahead of oral argument. Evaluated via rubric & offline fallback.",
        },
        state: {
          primaryActionLabel: "File Written IRAC Reply",
          allowedActions: ["FILE_WRITTEN_IRAC", "ADVANCE_PHASE"],
          rolePrompt:
            "File Respondent's structured IRAC written submissions defending statutory power or proposing constitutional balance.",
        },
        judge: {
          primaryActionLabel: "Read Submissions & Frame Bench Issues",
          allowedActions: ["READ_SUBMISSIONS", "FRAME_ISSUES", "ADVANCE_PHASE"],
          rolePrompt:
            "Read both sides' written submissions (Judges do not file pleadings or written IRAC) and frame the core constitutional/legal issues for oral hearing.",
        },
      },
      benchQuestionHooks: ["Which precise constitutional proposition from your written brief governs this dispute?"],
      clerkCoachText:
        "Clerk Note: Constitution Bench practice relies on advance Written Submissions framing Issue, Rule, Application, and Counter-arguments.",
      ruleReference: "SC Constitution Bench Practice Directions (TODO-verify exact circular/rule)",
      timingSec: null,
      scoringCriteria: ["irac"],
    },
    {
      id: "B3_AUTHORITIES_COMPILATION",
      section: "B",
      sectionTitle: SECTION_TITLES.B,
      title: "Compilation of Authorities (Pre-Judgment Sources)",
      cameraShot: "constitution_insert",
      actors: ["AOR", "PETITIONER_COUNSEL", "RESPONDENT_COUNSEL"],
      whoSpeaks: "Common Compilation on Record",
      reusesStage1Source: "pre_judgment_exhibits",
      allowedActionsByRole: {
        petitioner: {
          primaryActionLabel: "Tab Pre-Judgment Authorities",
          allowedActions: ["TAB_AUTHORITIES", "ADVANCE_PHASE"],
          rolePrompt:
            "Pin Stage 1 Exhibits that pre-date the judgment for rapid citation during oral hearing (post-judgment enactments are excluded).",
        },
        state: {
          primaryActionLabel: "Tab Pre-Judgment Defense Authorities",
          allowedActions: ["TAB_AUTHORITIES", "ADVANCE_PHASE"],
          rolePrompt:
            "Pin pre-judgment statutes and precedents from Stage 1 Exhibits to deploy in oral reply.",
        },
        judge: {
          primaryActionLabel: "Peruse Authorities & Finalize Bench Issues",
          allowedActions: ["READ_COMPILATION", "FRAME_ISSUES", "ADVANCE_PHASE"],
          rolePrompt:
            "Inspect the indexed pre-judgment statutes and precedents compiled by Counsel (no filing required).",
        },
      },
      benchQuestionHooks: [],
      clerkCoachText:
        "Clerk Note: Counsel compile cited statutes and reported cases into a numbered Compilation of Authorities so any Justice can open a page immediately.",
      ruleReference: "Supreme Court Practice Directions (TODO-verify Citation & Compilation rule)",
      timingSec: null,
      scoringCriteria: ["authority"],
    },
    {
      id: "C1_COURT_ASSEMBLES",
      section: "C",
      sectionTitle: SECTION_TITLES.C,
      title: "Court Assembles — All Rise",
      cameraShot: "establishing_wide",
      actors: ["COURT_MASTER", "CHIEF_JUSTICE", "BENCH"],
      whoSpeaks: "Court Master",
      allowedActionsByRole: {
        petitioner: {
          primaryActionLabel: "Rise & Bow to Bench",
          allowedActions: ["ALL_RISE", "ADVANCE_PHASE"],
          rolePrompt: "Stand in respectful silence as the Judges enter and take their seats on the dais.",
        },
        state: {
          primaryActionLabel: "Rise & Bow to Bench",
          allowedActions: ["ALL_RISE", "ADVANCE_PHASE"],
          rolePrompt: "Stand as the Hon'ble Bench assembles on the dais.",
        },
        judge: {
          primaryActionLabel: "Take Seat on the Dais",
          allowedActions: ["ALL_RISE", "ADVANCE_PHASE"],
          rolePrompt: "Assume the Bench with companion Justices and signal the Court Master to call the Cause List.",
        },
      },
      benchQuestionHooks: [],
      clerkCoachText:
        "Clerk Note: As Justices enter from the Judges' corridor, the Court Master announces the Bench and everyone in the courtroom rises.",
      ruleReference: "Supreme Court Courtroom Protocol",
      timingSec: 6,
      scoringCriteria: ["decorum"],
    },
    {
      id: "C2_MATTER_CALLED_APPEARANCES",
      section: "C",
      sectionTitle: SECTION_TITLES.C,
      title: "Matter Called & Appearances Noted",
      cameraShot: "bench_wide",
      actors: ["COURT_MASTER", "PETITIONER_COUNSEL", "RESPONDENT_COUNSEL"],
      whoSpeaks: "Court Master & Appearing Senior Counsel",
      allowedActionsByRole: {
        petitioner: {
          primaryActionLabel: "Enter Appearance (\"May it please Your Lordships\")",
          allowedActions: ["RECORD_APPEARANCE", "ADVANCE_PHASE"],
          rolePrompt: "Announce appearance for Petitioner cleanly with proper judicial address.",
        },
        state: {
          primaryActionLabel: "Enter Appearance for Respondent",
          allowedActions: ["RECORD_APPEARANCE", "ADVANCE_PHASE"],
          rolePrompt: "Record appearance for Respondent/State and note assisting AoRs on the Court record.",
        },
        judge: {
          primaryActionLabel: "Verify Appearances & Call Petitioner",
          allowedActions: ["RECORD_APPEARANCE", "ADVANCE_PHASE"],
          rolePrompt: "Note all counsel appearances (including any interveners) and invite Petitioner to open.",
        },
      },
      benchQuestionHooks: [],
      clerkCoachText:
        "Clerk Note: The Court Master reads the item number and cause title; AoRs ensure accurate attendance slips are recorded for the daily order.",
      ruleReference: "Supreme Court Rules, 2013 (TODO-verify Attendance Slip Order)",
      timingSec: 20,
      scoringCriteria: ["decorum"],
    },
    {
      id: "D1_PETITIONER_OPENS",
      section: "D",
      sectionTitle: SECTION_TITLES.D,
      title: "Petitioner Opens Arguments",
      cameraShot: "podium_pov",
      actors: ["PETITIONER_COUNSEL", "BENCH"],
      whoSpeaks: "Petitioner's Senior Counsel",
      allowedActionsByRole: {
        petitioner: {
          primaryActionLabel: "Open Case at Lectern",
          allowedActions: ["SUBMIT_ORAL_POINT", "YIELD_OR_CONTINUE", "ADVANCE_PHASE"],
          rolePrompt:
            "Open concisely within time limits, addressing the Bench formally ('My Lords' / 'Your Lordships') and anchoring in specific Articles/sections.",
        },
        state: {
          primaryActionLabel: "Take Notes for Reply",
          allowedActions: ["NOTE_OPPONENT_POINT", "ADVANCE_PHASE"],
          rolePrompt:
            "Listen carefully to Petitioner's opening propositions to pinpoint vulnerabilities for your reply.",
        },
        judge: {
          primaryActionLabel: "Hear Opening & Select First Probe",
          allowedActions: ["POSE_BENCH_QUESTION", "ADVANCE_PHASE"],
          rolePrompt:
            "Follow Petitioner's opening proposition and test its doctrinal foundation.",
        },
      },
      benchQuestionHooks: ["State plainly which constitutional test you ask this Bench to adopt."],
      clerkCoachText:
        "Clerk Note: Petitioner always opens first on the merits, outlining the legal questions and essential facts from the Synopsis within side clock.",
      ruleReference: "SC Oral Hearing Convention & Time-Limit Practice Directions (TODO-verify)",
      timingSec: 150,
      scoringCriteria: ["decorum", "authority"],
    },
    {
      id: "D2_BENCH_INTERRUPTIONS",
      section: "D",
      sectionTitle: SECTION_TITLES.D,
      title: "Bench Interruptions & Authority Tests",
      cameraShot: "judge_closeup_4",
      actors: ["CHIEF_JUSTICE", "COMPANION_JUSTICE", "PETITIONER_COUNSEL"],
      whoSpeaks: "Hon'ble Justices Interjecting",
      allowedActionsByRole: {
        petitioner: {
          primaryActionLabel: "Yield & Answer Bench Question",
          allowedActions: ["PICK_AUTHORITY_CARD", "RESPOND_INTERRUPTION", "NEXT_BENCH_QUESTION", "ADVANCE_PHASE"],
          rolePrompt:
            "Stop immediately when a Justice speaks, address 'My Lords', cite the sharpest Authority Card, and answer the exact question put.",
        },
        state: {
          primaryActionLabel: "Observe Bench Scepticism & Prepare",
          allowedActions: ["PICK_AUTHORITY_CARD", "RESPOND_INTERRUPTION", "NEXT_BENCH_QUESTION", "ADVANCE_PHASE"],
          rolePrompt:
            "Watch which premises trouble the Bench—note counter-authorities from your compilation to deploy when it is your turn.",
        },
        judge: {
          primaryActionLabel: "Put Interjection & Evaluate Counsel Citation",
          allowedActions: ["POSE_BENCH_QUESTION", "PICK_AUTHORITY_CARD", "NEXT_BENCH_QUESTION", "ADVANCE_PHASE"],
          rolePrompt:
            "Interrupt Counsel directly with probing constitutional questions and evaluate whether their cited authority sustains the burden.",
        },
      },
      benchQuestionHooks: [
        "What is your precise constitutional or statutory authority for that proposition?",
        "How do you answer the practical consequence the Respondent relies upon?",
      ],
      clerkCoachText:
        "Clerk Note: Indian Supreme Court hearings are highly conversational. Never talk over a questioning Judge—pause, cite directly, and answer the specific query.",
      ruleReference: "Supreme Court Advocacy Decorum",
      timingSec: 120,
      scoringCriteria: ["decorum", "authority"],
    },
    {
      id: "D3_RESPONDENT_REPLIES",
      section: "D",
      sectionTitle: SECTION_TITLES.D,
      title: "Respondent's Oral Reply",
      cameraShot: "opposing_counsel",
      actors: ["RESPONDENT_COUNSEL", "BENCH"],
      whoSpeaks: "Respondent / Union / State Counsel",
      allowedActionsByRole: {
        petitioner: {
          primaryActionLabel: "Note Reply Points for Rejoinder",
          allowedActions: ["NOTE_OPPONENT_POINT", "ADVANCE_PHASE"],
          rolePrompt:
            "Track every new authority or concession made by Respondent so your Rejoinder remains strictly focused—not repetitive.",
        },
        state: {
          primaryActionLabel: "Deliver Oral Reply & Answer Bench",
          allowedActions: ["SUBMIT_ORAL_POINT", "PICK_AUTHORITY_CARD", "RESPOND_INTERRUPTION", "ADVANCE_PHASE"],
          rolePrompt:
            "Present Respondent's reply within time limits, address Bench questions directly, and defend or harmonize the impugned action.",
        },
        judge: {
          primaryActionLabel: "Test Respondent's Defense",
          allowedActions: ["POSE_BENCH_QUESTION", "EVALUATE_COUNSEL", "ADVANCE_PHASE"],
          rolePrompt:
            "Press Respondent counsel on constitutional accountability and statutory safeguards.",
        },
      },
      benchQuestionHooks: ["Can statutory expediency prevail over a clear constitutional safeguard?"],
      clerkCoachText:
        "Clerk Note: Respondent answers Petitioner's case point-by-point while facing searching questions from the Bench under equal time discipline.",
      ruleReference: "SC Oral Hearing Sequence",
      timingSec: 120,
      scoringCriteria: ["decorum", "authority"],
    },
    {
      id: "D4_PETITIONER_REJOINDER",
      section: "D",
      sectionTitle: SECTION_TITLES.D,
      title: "Petitioner's Rejoinder",
      cameraShot: "podium_pov",
      actors: ["PETITIONER_COUNSEL", "BENCH"],
      whoSpeaks: "Petitioner's Counsel (Short Reply)",
      allowedActionsByRole: {
        petitioner: {
          primaryActionLabel: "Deliver Focused Rejoinder",
          allowedActions: ["SUBMIT_REJOINDER", "ADVANCE_PHASE"],
          rolePrompt:
            "Address only points newly raised in Respondent's reply—do not repeat opening submissions.",
        },
        state: {
          primaryActionLabel: "Assist Bench on Misstatements Only",
          allowedActions: ["NOTE_OPPONENT_POINT", "ADVANCE_PHASE"],
          rolePrompt:
            "Maintain silent decorum during Petitioner's brief rejoinder unless the Bench seeks clarification.",
        },
        judge: {
          primaryActionLabel: "Confine Rejoinder & Close Merits",
          allowedActions: ["CONCLUDE_HEARING", "ADVANCE_PHASE"],
          rolePrompt:
            "Ensure Petitioner confines rejoinder to Respondent's new points and prepare to close oral submissions.",
        },
      },
      benchQuestionHooks: ["Confine yourself strictly to what Respondent argued that you could not anticipate."],
      clerkCoachText:
        "Clerk Note: Rejoinder is strictly limited to answering new arguments or authorities raised by the Respondent—never a second opening speech.",
      ruleReference: "SC Hearing Rejoinder Rule",
      timingSec: 60,
      scoringCriteria: ["decorum"],
    },
    {
      id: "D5_INTERVENERS_AMICUS",
      section: "D",
      sectionTitle: SECTION_TITLES.D,
      title: "Interveners / Amicus Curiae",
      cameraShot: "gallery_reverse",
      actors: ["INTERVENER_AMICUS", "BENCH"],
      whoSpeaks: "Intervening Parties / Amicus Curiae (where permitted)",
      allowedActionsByRole: {
        petitioner: {
          primaryActionLabel: "Note Supporting / Divergent Submissions",
          allowedActions: ["NOTE_INTERVENER", "ADVANCE_PHASE"],
          rolePrompt: "Note how assisting amici or interveners affect the doctrinal scope.",
        },
        state: {
          primaryActionLabel: "Note Intervener Scope",
          allowedActions: ["NOTE_INTERVENER", "ADVANCE_PHASE"],
          rolePrompt: "Verify whether interveners raise distinct systemic concerns.",
        },
        judge: {
          primaryActionLabel: "Hear Amicus / Close Interventions",
          allowedActions: ["NOTE_INTERVENER", "ADVANCE_PHASE"],
          rolePrompt: "Keep interveners within brief allocated minutes without duplicating principal counsel.",
        },
      },
      benchQuestionHooks: ["Do the interveners raise any distinct point not already covered by Petitioner or Respondent?"],
      clerkCoachText:
        "Clerk Note: On public-importance petitions, the Court may hear an appointed Amicus Curiae or permitted Interveners briefly before reserving judgment.",
      ruleReference: "Supreme Court Rules, 2013 (TODO-verify Order on Intervention / Amicus)",
      timingSec: 30,
      scoringCriteria: [],
      optionalIntervenerStep: true,
    },
    {
      id: "E1_JUDGMENT_RESERVED",
      section: "E",
      sectionTitle: SECTION_TITLES.E,
      title: "Judgment Reserved (Bench Conference & Draft Opinion)",
      cameraShot: "gallery_reverse",
      actors: ["CHIEF_JUSTICE", "COMPANION_JUSTICE", "BENCH"],
      whoSpeaks: "Hon'ble Bench (Reserved — Open Court Closed)",
      allowedActionsByRole: {
        petitioner: {
          primaryActionLabel: "Conclude Submissions — Await Pronouncement",
          allowedActions: ["CONCLUDE_CASE", "ADVANCE_PHASE"],
          rolePrompt:
            "Oral arguments have concluded and judgment is reserved ('CAV'). Wait for open-court pronouncement.",
        },
        state: {
          primaryActionLabel: "Conclude Submissions — Await Pronouncement",
          allowedActions: ["CONCLUDE_CASE", "ADVANCE_PHASE"],
          rolePrompt:
            "Hearing ends; the Court reserves judgment. Proceed to open-court pronouncement to examine the real opinions.",
        },
        judge: {
          primaryActionLabel: "Lock Vote & Draft Opinion Before Reveal",
          allowedActions: ["BENCH_CONFER_VOTE", "SAVE_OPINION_DRAFT", "PRONOUNCE_JUDGMENT"],
          rolePrompt:
            "Confer with companion Justices, cast your provisional vote, and write your reasoned Bench opinion BEFORE unsealing the official judgment.",
        },
      },
      benchQuestionHooks: ["How should the Bench resolve the core issue while preserving constitutional balance?"],
      clerkCoachText:
        "Clerk Note: 'Judgment Reserved' (Curia Advisari Vult) means the Bench takes time to deliberate, circulate draft opinions, and finalize votes before open-court pronouncement.",
      ruleReference: "Article 145(4)–(5), Constitution of India; SCR Pronouncement Rules (TODO-verify)",
      timingSec: null,
      scoringCriteria: ["opinion_draft"],
    },
    {
      id: "F1_OPEN_COURT_PRONOUNCEMENT",
      section: "F",
      sectionTitle: SECTION_TITLES.F,
      title: "Pronouncement in Open Court & Historical Comparison",
      cameraShot: "judgment_wide",
      actors: ["CHIEF_JUSTICE", "BENCH", "PETITIONER_COUNSEL", "RESPONDENT_COUNSEL"],
      whoSpeaks: "Pronouncing Judge(s) on the Bench",
      allowedActionsByRole: {
        petitioner: {
          primaryActionLabel: "Inspect Opinions & Compare Argument",
          allowedActions: ["VIEW_OPINIONS", "COMPARE_ARGUMENT", "SAVE_REFLECTION", "ADVANCE_PHASE"],
          rolePrompt:
            "Read the real majority/concurring/dissenting opinions, check prediction calibration, and inspect how your argument would have fared.",
        },
        state: {
          primaryActionLabel: "Inspect Opinions & Compare Reply",
          allowedActions: ["VIEW_OPINIONS", "COMPARE_ARGUMENT", "SAVE_REFLECTION", "ADVANCE_PHASE"],
          rolePrompt:
            "Compare how the Bench treated the State's statutory defenses against your submissions and record your reflection.",
        },
        judge: {
          primaryActionLabel: "Compare Draft Opinion Against Real Judgment",
          allowedActions: ["VIEW_OPINIONS", "COMPARE_OPINION", "SAVE_REFLECTION", "ADVANCE_PHASE"],
          rolePrompt:
            "Unseal the delivered Bench opinions (majority/concurring/dissenting) and compare them side-by-side with the opinion you authored before reveal.",
        },
      },
      benchQuestionHooks: [],
      clerkCoachText:
        "Clerk Note: Under Article 145(4), judgment is pronounced in open court, accompanied by any concurring or dissenting opinions delivered under Article 145(5). Your play never changes historical precedent.",
      ruleReference: "Article 145(4)–(5), Constitution of India",
      timingSec: null,
      scoringCriteria: ["calibration"],
    },
    {
      id: "G1_POST_JUDGMENT_FOLLOWUP",
      section: "G",
      sectionTitle: SECTION_TITLES.G,
      title: "Post-Judgment Order, Developments & Doctrine Map",
      cameraShot: "constitution_insert",
      actors: ["COURT_MASTER", "PETITIONER_COUNSEL", "RESPONDENT_COUNSEL", "BENCH"],
      whoSpeaks: "Court Decree & Subsequent Constitutional Record",
      allowedActionsByRole: {
        petitioner: {
          primaryActionLabel: "Proceed to Transfer & Mastery Check",
          allowedActions: ["OPEN_DOCTRINE_MAP", "PROCEED_QUIZ"],
          rolePrompt: "Trace the operative order, subsequent developments, and Doctrine Map links.",
        },
        state: {
          primaryActionLabel: "Proceed to Transfer & Mastery Check",
          allowedActions: ["OPEN_DOCTRINE_MAP", "PROCEED_QUIZ"],
          rolePrompt: "Review compliance duties, later statutory evolution, and Doctrine Map progeny.",
        },
        judge: {
          primaryActionLabel: "Proceed to Transfer & Mastery Check",
          allowedActions: ["OPEN_DOCTRINE_MAP", "PROCEED_QUIZ"],
          rolePrompt: "Examine how the precedent shaped downstream constitutional law.",
        },
      },
      benchQuestionHooks: [],
      clerkCoachText:
        "Clerk Note: After pronouncement, the Registry draws the formal Decree/Order and the judgment becomes binding law across India under Article 141.",
      ruleReference: "Article 141, Constitution of India",
      timingSec: null,
      scoringCriteria: [],
    },
  ];
}

export const PROCEEDING_TEMPLATES: Record<ProceedingTemplateId, ProceedingTemplate> = {
  constitution_bench_art32: {
    id: "constitution_bench_art32",
    title: "Constitution Bench Writ (Art. 32)",
    forumLabel: "Supreme Court Constitution Bench (Article 32)",
    constitutionalBasis: "Articles 32 & 145(3), Constitution of India",
    rulesCitation: "Supreme Court Rules, 2013 (TODO-verify exact Orders vs. 1966 Rules)",
    defaultBenchNotice:
      "Clerk Note: Under Article 145(3), a minimum of five Judges sit when a case involves a substantial question of law as to the interpretation of the Constitution (7 Judges in Maneka Gandhi; 13 Judges in Kesavananda Bharati).",
    phases: makeArt32CorePhases({
      benchSizeNote:
        "Art. 145(3) Constitution Bench: constituted by the Chief Justice (minimum 5 Judges) to adjudicate substantial questions of constitutional interpretation.",
      forumFilingLabel: "Writ Petition (Art. 32) Filed via AoR",
      pleadingPartyLabel: "Respondent Counter-Affidavit & Petitioner Rejoinder",
      filingRuleRef: "Article 32, Constitution of India; SC Rules (TODO-verify Order XXXVIII)",
      benchRuleRef: "Article 145(3), Constitution of India",
    }),
  },
  pil_writ_art32: {
    id: "pil_writ_art32",
    title: "Article 32 PIL Writ Bench (Vishaka — Quorum TODO-verify)",
    forumLabel: "Supreme Court Writ Bench (Article 32 PIL)",
    constitutionalBasis: "Articles 32 & 141, Constitution of India",
    rulesCitation: "Supreme Court Rules (TODO-verify Order on PIL Writs)",
    defaultBenchNotice:
      "Clerk Note: Vishaka v. State of Rajasthan (1997) was heard as an Article 32 PIL petition; complete Bench roster and procedural order remain TODO-verify against (1997) 6 SCC 241.",
    phases: makeArt32CorePhases({
      benchSizeNote:
        "Bench composition for Vishaka is TODO-verify against (1997) 6 SCC 241 (CJI J.S. Verma widely reported among sitting Judges).",
      forumFilingLabel: "Article 32 PIL Writ Petition Filed via AoR",
      pleadingPartyLabel: "State / Union Counter-Affidavits & PIL Pleadings (TODO-verify)",
      filingRuleRef: "Article 32, Constitution of India; SC Rules (TODO-verify)",
      benchRuleRef: "Bench Composition TODO-verify against (1997) 6 SCC 241",
    }),
  },
  criminal_appeal_art136: {
    id: "criminal_appeal_art136",
    title: "Appellate / Sec. 133 CrPC Bench (Ratlam — Quorum TODO-verify)",
    forumLabel: "Supreme Court Appellate Bench",
    constitutionalBasis: "Appellate Jurisdiction / Sec. 133 CrPC, 1973 (Art. 136 / exact docket TODO-verify)",
    rulesCitation: "Supreme Court Rules (TODO-verify Criminal Appeal Orders)",
    defaultBenchNotice:
      "Clerk Note: Ratlam Municipality (1980) reached the Supreme Court on appeal from a Section 133 CrPC Magistrate proceeding; full Bench roster and appeal docket remain TODO-verify against (1980) 4 SCC 162.",
    phases: makeArt32CorePhases({
      benchSizeNote:
        "Bench composition for Ratlam is TODO-verify against (1980) 4 SCC 162 (Justice V.R. Krishna Iyer widely reported among sitting Judges).",
      forumFilingLabel: "Appeal / SLP Filed via AoR (TODO-verify docket)",
      pleadingPartyLabel: "Municipal Appellant Petition & Residents' Reply (TODO-verify)",
      filingRuleRef: "Sec. 133 CrPC, 1973; SC Appellate Rules (TODO-verify)",
      benchRuleRef: "Bench Composition TODO-verify against (1980) 4 SCC 162",
    }),
  },
};

export function getProceedingTemplate(templateId: ProceedingTemplateId): ProceedingTemplate {
  return PROCEEDING_TEMPLATES[templateId];
}

export function buildProceedingPhases(
  templateId: ProceedingTemplateId,
  hasInterveners: boolean
): ProceedingPhaseSpec[] {
  const tpl = getProceedingTemplate(templateId);
  return tpl.phases.filter(
    (phase) => !phase.optionalIntervenerStep || hasInterveners
  );
}
