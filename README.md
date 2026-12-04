# JurisVerse MVP

A browser-first educational simulation based on *Maneka Gandhi v. Union of India*.

## Implemented phases

### Phase 0 — Foundation
- Case scope, source hierarchy, role objectives, and educational boundaries are represented in the app content.
- This prototype is not legally reviewed and must not be published as final case content.

### Phase 1 — Web shell and content
- Responsive Next.js/TypeScript UI.
- Briefing, role selection, local save/resume, and guest privacy notice.

### Phase 2 — Investigation
- Six source-labelled exhibits.
- Evidence collection and five authored decision points.
- 2D responsive fallback; no WebGL dependency.

### Phase 3 — Courtroom, judgment, and assessment
- Three role-specific courtroom prompts.
- Autosaved short response.
- Gated judgment reveal with primary-source link.
- Formative assessment and dimension summary.

### Phase 4 — Release hardening
- Production build passes.
- Remaining work: qualified legal review, accessible audio/captions, real auth/database, RLS policies, security testing, pilot testing, and deployment hardening.

## Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Verify

```bash
npm run lint
npm run build
```
