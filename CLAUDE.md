# From101.ai — Website

You are in the **from101-website** repo — the From101.ai marketing website. A static site whose only job is to get visitors to book a discovery call. Served via GitHub Pages at `https://luissacouto.github.io/from101-website/`. Production domain: `from101.ai` (not yet pointed here).

## Read These First

Before writing any code or copy, read:
- `Website-Spec.md` (this repo) — full implementation spec: page structure, section-by-section content direction, what's explicitly excluded and why
- `Design-System.md` (this repo) — colors, typography, logo mark, component patterns, and motion decisions
- For company strategy and messaging context, the source of truth is `from101-core` (a separate private repo). Ask the user to paste in the relevant section, or open Claude from the parent `From101/` directory to access both repos.

## What This Site Is

A pure marketing site. No e-commerce, no login, no LMS, no payments.

**One job:** Get the visitor to fill in the contact form and book a discovery call.

**Primary audience:** HR or L&D decision-makers at companies with 50–250 employees who have bought AI subscriptions (OpenAI, Anthropic, Copilot) but have low employee adoption.

**Tone:** Educators, not vendors. Confident, direct, no jargon. Two real people with 40+ years of teaching experience — let that show.

## Tech Stack

- Static site — HTML, CSS, JS only
- No framework required (vanilla is fine; Next.js acceptable if Guido prefers)
- Hosted on Guido's Hostinger server via FTP
- Domain: from101.ai

## Before the Site Goes Live — Action Required

**Contact form (Formspree):** The form is wired to Formspree but the account hasn't been created yet. Before deploying:
1. Create a free account at [formspree.io](https://formspree.io)
2. Create a new form pointed at `sacouto.luis@gmail.com`
3. Copy the endpoint URL (looks like `https://formspree.io/f/xxxx`)
4. Drop it into the form's `action` attribute in the HTML

When `hello@from101.ai` is set up, swap the destination in the Formspree dashboard — no code change needed.

---

## What the Site Does NOT Include

No pricing · No user accounts · No payments · No waitlist · No blog (yet) · No chatbot · No LMS

## Page Sections (in order)

1. Hero — problem statement + CTA to contact form
2. The Problem — why existing training fails
3. Our Solution — three-part offering (live sessions + platform + training wheels)
4. What We Teach — Tier 1 and Tier 2 courses
5. Why From101 — founder credentials, academic research, real tools not simulations
6. How It Works — the four-step process
7. Contact / CTA — the form

Full copy direction for each section is in `Website-Spec.md`.
