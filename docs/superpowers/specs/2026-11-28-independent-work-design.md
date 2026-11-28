# Independent work section — design (short)

**Intent.** The portfolio stops at Aug 2026. Add the owner's own projects so the site reflects current work,
without diluting the four production projects that lead it. Design refresh and SEO/AEO are separate, later steps.

**Goals.** Six projects, honestly labelled by stage. **Non-goals:** new artwork, visual redesign, SEO.
**Anti-goal:** implying something is built when it is research (Lumen, LifeOS have no code).

**Approaches.**
- **A. Compact card grid (picked).** 2 columns desktop / 1 mobile, status label, hook, 2–3 sentences, tags,
  GitHub link only where the repo is public. ~1 screen of scroll, reuses existing tokens.
- B. Same alternating layout as Selected work with six new diagrams. Rejected: ~6 screens, gives side
  projects equal weight to production work.

**Decided.**
- New section `02 — Independent work` (`id="independent"`) after Selected work; later sections renumber 03–06.
- Nav gets an "Independent" link; the scroll-spy list includes it.
- Data lives in a `sideProjects` array in `src/app/page.tsx`, like the existing arrays.
- Only Fire TV Debloat links out (the other repos are private).
- Fire TV Debloat card credits the two MIT forks, as its README requires.

**Copy (order: current focus first).**

| Status | Title | Hook |
|---|---|---|
| In development · Android | Eddy | The reel you saved shows up when you open Zomato. |
| Shipped · Open source | Fire TV Debloat | A fast, ad-free, Apple-TV-style Home for a 1 GB Fire TV Stick Lite, no root. |
| Experiment · macOS | Cue | Control your Mac with your voice. |
| In design · macOS | Lumen | A meeting copilot that never sends a bot to your call. |
| Research · macOS | LifeOS (working name) | Your memory, on your Mac, in files you own. |
| Write-up | Windows games on Apple Silicon | DirectX 11 games on a fanless MacBook Air M4. |

Body text is in `page.tsx`; facts are taken from each repo's README/handover (2026-11-28).

**Left to the builder.** Exact spacing; card hover can reuse `.shot-card`/`.btn` transitions.
