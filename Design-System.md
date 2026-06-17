# From101.ai — Design System

Visual decisions made during MVP development (Chrome extension). Carry these into the website and any future product UI for consistency.

---

## Aesthetic Direction

**Dark, focused, modern.** Not a corporate tool — an AI-native learning environment. The UI gets out of the way so the learner can focus on the work. No decorative elements, no gradients for the sake of it. Functional first, but polished.

The purple accent (`#7c6dfa`) is the brand signal. It's distinctive — most EdTech is blue. Purple reads as intelligent, slightly technical, not intimidating.

---

## Color Palette

```
--color-bg:               #0f0f0f   ← near-black page background
--color-surface:          #1a1a1a   ← cards, headers, input areas
--color-surface-2:        #242424   ← inputs, secondary surfaces
--color-border:           #2e2e2e   ← all dividers and borders

--color-text:             #e8e8e8   ← primary text (near white, not pure)
--color-text-muted:       #888888   ← labels, placeholders, secondary info

--color-accent:           #7c6dfa   ← brand purple — buttons, active states, highlights
--color-accent-hover:     #9180fb   ← accent lightened ~15% for hover

--color-user-bubble:      #1e1e2e   ← user chat messages (purple-tinted dark)
--color-assistant-bubble: #1a1a1a   ← AI responses (same as surface)

--color-error:            #f87171   ← soft red (Tailwind red-400)
--color-success:          #4ade80   ← soft green (Tailwind green-400)
```

**For the website:** Use `--color-bg` as the page background. `--color-surface` for section dividers or card backgrounds. Accent sparingly — CTAs, hover states, key highlights only.

---

## Logo Mark

The wordmark treats "101" as the dominant element, with "from" as a smaller modifier:

```
101  ← 42px, weight 800, accent purple (#7c6dfa), letter-spacing -2px
from ← 16px, weight 500, muted (#888), uppercase, letter-spacing 1px
```

They sit baseline-aligned with 4px gap between them. The number is big; the word is quiet.

**On the website:** This hierarchy should be preserved. "101" is the visual anchor. "from" can be above, beside, or below — but always smaller and muted. Don't render "From101" as a single word in the same weight and color.

---

## Typography

**Font stack:** `-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`

No web fonts in the MVP — system fonts feel native and load instantly. For the website, a single web font is acceptable if it matches the tone (geometric sans, not humanist). Avoid anything that reads as "corporate training."

| Use | Size | Weight | Treatment |
|-----|------|--------|-----------|
| Body text | 13–16px | 400 | Line height 1.55 |
| UI labels | 10–11px | 600 | Uppercase, 0.6px letter-spacing |
| Lesson name / headings | 12–17px | 500–700 | Normal case |
| Logo "101" | 42px | 800 | Accent color, -2px tracking |
| Logo "from" | 16px | 500 | Muted, uppercase, +1px tracking |

---

## Border Radius

```
--radius:    12px   ← cards, message bubbles, overlays
--radius-sm:  8px   ← buttons, inputs, smaller elements
```

Rounded but not bubbly. 12px is the default — only go smaller for compact inline elements.

---

## Spacing

Base unit is roughly 4px. Common values used: 4, 8, 10, 12, 14, 16, 24, 32px. No exotic values. Padding on containers is typically 12–16px horizontal, 10–16px vertical.

---

## Component Patterns

### Buttons

**Primary:** Accent background (`#7c6dfa`), white text, `border-radius: 8px`, `font-weight: 600`. On hover: lighten accent to `#9180fb`. Disabled: `opacity: 0.5`.

**Ghost:** No background, muted text. On hover: text goes to full white, faint surface-2 background. Used for icon buttons and secondary actions.

### Inputs

Background: `--color-surface` or `--color-surface-2`. Border: `--color-border` at rest, `--color-accent` on focus. Radius: 8px. No box shadow — just the border color change is enough.

### Cards / Surfaces

Background: `--color-surface` (`#1a1a1a`). Border: `1px solid --color-border`. Radius: 12px. No drop shadows on dark backgrounds — they don't read. Use border instead.

### Chat bubbles (for reference — extension-specific but shows pattern thinking)

- User messages: accent purple background, white text, flat bottom-right corner (4px instead of 12px) — signals "sent"
- Assistant messages: surface background, full border, flat bottom-left corner — signals "received"
- Max width: 92% of container

---

## Motion & Interaction

**Transitions:** `0.15s ease` for color/opacity/background changes. Snappy, not laggy.

**Message entrance:** `opacity 0→1` + `translateY 6px→0`, 0.15s. Subtle — messages appear without jarring.

**Progress bar fill:** `0.4s ease` — slightly slower because it's a moment of satisfaction.

**Overlay entrance:** `scale 0.92→1` + `opacity 0→1`, 0.2s. The "lesson complete" card pops in.

**Principle:** Motion should feel responsive and confirm an action happened. Never decorative.

---

## What Carries to the Website

| Decision | Carry over? | Notes |
|----------|-------------|-------|
| Dark background (`#0f0f0f`) | Yes | Keep as primary page bg |
| Purple accent (`#7c6dfa`) | Yes | Brand color — use for CTAs, hover, key highlights |
| Logo mark hierarchy | Yes | "101" dominant, "from" muted |
| System font stack | Probably not | Consider a single geometric sans for web |
| 12px border radius | Yes | Keep for cards, buttons |
| Border-only cards (no shadow) | Yes | Works on dark bg |
| Uppercase small labels | Yes | Good for section labels, nav items |
| Snappy 0.15s transitions | Yes | Carry through all hover states |
| Compact density | Adapt | Website needs more breathing room than an extension sidebar |
