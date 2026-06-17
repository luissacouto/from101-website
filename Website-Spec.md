# From101.ai — Website Spec

*Implementation document. Last updated June 2026.*

---

## Purpose

Pure marketing site. One job: get the visitor to book a discovery call.

No e-commerce, no user accounts, no LMS, no payments, no login. A developer should be able to read this document and know exactly what to build.

---

## Tech Stack

| Layer | Choice | Notes |
|---|---|---|
| Site type | Static (HTML, CSS, JS) | No backend needed for marketing site |
| Hosting | Guido's Hostinger server | Upload via FTP |
| Alternative | Vercel + Next.js | If Hostinger proves limiting |
| Version control | GitHub repo | Luis creates, invites Guido |
| Backend (platform, not site) | Vercel or Railway | Separate deployment, separate repo |

---

## Page Structure

Single-page site (or minimal multi-page). Sections in order:

### 1. Hero
**Goal:** Immediately communicate who this is for and what the hook is.

**Content:**
- Headline: Address the problem directly — companies have AI subscriptions, employees aren't using them
- Sub-headline: From101 combines live expert training with hands-on guided practice in real AI tools
- CTA button: "Book a discovery call" → scrolls to or links to contact form
- Optional: One clean visual or short demo clip of the extension in action

**Copy direction:** Confident, direct. No jargon, no buzzwords. Speak to an HR or L&D person who is frustrated that the $50k/year Copilot license is sitting unused.

---

### 2. The Problem
**Goal:** Make the visitor feel understood before pitching a solution.

**Content:**
- "You've invested in AI tools. Your team isn't using them." (or equivalent)
- Two short columns or bullets: why self-guided platforms fail, why one-off live training fails
- Frame: "Here's what's been missing" — not "our competitors are bad"

---

### 3. Our Solution
**Goal:** Explain the three-part offering simply and concretely.

**Content:**
- Live expert sessions (weekly, 60 min, 4 weeks)
- Hands-on platform (guides employees through real AI tools, not simulations)
- Ongoing support (training wheels that come off as confidence grows)
- One sentence on the design philosophy: scaffolded, real tools, not simulated environments

---

### 4. What We Teach
**Goal:** Give enough specificity that the visitor understands what employees will actually learn.

**Content (two tiers, described plainly):**
- **For every employee:** Getting real value from the AI tools they already have — ChatGPT, Claude, Copilot. No technical background needed.
- **For employees who want to go further:** Using AI to build custom tools and automate workflows — without writing code.

Do not describe Tier 3 (technical-for-technical). It's not our audience.

---

### 5. Why From101
**Goal:** Establish trust and differentiation. This is the proof section.

**Content:**
- Two university professors with 40+ combined years of teaching experience
- We understand how people actually learn — not just what tools can do
- Our platform works with real AI tools, not sandboxed simulations
- Independent academic research on AI literacy informs our curriculum design (cite papers without linking to QU or positioning as company research)
- Short founder bios (photos, names, one-line credentials — professor + entrepreneur, not just one or the other)
- **Note on Luis:** Use a placeholder name for Luis until his green card is issued (all bio content is true — background, role, credentials — just swap the name). Update to his real name once he can appear publicly. Guido appears under his real name.

**Tone:** Educators, not vendors. Warm but authoritative.

---

### 6. How It Works
**Goal:** Reduce uncertainty about what buying actually looks like.

**Content (simple steps):**
1. We talk — discovery call to understand your team and goals
2. We design — tailored course for your context, cohort size, and tools
3. We deliver — four weekly live sessions + platform access throughout
4. Your team keeps improving — optional ongoing access after the course

**No pricing here.** Just process.

---

### 7. Contact / CTA
**Goal:** Get the form filled in.

**Content:**
- Short form: Name, company, email, "What's your biggest AI adoption challenge?" (optional)
- CTA copy: "Let's talk about your team" or "Book a 20-minute call"
- No calendly embed required (Guido follows up manually is fine for now)
- Reassurance line: "No pitch deck. Just a conversation."
- **Form submission:** Use [Formspree](https://formspree.io) — static-site friendly, no backend needed. Current destination: `sacouto.luis@gmail.com`. Future: swap to `hello@from101.ai` once email is set up (one-line change in the Formspree dashboard, no code change needed).

---

## What the Website Explicitly Does NOT Include

| Excluded | Reason |
|---|---|
| Pricing | Anchors negotiation; custom quotes per client |
| Detailed curriculum | Sales conversation handles this; keeps site clean |
| User login / registration | Not needed for marketing site |
| Payment processing | No e-commerce at this stage |
| Waitlist / newsletter signup | B2B doesn't need it; leads come from LinkedIn |
| Blog | Nice to have later, not now |
| Community forum / chat | Not relevant for B2B |
| LMS functionality | Separate system, separate concern |
| Chatbot | Impersonal; founders prefer real conversations |
| Demo video embed | Nice to have — build if time allows, but not required for v1 |

---

## Design Direction

- Clean, professional, not academic
- Not corporate-generic — this is two real people, let that show
- Mobile-responsive (some HR people will check on phone)
- Fast-loading (static site should be trivially fast)
- Minimal JS — no heavy frameworks needed for a five-section marketing page
- Colour/typography: defined in `Design-System.md` (this folder) — dark theme, purple accent `#7c6dfa`, system font stack, 12px border radius. Guido may refine further.

---

## Domain & Hosting

- Primary domain: **from101.ai**
- from101.com is for sale at $995 — acquire after first revenue, then redirect to from101.ai or swap primary
- SSL via Hostinger (standard on their plans)
- No subdomain needed for v1 (platform lives elsewhere when built)

---

## V1 Launch Checklist

- [ ] GitHub repo created, Guido added
- [ ] All 7 sections drafted (copy by Luis, design by Guido)
- [ ] Contact form working (email delivery confirmed)
- [ ] Mobile layout tested
- [ ] Deployed to Hostinger via FTP
- [ ] from101.ai DNS pointing correctly
- [ ] From101 LinkedIn company page live (Guido)
- [ ] LinkedIn profiles updated with "Co-Founder, From101"

---

## Future Additions (Not V1)

- Demo video of platform in action
- Case study section (after first successful cohort)
- Blog / thought leadership (after research papers published)
- Pricing page (only if moving toward self-serve B2C)
- Payment integration (only if open cohorts scale)
