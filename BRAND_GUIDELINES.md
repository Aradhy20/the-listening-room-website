# Brand Guidelines — The Listening Room

## 1. Brand Essence

- **Name:** The Listening Room
- **Practitioner:** Ishita Jain — Counselling Psychologist & Child Therapist
- **Positioning:** A gentle, judgement-free space to be heard, understood, and supported at your own pace.
- **Voice & Tone:** Warm, empathetic, non-clinical yet grounded, reassuring, respectful, and clear. Never prescriptive, never promising guaranteed cures, and never using "tough love" or diagnostic reductionism.

## 2. Colour System

Derived from `the-listening-room-index.html` and harmonized with `@the.listening.room__`'s warm cream, botanical sage, and sunflower accents:

| Token | Hex | Usage |
|---|---|---|
| `--paper` | `#F7F4ED` | Primary page background (warm cream) |
| `--cream` | `#FFFDF8` | Elevated card & alternating section background (soft ivory) |
| `--ink` | `#283B32` | Primary headings & body text (deep forest green) |
| `--muted` | `#53635A` | Secondary copy (WCAG AA compliant on `#F7F4ED` and `#FFFDF8`) |
| `--green` | `#46604F` | Primary CTA buttons, eyebrows, accents (WCAG AA with white text) |
| `--green-hover` | `#364D3E` | Hover state for primary actions |
| `--sage` | `#DFE8DC` | Soft panels, icon badges, process cards |
| `--sun` | `#E7B85D` | Warm sunflower accent badge & subtle highlights |
| `--line` | `#E4DFD2` | Subtle hairline borders & dividers |

## 3. Typography

- **Display / Headings:** `Playfair Display` (weights 500, 600, 700), tight negative tracking (`-0.025em` to `-0.035em`) for large titles, italic emphasis in `--green` for emotional resonance.
- **Body / UI:** `DM Sans` (weights 400, 500, 600, 700), comfortable `1.65` line height.
- **Eyebrow Labels:** `DM Sans`, `11px–12px`, uppercase, `0.16em` letter-spacing, weight `700`.

## 4. Visual & Component Patterns

- **Organic Arch Frames:** Rounded arch portraits (`border-radius: 180px 180px 22px 22px` or `48% 48% 25px 25px`) echoing a welcoming doorway/room.
- **Pill Buttons:** Fully rounded (`9999px`) buttons with gentle `translateY(-2px)` hover transitions.
- **Editorial Cards:** `22px` border radius, `1px solid var(--line)`, generous internal padding (`28px–32px`), soft sage icon badges.
- **Motion:** Respects `prefers-reduced-motion: reduce`; subtle fade-up reveals and smooth image scale (`1.04`) on hover only.
