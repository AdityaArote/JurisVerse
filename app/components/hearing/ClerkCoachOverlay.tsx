"use client";

import type { ProceedingPhaseSpec, ProceedingSectionId } from "@/data/courtroom/proceedingTemplates";
import { UI_COPY } from "@/app/lib/i18n";
import type { SupportedLanguage } from "@/app/types/case";
import { SourceStatusBadge } from "@/app/components/ui/UnverifiedBadge";
import { Eye, EyeOff, HelpCircle, Scale } from "lucide-react";

const LOCALIZED_SECTION_GUIDANCE: Record<
  Exclude<SupportedLanguage, "en">,
  Record<ProceedingSectionId, string>
> = {
  hi: {
    A: "सुनवाई-पूर्व प्रक्रिया: एडवोकेट-ऑन-रिकॉर्ड (AoR) द्वारा याचिका दाखिल, रजिस्ट्री जाँच, सूचीबद्ध होना, नोटिस, प्रति-शपथपत्र और पीठ का गठन।",
    B: "दस्तावेज़ दाखिला: सिनॉप्सिस व तिथियों की सूची, लिखित दलीलें (IRAC) अथवा न्यायाधीश द्वारा मुख्य प्रश्नों का निर्धारण, तथा पूर्व-निर्णय नज़ीर संकलन।",
    C: "न्यायालय समवेत: माननीय पीठ का आसन ग्रहण, प्रकरण पुकारा जाना और दोनों पक्षों की उपस्थिति दर्ज होना।",
    D: "मौखिक सुनवाई: याचिकाकर्ता की प्रारंभिक दलील, पीठ के बीच-बीच में प्रश्न, प्रतिवादी का उत्तर और प्रत्युत्तर।",
    E: "निर्णय सुरक्षित (Curia Advisari Vult): मौखिक बहस समाप्त; न्यायाधीश खुली घोषणा से पहले अपना मत लिखते हैं।",
    F: "खुली अदालत में निर्णय घोषणा: पीठ का निर्णय व मत खुलते हैं और आपकी दलीलों की गुणात्मक तुलना दिखाई जाती है।",
    G: "निर्णय-पश्चात अनुवर्ती चरण: अंतिम आदेश, संवैधानिक प्रभाव, भावी विकास और सिद्धांत मानचित्र।",
  },
  mr: {
    A: "सुनावणीपूर्व प्रक्रिया: अ‍ॅडव्होकेट-ऑन-रेकॉर्ड (AoR) मार्फत याचिका दाखल, रजिस्ट्री तपासणी, यादी, नोटीस, प्रतिज्ञापत्र आणि खंडपीठाची स्थापना.",
    B: "दाखल नोंदी: संक्षिप्त सारांश व तारखांची यादी, लेखी युक्तिवाद (IRAC) किंवा न्यायमूर्तींकडून प्रमुख मुद्दे निश्चित करणे आणि पूर्व-निकाल संदर्भ संकलन.",
    C: "न्यायालय सभागृह: माननीय खंडपीठाचे आगमन, प्रकरण पुकारणे आणि दोन्ही बाजूंच्या वकिलांची उपस्थिती नोंदवणे.",
    D: "तोंडी युक्तिवाद: याचिकाकर्त्याची सुरुवात, खंडपीठाचे मधील प्रश्न, प्रतिवादीचे उत्तर आणि प्रत्युत्तर.",
    E: "निकाल राखीव (Curia Advisari Vult): तोंडी युक्तिवाद पूर्ण; न्यायमूर्ती अंतिम निकाल उघडण्यापूर्वी स्वतःचा मसुदा नोंदवतात.",
    F: "खुल्या न्यायालयात निकाल वाचन: न्यायालयाचा निकाल व मते उघड होतात आणि तुमच्या युक्तिवादाची गुणात्मक तुलना दिसते.",
    G: "निकालोत्तर टप्पा: अंतिम आदेश, संवैधानिक परिणाम, पुढील कायदेशीर विकास आणि सिद्धांत नकाशा.",
  },
};

interface ClerkCoachOverlayProps {
  phase: ProceedingPhaseSpec;
  language?: SupportedLanguage;
  hasEarnedSeal: boolean;
  coachOpen: boolean;
  onToggleCoach: () => void;
}

export function ClerkCoachOverlay({
  phase,
  language = "en",
  hasEarnedSeal,
  coachOpen,
  onToggleCoach,
}: ClerkCoachOverlayProps) {
  const ruleNeedsVerify = phase.ruleReference.includes("TODO-verify");
  const uiCopy = UI_COPY[language];
  const coachText =
    language === "en"
      ? phase.clerkCoachText
      : `${LOCALIZED_SECTION_GUIDANCE[language][phase.section]} (${phase.title})`;

  if (!coachOpen) {
    return (
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-[3px] border border-[rgba(239,234,224,0.12)] bg-[#12100E] px-3.5 py-2">
        <div className="flex items-center gap-2 text-[11px] text-[#9A9286]">
          <HelpCircle className="h-3.5 w-3.5 text-[#C2A26D]" />
          <span>
            {hasEarnedSeal ? uiCopy.clerkMinimized : uiCopy.clerkHidden}
          </span>
        </div>
        <button
          type="button"
          onClick={onToggleCoach}
          className="inline-flex items-center gap-1 rounded-[2px] border border-[rgba(194,162,109,0.4)] bg-[#1B1815] px-2.5 py-1 font-mono-citation text-[9px] text-[#C2A26D] transition hover:bg-[#C2A26D] hover:text-[#12100E]"
        >
          <Eye className="h-3 w-3" /> {uiCopy.showClerkGuide}
        </button>
      </div>
    );
  }

  return (
    <aside
      aria-label="Courtroom Clerk Coach Overlay"
      className="rounded-[3px] border border-[rgba(194,162,109,0.4)] bg-[#12100E]/95 p-3.5 text-xs"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono-citation text-[10px] text-[#C2A26D]">
            <Scale className="h-3.5 w-3.5" />
            {uiCopy.clerkPrefix} · {uiCopy.sectionShortLabels[phase.section]}
          </span>
          {hasEarnedSeal && (
            <span className="rounded-[2px] border border-[rgba(239,234,224,0.14)] bg-[#1B1815] px-1.5 py-0.5 font-mono-citation text-[8.5px] text-[#9A9286]">
              Faded Guide (Experienced Scholar)
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={onToggleCoach}
          className="inline-flex items-center gap-1 rounded-[2px] border border-[rgba(239,234,224,0.16)] bg-[#1B1815] px-2 py-0.5 font-mono-citation text-[9px] text-[#9A9286] transition hover:text-[#EFEAE0]"
        >
          <EyeOff className="h-3 w-3" /> {uiCopy.hideClerk}
        </button>
      </div>

      <p className="mt-2 leading-relaxed text-[#EFEAE0]/90">{coachText}</p>

      <div className="mt-2 flex flex-wrap items-center gap-2 text-[10px] text-[#9A9286]">
        <span>{uiCopy.proceduralBasis} {phase.ruleReference}</span>
        {ruleNeedsVerify && (
          <SourceStatusBadge
            status="TODO-verify"
            customLabel={uiCopy.ruleCitationVerify}
            title="Exact Supreme Court Rules Order/Rule & Practice circular pending primary verification"
          />
        )}
      </div>
    </aside>
  );
}
