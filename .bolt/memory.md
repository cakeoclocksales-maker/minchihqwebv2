# Project memory

## Product intent & audience

- Product is "Minchi" — an app/platform for business owners (initially hospitality) that captures, organises, and surfaces business insights, with an AI assistant ("Ask Minchi").
- Marketing site (Vite + React) targets overwhelmed business owners; messaging centers on reducing the burden of ownership ("You shouldn't have to carry it all").
- Core value narrative: Capture → Check Insights → Ask Minchi; "Bring In → Organise → Get Outcomes" flow; 6-pillar ecosystem; "Business. Refreshed." tagline.

## Brand personality & voice

- Warm, empathetic, encouraging tone — speaks to the founder's emotional burden, not just features.
- Signature phrases: "Remember why you started", "More Time for What Matters", "Let's Refresh".

## Visual design & UX direction

- Long-scroll storytelling homepage modeled on a booklet narrative: hero → story → pain points → solution → ecosystem → how it works → hospitality fit → outcomes → testimonial → CTA.
- Tropical/coastal aesthetic: Sri Lanka beachfront sunset hero, ocean imagery, organic-shaped photo crops.
- Mixed light/dark sections (dark section used for the ecosystem showcase).
- Outcome cards, feature mockups, icon sets for business types, step-flow visuals.
- Key routes: `/` (narrative homepage), `/solutions/overview` (prior homepage content, linked via "Explore Solutions").

## Decisions, constraints & rationale

- Previous homepage content was preserved by moving it to `/solutions/overview` rather than deleting it.
- User explicitly wants no duplication between homepage and Solutions Overview: client logo marquee and 28-day onboarding roadmap were removed from the homepage and live only on Solutions Overview. When adding sections, check the other page first.
- Build verified passing after homepage rebuild (treat clean build as completion check before confirming "done" to the user).

## Open questions & assumptions

- Exact styling details (colors, typography, tokens) not yet captured — infer from code on next contact if styling work begins.