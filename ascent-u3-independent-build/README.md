# ASCENT U3 — independent portfolio upgrade patch

This patch is designed to overlay the existing ASCENT U3 React/TanStack project at commit `61663548c63e8f5292435c0611634d1eab6d5ffb`.

## Files
- `src/lib/portfolio-data.ts` — centralized identity, verified project summaries, skills and terminal command data.
- `src/routes/index.tsx` — personalized portfolio page and supplied portrait.
- `src/components/project-showcase.tsx` — exactly three evidence-labelled project cards.
- `src/components/profile-terminal.tsx` — functional profile terminal commands.
- `src/styles-ascent-u3.css` — additive responsive visual styles.
- `src/assets/utkarsh-ascent-portrait.png` — portrait supplied in the conversation.

The new route imports `src/styles-ascent-u3.css` directly. The existing original `src/styles.css` and `src/hooks/use-glitch-effects.ts` are intentionally left untouched.

## Apply
Extract this ZIP over a clean clone/export of the original project. It replaces the route, centralized data, project showcase and terminal; it adds the CSS, portrait asset and an additional test. Keep a backup or Git branch first.

Then run:
```bash
bun install
bun run test
bun run lint
bun run build
```
If using npm, use `npm install`, `npm run test`, `npm run lint`, `npm run build`.

## Evidence policy
- ASCENT SAFETY points to `https://github.com/uskascent-svg/Ascent-Safety-`.
- SOC-IO points to `https://github.com/uskascent-svg/soc-io` and is labelled an experimental lab prototype, not a production SIEM.
- ASCENT StegoSafety links to the public repository at `https://github.com/uskascent-svg/StegoSafety` and is described as a browser-side encrypted PNG steganography project. Its README records the automated test scope and the outstanding cross-device validation and independent security audit.
- AscentIntegrity is a separate evidence-integrity project at `https://github.com/uskascent-svg/AscentIntegrity`; it must not be mislabeled as StegoSafety.
- No fabricated live statistics, contribution counts, cryptographic algorithms or completion claims are added.

## Important
This is a source patch, not a deployment. It has not been run against the full original repository in this environment. Review and run the commands above after applying it.
