"use client";

import { useState } from "react";
import { DEMO_EMAIL, DEMO_PASS } from "@/app/hooks/useStudentStore";
import type { StudentProfile } from "@/app/types/case";
import { Eye, EyeOff, Scale, UserCheck, X } from "lucide-react";

interface ProfileAuthModalProps {
  open: boolean;
  onClose: () => void;
  profile: StudentProfile;
  onSignIn: (email: string, pass: string) => { ok: boolean; error?: string };
  onSignInDemo: () => void;
  onSignUp: (
    name: string,
    institution: string,
    email: string,
    pass: string
  ) => { ok: boolean; error?: string };
  onResetPassword: (email: string, newPass: string) => { ok: boolean; error?: string };
  onSwitchGuest: () => void;
}

export function ProfileAuthModal({
  open,
  onClose,
  profile,
  onSignIn,
  onSignInDemo,
  onSignUp,
  onResetPassword,
  onSwitchGuest,
}: ProfileAuthModalProps) {
  const [tab, setTab] = useState<"signin" | "signup" | "reset">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [institution, setInstitution] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  if (!open) return null;

  const resetMessages = () => {
    setError(null);
    setSuccess(null);
  };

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
                Scholar Registry
              </h2>
              <p className="text-xs text-[#9A9286]">
                Active: <strong className="font-medium text-[#EFEAE0]">{profile.name}</strong>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sign in"
            className="rounded-[3px] border border-[rgba(239,234,224,0.14)] bg-[#12100E] p-1.5 text-[#9A9286] transition hover:border-[rgba(239,234,224,0.3)] hover:text-[#EFEAE0]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Tabs */}
        <div className="mt-5 grid grid-cols-3 border-b border-[rgba(239,234,224,0.14)]">
          {(["signin", "signup", "reset"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => {
                setTab(t);
                resetMessages();
              }}
              className={`border-b-2 pb-2.5 text-xs font-medium tracking-wide transition ${
                tab === t
                  ? "border-[#C2A26D] text-[#EFEAE0]"
                  : "border-transparent text-[#9A9286] hover:text-[#EFEAE0]"
              }`}
            >
              {t === "signin" ? "Sign In" : t === "signup" ? "Create" : "Reset"}
            </button>
          ))}
        </div>

        {error && (
          <div className="mt-4 rounded-[3px] border border-[#C2A26D]/40 bg-[#12100E] px-3 py-2 text-xs text-[#e3a89a]">
            {error}
          </div>
        )}
        {success && (
          <div className="mt-4 rounded-[3px] border border-[rgba(194,162,109,0.5)] bg-[#12100E] px-3 py-2 text-xs text-[#C2A26D]">
            {success}
          </div>
        )}

        {tab === "signin" && (
          <form
            className="mt-5 space-y-3.5"
            onSubmit={(e) => {
              e.preventDefault();
              resetMessages();
              const res = onSignIn(email, password);
              if (!res.ok) setError(res.error || "Sign in failed.");
              else onClose();
            }}
          >
            <div>
              <label className="font-mono-citation block text-[10px] text-[#9A9286]">
                Law School Email or ID
              </label>
              <input
                type="text"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="arjun.sharma@nludelhi.ac.in"
                className="mt-1.5 w-full rounded-[3px] border border-[rgba(239,234,224,0.16)] bg-[#12100E] px-3 py-2 text-sm text-[#EFEAE0] placeholder:text-[#9A9286]/60 outline-none focus:border-[#C2A26D]"
              />
            </div>
            <div>
              <label className="font-mono-citation block text-[10px] text-[#9A9286]">
                Password
              </label>
              <div className="relative mt-1.5">
                <input
                  type={showPass ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full rounded-[3px] border border-[rgba(239,234,224,0.16)] bg-[#12100E] px-3 py-2 pr-10 text-sm text-[#EFEAE0] placeholder:text-[#9A9286]/60 outline-none focus:border-[#C2A26D]"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  aria-label={showPass ? "Hide password" : "Show password"}
                  className="absolute right-2.5 top-2.5 text-[#9A9286] hover:text-[#EFEAE0]"
                >
                  {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
            <button
              type="submit"
              className="w-full rounded-[3px] bg-[#EFEAE0] py-2.5 text-sm font-medium text-[#12100E] transition hover:bg-[#e3ddd1]"
            >
              Sign In to Courtroom
            </button>
            <button
              type="button"
              onClick={() => {
                onSignInDemo();
                onClose();
              }}
              className="flex w-full items-center justify-center gap-2 rounded-[3px] border border-[rgba(194,162,109,0.5)] bg-[#12100E] py-2.5 text-sm font-medium text-[#C2A26D] transition hover:border-[#C2A26D] hover:bg-[#1B1815]"
            >
              <UserCheck className="h-4 w-4" />
              Use Demo Scholar ({DEMO_EMAIL.split("@")[0]})
            </button>
            <p className="text-center font-mono-citation text-[10px] text-[#9A9286]">
              Demo: {DEMO_EMAIL} / {DEMO_PASS}
            </p>
          </form>
        )}

        {tab === "signup" && (
          <form
            className="mt-5 space-y-3.5"
            onSubmit={(e) => {
              e.preventDefault();
              resetMessages();
              const res = onSignUp(name, institution, email, password);
              if (!res.ok) setError(res.error || "Sign up failed.");
              else onClose();
            }}
          >
            <div>
              <label className="font-mono-citation block text-[10px] text-[#9A9286]">
                Full Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Priya Deshmukh"
                className="mt-1.5 w-full rounded-[3px] border border-[rgba(239,234,224,0.16)] bg-[#12100E] px-3 py-2 text-sm text-[#EFEAE0] placeholder:text-[#9A9286]/60 outline-none focus:border-[#C2A26D]"
              />
            </div>
            <div>
              <label className="font-mono-citation block text-[10px] text-[#9A9286]">
                Law School / Institution
              </label>
              <input
                type="text"
                required
                value={institution}
                onChange={(e) => setInstitution(e.target.value)}
                placeholder="e.g. GLC Mumbai / NLSIU Bengaluru"
                className="mt-1.5 w-full rounded-[3px] border border-[rgba(239,234,224,0.16)] bg-[#12100E] px-3 py-2 text-sm text-[#EFEAE0] placeholder:text-[#9A9286]/60 outline-none focus:border-[#C2A26D]"
              />
            </div>
            <div>
              <label className="font-mono-citation block text-[10px] text-[#9A9286]">
                Email or Student ID
              </label>
              <input
                type="text"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="priya.d@lawschool.edu.in"
                className="mt-1.5 w-full rounded-[3px] border border-[rgba(239,234,224,0.16)] bg-[#12100E] px-3 py-2 text-sm text-[#EFEAE0] placeholder:text-[#9A9286]/60 outline-none focus:border-[#C2A26D]"
              />
            </div>
            <div>
              <label className="font-mono-citation block text-[10px] text-[#9A9286]">
                Password (min. 6 chars)
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1.5 w-full rounded-[3px] border border-[rgba(239,234,224,0.16)] bg-[#12100E] px-3 py-2 text-sm text-[#EFEAE0] placeholder:text-[#9A9286]/60 outline-none focus:border-[#C2A26D]"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-[3px] bg-[#EFEAE0] py-2.5 text-sm font-medium text-[#12100E] transition hover:bg-[#e3ddd1]"
            >
              Create Local Student Profile
            </button>
          </form>
        )}

        {tab === "reset" && (
          <form
            className="mt-5 space-y-3.5"
            onSubmit={(e) => {
              e.preventDefault();
              resetMessages();
              const res = onResetPassword(email, password);
              if (!res.ok) setError(res.error || "Reset failed.");
              else {
                setSuccess("Password updated! Switch to Sign In to log in.");
                setPassword("");
              }
            }}
          >
            <div>
              <label className="font-mono-citation block text-[10px] text-[#9A9286]">
                Registered Email
              </label>
              <input
                type="text"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="arjun.sharma@nludelhi.ac.in"
                className="mt-1.5 w-full rounded-[3px] border border-[rgba(239,234,224,0.16)] bg-[#12100E] px-3 py-2 text-sm text-[#EFEAE0] placeholder:text-[#9A9286]/60 outline-none focus:border-[#C2A26D]"
              />
            </div>
            <div>
              <label className="font-mono-citation block text-[10px] text-[#9A9286]">
                New Password
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1.5 w-full rounded-[3px] border border-[rgba(239,234,224,0.16)] bg-[#12100E] px-3 py-2 text-sm text-[#EFEAE0] placeholder:text-[#9A9286]/60 outline-none focus:border-[#C2A26D]"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-[3px] bg-[#EFEAE0] py-2.5 text-sm font-medium text-[#12100E] transition hover:bg-[#e3ddd1]"
            >
              Update Local Password
            </button>
          </form>
        )}

        {!profile.isGuest && (
          <button
            type="button"
            onClick={() => {
              onSwitchGuest();
              onClose();
            }}
            className="mt-4 w-full rounded-[3px] border border-[rgba(239,234,224,0.16)] bg-[#12100E] py-2 text-xs font-medium text-[#9A9286] transition hover:text-[#EFEAE0]"
          >
            Switch back to Guest Scholar Mode
          </button>
        )}
      </div>
    </div>
  );
}

