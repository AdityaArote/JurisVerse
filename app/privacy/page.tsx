import Link from "next/link";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#12100E] text-[#EFEAE0]">
      <header
        className="sticky top-0 z-40 border-b border-[rgba(239,234,224,0.14)] bg-[#12100E]/90 backdrop-blur-md"
        style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
          <Link
            href="/"
            className="font-serif-display text-2xl font-medium tracking-[-0.02em] text-[#EFEAE0] transition hover:text-[#C2A26D]"
          >
            JurisVerse
          </Link>
          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-6 text-[13px] text-[#9A9286]"
          >
            <Link href="/" className="transition hover:text-[#EFEAE0]">
              Courtroom
            </Link>
            <Link href="/#cases" className="transition hover:text-[#EFEAE0]">
              Cases
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <article className="rounded-[4px] border border-[rgba(239,234,224,0.14)] bg-[#1B1815] p-6 sm:p-10">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono-citation text-[11px] text-[#C2A26D] transition hover:text-[#EFEAE0]"
          >
            ← Back to JurisVerse
          </Link>

          <h1 className="font-serif-display mt-5 text-3xl font-normal tracking-[-0.02em] text-[#EFEAE0] sm:text-5xl">
            Archive &amp; Privacy Notice
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#9A9286]">
            JurisVerse lets you examine every landmark constitutional judgment immediately as a Guest without creating an account or transmitting personal data to any external server.
          </p>

          <div className="mt-8 space-y-7 border-t border-[rgba(239,234,224,0.14)] pt-7">
            <section>
              <h2 className="font-serif-display text-2xl font-normal text-[#EFEAE0]">
                What is stored locally
              </h2>
              <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[#9A9286]">
                <li>Discovered case facts, collected exhibits, and visited storyboard plates</li>
                <li>Selected counsel or judicial roles, quiz responses, and unlocked seals</li>
                <li>Optional local scholar credentials created on this device</li>
                <li>Drafted written submissions saved automatically in browser storage</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif-display text-2xl font-normal text-[#EFEAE0]">
                Data control
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#9A9286]">
                Open <strong className="font-medium text-[#EFEAE0]">Sign In / Dossier</strong> in the top navigation bar or inside any case workspace and choose{" "}
                <strong className="font-medium text-[#EFEAE0]">Reset Guest Data</strong> at any point to clear local storage.
              </p>
            </section>

            <section>
              <h2 className="font-serif-display text-2xl font-normal text-[#EFEAE0]">
                Archival &amp; educational disclaimer
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#9A9286]">
                JurisVerse is an independent educational simulation and does not constitute legal advice or an official court reporter. Dramatised exchanges and 3D spatial reconstructions serve constitutional study; primary citations reference official Supreme Court Reports.
              </p>
            </section>
          </div>
        </article>
      </main>
    </div>
  );
}
