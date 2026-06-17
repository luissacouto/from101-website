# From101.ai — Website

This is the **from101-website** repo — the From101.ai marketing website. A static site whose only job is to get visitors to book a discovery call.

- **Live (GitHub Pages):** `https://luissacouto.github.io/from101-website/`
- **Production domain:** `from101.ai` (not yet pointed here)

---

## The Three-Repo Structure

| Repo | Visibility | Purpose |
|---|---|---|
| `from101-core` | Private | Strategy, product specs, course design, conversation history |
| `from101-mvp` | Private | Chrome extension + Python backend |
| `from101-website` | **Public** | This repo — marketing site only |

**Workflow:** Specs and copy decisions are drafted in `from101-core`. Once agreed, they are moved here and implemented. Open a Claude session in `from101-website` to work on the site. Open a Claude session in `from101-core` to work on strategy or copy — it can fetch the current site via raw GitHub URLs.

---

## Read These First

Before writing any code or copy, read:
- `Website-Spec.md` (this repo) — full implementation spec: page structure, section-by-section content direction, what's explicitly excluded and why
- `Design-System.md` (this repo) — colors, typography, logo mark, component patterns, and motion decisions

For company strategy and messaging context, the source of truth is `from101-core` (private). Ask the user to paste in the relevant section if needed.

---

## What This Site Is

A pure marketing site. No e-commerce, no login, no LMS, no payments.

**One job:** Get the visitor to fill in the contact form and book a discovery call.

**Primary audience:** HR or L&D decision-makers at companies with 50–250 employees who have bought AI subscriptions (OpenAI, Anthropic, Copilot) but have low employee adoption.

**Tone:** Educators, not vendors. Confident, direct, no jargon. Two real people with 40+ years of teaching experience — let that show.

---

## Tech Stack

- Static site — HTML, CSS, JS only
- No framework (vanilla)
- Hosted on Guido's Hostinger server via FTP (production); GitHub Pages for previews and inner-circle sharing

---

## Contact Form

The form uses [Formspree](https://formspree.io). The endpoint is already wired into the `action` attribute in `index.html`. To change the destination email, update it in the Formspree dashboard — no code change needed.

---

## What the Site Does NOT Include

No pricing · No user accounts · No payments · No waitlist · No blog (yet) · No chatbot · No LMS

---

## Page Sections (in order)

1. Hero — problem statement + CTA to contact form
2. The Problem — why existing training fails
3. Our Solution — three-part offering (live sessions + platform + training wheels)
4. What We Teach — three program tiers
5. The Platform — browser extension mockup and feature callouts
6. Why From101 — founder credentials, academic research, real tools not simulations
7. How It Works — the four-step process
8. Contact / CTA — the form

Full copy direction for each section is in `Website-Spec.md`.
