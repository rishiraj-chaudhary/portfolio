# Design system

Portfolio for Rishiraj Chaudhary. Mode: Experience (the work leads, chrome recedes). Audience: recruiters and engineers who should understand the profile in about ten seconds.

## Principles
- Substance first: every claim comes from the resume, the Sprinklr report, GitHub or LeetCode. No invented metrics.
- Editorial restraint with two playful moves: the floating pill nav and the hand-of-cards project deck.
- One accent, used for action and emphasis only.

## Colour (CSS variables in `app/globals.css`)
| Token | Dark | Light |
|---|---|---|
| `--bg` | #0b0b0a | #f4f0e6 |
| `--surface` / `--surface-2` | #121211 / #181816 | #fbf8f0 / #ece7da |
| `--text` | #ece8de | #15130f |
| `--muted` | #8f8c83 | #6b675d |
| `--accent` | #e9a23b | #b45f00 |
| `--line` | text at 10% | text at 13% |

Theme is set on `<html data-theme>`; dark is the default. An inline script in `app/layout.tsx` applies the saved choice before paint.

## Type
- Display and headings: Bricolage Grotesque 800, tracking -0.035em (`.punch`).
- Accent display: Instrument Serif, italic for the hero's second line and for names (`.display`).
- Body and UI: Geist. Data, code and stack tags: Geist Mono.
- Headline cap: 6rem. Labels (`.eyebrow`) are 0.8rem sans in the muted colour.

## Components
- Pill nav (`Nav.tsx`): fixed bottom, scroll-spy, Resume as the one filled item.
- Hero (`Hero.tsx` + `ActivityField.tsx`): the background is the real LeetCode submission calendar, one square per day (`content/activity.ts`). Squares fade in as a wave and light up under the cursor. Static under reduced motion and on touch.
- Journey (`Journey.tsx`): ten stops, pins on a dashed line, one detail panel. Content in `content/data.ts`.
- Project cards (`Projects.tsx`): tilted deck on desktop, straightens and lifts on hover. A native `<dialog>` holds the case study.
- Other cards: rounded-3xl, 1px line border, no shadows except on the hovered project card.

## Motion
- Easing: `cubic-bezier(.23,1,.32,1)` (strong ease-out). Entrances 0.7s, hovers 0.3s, press feedback 0.16s.
- Animate transform, opacity and colour only. Reveals run once.
- The page-load curtain is CSS-only and about 1.2s in total.
- `prefers-reduced-motion`: curtain hidden, graph static, confetti off, durations near zero.

## Microinteractions
Spring-based and interruptible: sliding tab and nav highlights (`layoutId`), count-up numbers, magnetic CTAs, mouse spotlight on cards (`.spot`), sun/moon icon morph, expanding icon links, direction-aware journey slide, animated topic sorting, drag-to-reorder project cards, case study that grows from the clicked card and reverses on close. All off or reduced under `prefers-reduced-motion`; hover-only effects are off on touch.

## Content
All copy, projects, skills, journey, education and the LeetCode snapshot live in `content/data.ts`.
