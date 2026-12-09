import type { LearningStage, SupportedLanguage } from "@/app/types/case";
import type { ProceedingSectionId } from "@/data/courtroom/proceedingTemplates";

export interface LanguageOption {
  id: SupportedLanguage;
  label: string;
  nativeLabel: string;
  shortLabel: string;
  speechLang: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  {
    id: "en",
    label: "English",
    nativeLabel: "English",
    shortLabel: "EN",
    speechLang: "en-IN",
  },
  {
    id: "hi",
    label: "Hindi",
    nativeLabel: "हिन्दी",
    shortLabel: "हिं",
    speechLang: "hi-IN",
  },
  {
    id: "mr",
    label: "Marathi",
    nativeLabel: "मराठी",
    shortLabel: "म",
    speechLang: "mr-IN",
  },
];

export interface LocalizedUiCopy {
  backToCourtroom: string;
  caseDoctrineMap: string;
  learnMode: string;
  mootMode: string;
  languageLabel: string;
  stageLabels: Record<LearningStage, string>;
  factsStageEyebrow: string;
  factsStageHeading: string;
  inspectFactPrompt: string;
  constitutionalContext: string;
  plainEnglishContext: string;
  inspectCaseFacts: string;
  primaryLegalExhibits: string;
  continueToStoryboard: string;
  argumentsEyebrow: string;
  argumentsHeading: string;
  petitionersBench: string;
  statesBench: string;
  courtHeldHeading: string;
  proceedToStage5: string;
  argueThisCase: string;
  // Exhibits & Misconceptions (Stage 1)
  recordSubtitle: string;
  openPrimarySource: string;
  inCaseFile: string;
  addToCaseFile: string;
  sourcePrefix: string;
  sealedPostTitle: string;
  sealedPostBody: string;
  misconceptionsHeading: string;
  mythBadge: string;
  constitutionalReality: string;
  answerUnlocksPhaseF: string;
  formViewBeforeReveal: string;
  // HearingSessionBar & ClerkCoachOverlay
  sectionShortLabels: Record<ProceedingSectionId, string>;
  modePrefix: string;
  compressedClocksNote: string;
  fullSequenceLabel: string;
  clerkPrefix: string;
  hideClerk: string;
  showClerkGuide: string;
  clerkMinimized: string;
  clerkHidden: string;
  proceduralBasis: string;
  ruleCitationVerify: string;
  interruptionTitle: string;
  interruptionBody: string;
  yieldBenchBtn: string;
  pressAheadBtn: string;
  resetProceedingBtn: string;
}

