"use client";

import { useState } from "react";
import type { StudentProfile } from "@/app/types/case";
import { PlusCircle, Scale, UserCheck, Users, X } from "lucide-react";

interface ProfileAuthModalProps {
  open: boolean;
  onClose: () => void;
  profile: StudentProfile;
  allProfiles: StudentProfile[];
  onSwitchProfile: (id: string) => void;
  onSignInDemo: () => void;
  onCreateProfile: (
    nickname: string,
    institution: string
  ) => { ok: boolean; error?: string };
  onSwitchGuest: () => void;
}

export function ProfileAuthModal({
  open,
  onClose,
  profile,
  allProfiles,
  onSwitchProfile,
  onSignInDemo,
  onCreateProfile,
  onSwitchGuest,
}: ProfileAuthModalProps) {
  const [nickname, setNickname] = useState("");
  const [institution, setInstitution] = useState("");
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;

  const savedScholars = allProfiles.filter((p) => !p.isGuest);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#12100E]/85 p-4 backdrop-blur-md"
      onMouseDown={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="profile-modal-title"
        onMouseDown={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-[4px] border border-[rgba(239,234,224,0.16)] bg-[#1B1815] p-6 text-[#EFEAE0] shadow-2xl sm:p-7"
      >
        <div className="flex items-start justify-between border-b border-[rgba(239,234,224,0.14)] pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-[3px] border border-[rgba(194,162,109,0.35)] bg-[#12100E] text-[#C2A26D]">
              <Scale className="h-4 w-4" />
            </div>
            <div>
              <h2
                id="profile-modal-title"
                className="font-serif-display text-2xl font-normal tracking-[-0.02em] text-[#EFEAE0]"
              >
                Local Scholar Profile
              </h2>
              <p className="text-xs text-[#9A9286]">
                Active: <strong className="font-medium text-[#EFEAE0]">{profile.nickname}</strong>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile dialog"
            className="rounded-[3px] border border-[rgba(239,234,224,0.14)] bg-[#12100E] p-1.5 text-[#9A9286] transition hover:border-[rgba(239,234,224,0.3)] hover:text-[#EFEAE0]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-4 rounded-[3px] border border-[rgba(239,234,224,0.1)] bg-[#12100E] px-3 py-2 text-[11px] leading-relaxed text-[#9A9286]">
          JurisVerse saves progress locally in this browser using a nickname only—no passwords are stored or transmitted.
        </p>

        {/* Saved Local Profiles */}
        {savedScholars.length > 0 && (
          <div className="mt-5">
            <div className="flex items-center gap-1.5 font-mono-citation text-[10px] text-[#C2A26D]">
              <Users className="h-3.5 w-3.5" />
              Switch Local Scholar
            </div>
            <div className="mt-2 space-y-2">
              {savedScholars.map((sch) => {
                const isCurrent = sch.id === profile.id;
                return (
                  <button
                    key={sch.id}
                    type="button"
                    onClick={() => {
                      onSwitchProfile(sch.id);
                      onClose();
                    }}
                    className={`flex w-full items-center justify-between rounded-[3px] border px-3.5 py-2.5 text-left text-xs transition ${
                      isCurrent
                        ? "border-[#C2A26D] bg-[#12100E] text-[#EFEAE0]"
                        : "border-[rgba(239,234,224,0.14)] bg-[#12100E]/60 text-[#9A9286] hover:border-[#C2A26D]/50 hover:text-[#EFEAE0]"
                    }`}
                  >
                    <div>
                      <div className="font-medium text-[#EFEAE0]">{sch.nickname}</div>
                      <div className="text-[10px] text-[#9A9286]">{sch.institution}</div>
                    </div>
                    <span className="font-mono-citation text-[10px] text-[#C2A26D]">
                      {sch.xp} XP
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Create New Local Nickname */}
        <form
          className="mt-5 space-y-3 border-t border-[rgba(239,234,224,0.14)] pt-4"
          onSubmit={(e) => {
            e.preventDefault();
            setError(null);
            const res = onCreateProfile(nickname, institution);
            if (!res.ok) setError(res.error || "Could not create profile.");
            else {
              setNickname("");
              setInstitution("");
              onClose();
            }
          }}
        >
          <div className="flex items-center gap-1.5 font-mono-citation text-[10px] text-[#C2A26D]">
            <PlusCircle className="h-3.5 w-3.5" />
            New Local Nickname
          </div>

          {error && (
            <div className="rounded-[3px] border border-[#b55a4a]/50 bg-[#221513] px-3 py-2 text-xs text-[#e6b8af]">
              {error}
            </div>
          )}

          <div>
            <label className="font-mono-citation block text-[10px] text-[#9A9286]">
              Nickname
            </label>
            <input
              type="text"
              required
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              placeholder="e.g. Priya D."
              className="mt-1 w-full rounded-[3px] border border-[rgba(239,234,224,0.16)] bg-[#12100E] px-3 py-2 text-sm text-[#EFEAE0] placeholder:text-[#9A9286]/60 outline-none focus:border-[#C2A26D]"
            />
          </div>

          <div>
            <label className="font-mono-citation block text-[10px] text-[#9A9286]">
              Law School / Study Group (Optional)
            </label>
            <input
              type="text"
              value={institution}
              onChange={(e) => setInstitution(e.target.value)}
              placeholder="e.g. GLC Mumbai / NLSIU Bengaluru"
              className="mt-1 w-full rounded-[3px] border border-[rgba(239,234,224,0.16)] bg-[#12100E] px-3 py-2 text-sm text-[#EFEAE0] placeholder:text-[#9A9286]/60 outline-none focus:border-[#C2A26D]"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-[3px] bg-[#EFEAE0] py-2.5 text-xs font-medium text-[#12100E] transition hover:bg-[#C2A26D]"
          >
            Create Local Profile
          </button>
        </form>

        <div className="mt-4 space-y-2 border-t border-[rgba(239,234,224,0.12)] pt-4">
          <button
            type="button"
            onClick={() => {
              onSignInDemo();
              onClose();
            }}
            className="flex w-full items-center justify-center gap-2 rounded-[3px] border border-[rgba(194,162,109,0.5)] bg-[#12100E] py-2 text-xs font-medium text-[#C2A26D] transition hover:border-[#C2A26D]"
          >
            <UserCheck className="h-3.5 w-3.5" />
            Load Demo Scholar (Arjun Sharma)
          </button>

          {!profile.isGuest && (
            <button
              type="button"
              onClick={() => {
                onSwitchGuest();
                onClose();
              }}
              className="w-full rounded-[3px] border border-[rgba(239,234,224,0.16)] bg-[#12100E] py-2 text-xs font-medium text-[#9A9286] transition hover:text-[#EFEAE0]"
            >
              Switch to Guest Scholar Mode
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
