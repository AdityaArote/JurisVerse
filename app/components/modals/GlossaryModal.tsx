"use client";

import { useState } from "react";
import { GLOSSARY_TERMS } from "@/app/data/doctrine";
import { BookOpen, Search, X } from "lucide-react";

interface GlossaryModalProps {
  open: boolean;
  onClose: () => void;
}

export function GlossaryModal({ open, onClose }: GlossaryModalProps) {
  const [query, setQuery] = useState("");

  if (!open) return null;

  const filtered = GLOSSARY_TERMS.filter(
    (t) =>
      t.term.toLowerCase().includes(query.toLowerCase()) ||
      t.plainEnglish.toLowerCase().includes(query.toLowerCase()) ||
      t.legalMeaning.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#12100E]/85 p-4 backdrop-blur-md"
      onMouseDown={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="glossary-modal-title"
        onMouseDown={(e) => e.stopPropagation()}
        className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-[4px] border border-[rgba(239,234,224,0.16)] bg-[#1B1815] p-6 text-[#EFEAE0] shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[rgba(239,234,224,0.14)] pb-4">
          <div>
            <div className="flex items-center gap-1.5 font-mono-citation text-[#C2A26D]">
              <BookOpen className="h-3.5 w-3.5" />
              Learn Mode · Plain-English Legal Glossary
            </div>
            <h2
              id="glossary-modal-title"
              className="font-serif-display mt-1 text-2xl font-normal text-[#EFEAE0]"
            >
              Constitutional Terms Decoded
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close glossary"
            className="rounded-[3px] border border-[rgba(239,234,224,0.14)] bg-[#12100E] p-1.5 text-[#9A9286] hover:text-[#EFEAE0]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="relative mt-4">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#9A9286]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search term (e.g., audi alteram partem, locus standi, BNSS)..."
            className="w-full rounded-[3px] border border-[rgba(239,234,224,0.16)] bg-[#12100E] py-2 pl-9 pr-3 text-xs text-[#EFEAE0] placeholder:text-[#9A9286]/65 outline-none focus:border-[#C2A26D]"
          />
        </div>

        <div className="mt-4 space-y-2.5">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="rounded-[3px] border border-[rgba(239,234,224,0.12)] bg-[#12100E] p-3.5"
            >
              <div className="font-serif-display text-lg text-[#C2A26D]">
                {item.term}
              </div>
              <p className="mt-1 text-xs font-medium text-[#EFEAE0]">
                Plain English: {item.plainEnglish}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#9A9286]">
                Legal Meaning: {item.legalMeaning}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