export const UI_COPY: Record<SupportedLanguage, LocalizedUiCopy> = {
  en: {
    backToCourtroom: "Return to Courtroom & Doctrine Map",
    caseDoctrineMap: "Case Doctrine Map",
    learnMode: "Learn Mode",
    mootMode: "Moot Mode",
    languageLabel: "Language",
    stageLabels: {
      facts: "1. Facts & Exhibits",
      storyboard: "2. Storyboard",
      arguments: "3. Predict & Brief",
      roleplay: "4. Argue & Ruling",
      quiz: "5. Transfer & Mastery",
    },
    factsStageEyebrow: "Stage 01 · Facts & Primary Legal Record",
    factsStageHeading: "Explore Case Facts & Primary Sources",
    inspectFactPrompt: "Inspect Case Fact",
    constitutionalContext: "Constitutional Context",
    plainEnglishContext: "Plain-English Context",
    inspectCaseFacts: "1. Inspect Case Facts",
    primaryLegalExhibits: "2. Primary Legal Exhibits",
    continueToStoryboard: "Continue to Storyboard →",
    argumentsEyebrow: "Stage 03 · Submissions, Role & Pre-Ruling Predict",
    argumentsHeading: "Weigh Both Sides & Commit to Your Prediction",
    petitionersBench: "Petitioner’s Bench",
    statesBench: "State’s Bench",
    courtHeldHeading: "What the Supreme Court Held",
    proceedToStage5: "Proceed to Transfer & Mastery Check →",
    argueThisCase: "Argue This Case",
    recordSubtitle: "Constitution, Statutes & Supreme Court Record",
    openPrimarySource: "Open Primary Source",
    inCaseFile: "In Case File",
    addToCaseFile: "Add to Case File",
    sourcePrefix: "Source:",
    sealedPostTitle: "Post-Pronouncement Authority · Sealed Before Phase F",
    sealedPostBody: "unlocks automatically after Open-Court Pronouncement (Phase F) to protect your unassisted prediction.",
    misconceptionsHeading: "Common Misconceptions to Watch For",
    mythBadge: "Myth",
    constitutionalReality: "Constitutional Reality",
    answerUnlocksPhaseF: "Answer Unlocks at Pronouncement (Phase F)",
    formViewBeforeReveal: "Form your own view before seeing the Court's resolution in Stage 4 / Phase F.",
    sectionShortLabels: {
      A: "A. Pre-Hearing",
      B: "B. Filings",
      C: "C. Assembles",
      D: "D. Oral Hearing",
      E: "E. Reserved",
      F: "F. Pronounced",
      G: "G. Post-Judgment",
    },
    modePrefix: "Mode:",
    compressedClocksNote: "Side clocks are compressed versions of multi-day Supreme Court hearings.",
    fullSequenceLabel: "Full Procedural Sequence",
    clerkPrefix: "Courtroom Clerk",
    hideClerk: "Hide Clerk",
    showClerkGuide: "Show Clerk Guide",
    clerkMinimized: "Clerk Coach auto-minimized (1+ Seal earned · toggle anytime)",
    clerkHidden: "Clerk Coach hidden · toggle for procedural guidance",
    proceduralBasis: "Procedural Basis:",
    ruleCitationVerify: "Rule Citation TODO-verify",
    interruptionTitle: "Mid-Argument Bench Interruption",
    interruptionBody: "A Justice has intervened during oral submissions. Pause immediately to maintain courtroom decorum before citing authority or replying.",
    yieldBenchBtn: "Yield to Hon'ble Bench",
    pressAheadBtn: "Press Ahead Without Yielding",
    resetProceedingBtn: "Reset A→G",
  },
  hi: {
    backToCourtroom: "न्यायालय और सिद्धांत मानचित्र पर लौटें",
    caseDoctrineMap: "प्रकरण सिद्धांत मानचित्र",
    learnMode: "सीखने का मोड",
    mootMode: "मूट कोर्ट मोड",
    languageLabel: "भाषा",
    stageLabels: {
      facts: "1. तथ्य एवं अभिलेख",
      storyboard: "2. कथापट",
      arguments: "3. पूर्वानुमान व पक्ष",
      roleplay: "4. बहस व निर्णय",
      quiz: "5. मूल्यांकन व दक्षता",
    },
    factsStageEyebrow: "चरण 01 · तथ्य एवं प्राथमिक विधिक अभिलेख",
    factsStageHeading: "प्रकरण के तथ्य और प्राथमिक स्रोत देखें",
    inspectFactPrompt: "तथ्य देखें",
    constitutionalContext: "संवैधानिक संदर्भ",
    plainEnglishContext: "सरल भाषा संदर्भ",
    inspectCaseFacts: "1. प्रकरण के तथ्य देखें",
    primaryLegalExhibits: "2. प्राथमिक विधिक अभिलेख",
    continueToStoryboard: "कथापट पर आगे बढ़ें →",
    argumentsEyebrow: "चरण 03 · दलीलें, भूमिका व निर्णय-पूर्व पूर्वानुमान",
    argumentsHeading: "दोनों पक्षों को तौलें और अपना पूर्वानुमान दर्ज करें",
    petitionersBench: "याचिकाकर्ता पक्ष",
    statesBench: "राज्य पक्ष",
    courtHeldHeading: "सर्वोच्च न्यायालय का निर्णय",
    proceedToStage5: "मूल्यांकन और दक्षता परीक्षा पर जाएँ →",
    argueThisCase: "इस प्रकरण पर बहस करें",
    recordSubtitle: "संविधान, अधिनियम एवं सर्वोच्च न्यायालय अभिलेख",
    openPrimarySource: "मूल स्रोत खोलें",
    inCaseFile: "फ़ाइल में सहेजा गया",
    addToCaseFile: "फ़ाइल में जोड़ें",
    sourcePrefix: "स्रोत:",
    sealedPostTitle: "निर्णय-पश्चात अभिलेख · चरण F तक सील",
    sealedPostBody: "आपके स्वतंत्र पूर्वानुमान की रक्षा के लिए चरण F (निर्णय घोषणा) के बाद स्वतः खुलता है।",
    misconceptionsHeading: "ध्यान रखने योग्य सामान्य भ्रांतियाँ",
    mythBadge: "भ्रांति",
    constitutionalReality: "संवैधानिक वास्तविकता",
    answerUnlocksPhaseF: "उत्तर चरण F (निर्णय घोषणा) पर खुलेगा",
    formViewBeforeReveal: "चरण 4 / चरण F में न्यायालय का निर्णय देखने से पहले अपना मत बनाएं।",
    sectionShortLabels: {
      A: "A. सुनवाई-पूर्व",
      B: "B. दाखिला",
      C: "C. पीठ गठन",
      D: "D. मौखिक बहस",
      E: "E. निर्णय सुरक्षित",
      F: "F. निर्णय घोषणा",
      G: "G. निर्णय-पश्चात",
    },
    modePrefix: "मोड:",
    compressedClocksNote: "पक्षों की समय-सीमा बहु-दिवसीय सर्वोच्च न्यायालय सुनवाई का संक्षिप्त रूप है।",
    fullSequenceLabel: "पूर्ण प्रक्रियात्मक क्रम",
    clerkPrefix: "न्यायालय लिपिक",
    hideClerk: "लिपिक छिपाएँ",
    showClerkGuide: "लिपिक मार्गदर्शन दिखाएँ",
    clerkMinimized: "लिपिक मार्गदर्शक स्वतः छोटा (1+ सील प्राप्त · कभी भी खोलें)",
    clerkHidden: "लिपिक मार्गदर्शक छिपा है · प्रक्रियात्मक सहायता के लिए खोलें",
    proceduralBasis: "प्रक्रियात्मक आधार:",
    ruleCitationVerify: "नियम संदर्भ TODO-verify",
    interruptionTitle: "बहस के बीच पीठ का हस्तक्षेप",
    interruptionBody: "मौखिक दलील के दौरान माननीय न्यायाधीश ने प्रश्न उठाया है। संदर्भ देने से पहले न्यायालय की मर्यादा हेतु तुरंत रुकें।",
    yieldBenchBtn: "माननीय पीठ के समक्ष रुकें",
    pressAheadBtn: "बिना रुके आगे बढ़ें",
    resetProceedingBtn: "A→G रीसेट करें",
  },
  mr: {
    backToCourtroom: "न्यायालय व सिद्धांत नकाशावर परत या",
    caseDoctrineMap: "प्रकरण सिद्धांत नकाशा",
    learnMode: "शिक्षण मोड",
    mootMode: "मूट कोर्ट मोड",
    languageLabel: "भाषा",
    stageLabels: {
      facts: "1. तथ्ये व पुरावे",
      storyboard: "2. कथापट",
      arguments: "3. अंदाज व युक्तिवाद",
      roleplay: "4. युक्तिवाद व निकाल",
      quiz: "5. चाचणी व प्रभुत्व",
    },
    factsStageEyebrow: "टप्पा 01 · तथ्ये आणि प्राथमिक कायदेशीर नोंदी",
    factsStageHeading: "प्रकरणातील तथ्ये व प्राथमिक स्रोत पहा",
    inspectFactPrompt: "तथ्य पहा",
    constitutionalContext: "संवैधानिक पार्श्वभूमी",
    plainEnglishContext: "सोप्या भाषेत पार्श्वभूमी",
    inspectCaseFacts: "1. प्रकरणातील तथ्ये तपासा",
    primaryLegalExhibits: "2. प्राथमिक कायदेशीर पुरावे",
    continueToStoryboard: "कथापटाकडे पुढे जा →",
    argumentsEyebrow: "टप्पा 03 · युक्तिवाद, भूमिका आणि निकालापूर्वीचा अंदाज",
    argumentsHeading: "दोन्ही बाजू तपासा आणि तुमचा अंदाज नोंदवा",
    petitionersBench: "याचिकाकर्त्याची बाजू",
    statesBench: "राज्य शासनाची बाजू",
    courtHeldHeading: "सर्वोच्च न्यायालयाचा निकाल",
    proceedToStage5: "चाचणी व प्रभुत्व टप्प्याकडे जा →",
    argueThisCase: "या प्रकरणावर युक्तिवाद करा",
    recordSubtitle: "संविधान, कायदे आणि सर्वोच्च न्यायालयाचे अभिलेख",
    openPrimarySource: "मूळ स्रोत उघडा",
    inCaseFile: "प्रकरण फाईलमध्ये जतन",
    addToCaseFile: "प्रकरण फाईलमध्ये जोडा",
    sourcePrefix: "स्रोत:",
    sealedPostTitle: "निकालोत्तर दस्तऐवज · टप्पा F पर्यंत सीलबंद",
    sealedPostBody: "तुमचा स्वतंत्र अंदाज सुरक्षित ठेवण्यासाठी टप्पा F (निकाल वाचन) नंतर आपोआप उघडेल.",
    misconceptionsHeading: "लक्षात ठेवण्याजोगे सामान्य गैरसमज",
    mythBadge: "गैरसमज",
    constitutionalReality: "संवैधानिक वास्तव",
    answerUnlocksPhaseF: "उत्तर टप्पा F (निकाल वाचन) नंतर उघडेल",
    formViewBeforeReveal: "टप्पा 4 / टप्पा F मध्ये न्यायालयाचा निकाल पाहण्यापूर्वी तुमचे स्वतःचे मत नोंदवा.",
    sectionShortLabels: {
      A: "A. सुनावणीपूर्व",
      B: "B. दाखल नोंदी",
      C: "C. खंडपीठ",
      D: "D. तोंडी युक्तिवाद",
      E: "E. निकाल राखीव",
      F: "F. निकाल वाचन",
      G: "G. निकालोत्तर",
    },
    modePrefix: "मोड:",
    compressedClocksNote: "बाजूंचे घड्याळ हे बहु-दिवसीय सर्वोच्च न्यायालय सुनावणीचे संक्षिप्त रूप आहे.",
    fullSequenceLabel: "संपूर्ण न्यायालयीन क्रम",
    clerkPrefix: "न्यायालय लिपिक",
    hideClerk: "लिपिक लपवा",
    showClerkGuide: "लिपिक मार्गदर्शन दाखवा",
    clerkMinimized: "लिपिक मार्गदर्शक लहान केले आहे (1+ सील मिळाले · केव्हाही उघडा)",
    clerkHidden: "लिपिक मार्गदर्शक लपवले आहे · मार्गदर्शनासाठी उघडा",
    proceduralBasis: "प्रक्रियात्मक आधार:",
    ruleCitationVerify: "नियम संदर्भ TODO-verify",
    interruptionTitle: "युक्तिवादादरम्यान खंडपीठाचा हस्तक्षेप",
    interruptionBody: "तोंडी युक्तिवादादरम्यान माननीय न्यायमूर्तींनी प्रश्न विचारला आहे. संदर्भ देण्यापूर्वी न्यायालयाच्या शिष्टाचारासाठी तत्काळ थांबा.",
    yieldBenchBtn: "माननीय खंडपीठासमोर थांबा",
    pressAheadBtn: "न थांबता पुढे बोला",
    resetProceedingBtn: "A→G रीसेट करा",
  },
};
