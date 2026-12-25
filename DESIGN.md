# NomadScholar Design Direction

## Purpose

NomadScholar presents global opportunities and preparation tracks as a clear travel and readiness journey. The interface should feel organised and warm, not like a passport emulator or a generic dashboard.

## Visual language

- Primary navy `#0F2942` is used for headers and primary actions.
- Sky `#2563EB` represents Technology.
- Teal `#0D9488` represents Language.
- Amber `#D97706` represents Leadership and rewards.
- Amber text uses `#B45309` on light surfaces for accessible contrast.
- Paper `#F8FAFC` is the page background.
- Surface is `#FFFFFF` with a `#E2E8F0` border.
- Primary text is `#0F172A`; secondary text is `#475569`.

Use the existing Tailwind tokens rather than ad-hoc hex values. Keep card, control, and stamp radii consistent.

## Typography

- Plus Jakarta Sans: headings and short product labels.
- Inter: body copy, forms, navigation, and explanations.
- JetBrains Mono: dossier numbers, XP, country codes, and percentages.
- Fonts use `font-display: swap`, with system fallbacks.

## Tone of copy

- Write in clear, short sentences for students aged 15–18.
- Prefer direct instructions over promotional language.
- Label every fictional opportunity, estimate, and statistic as "contoh" or "sample".
- Do not present Culture Coach as AI.
- Avoid exaggerated claims, invented test scores, and fake urgency.

## Key components

- Opportunity cards show country, opportunity type, and three track categories.
- Track cards show difficulty, duration, XP, and completion or recommendation status.
- Country maps offer keyboard-accessible buttons beside the visual map.
- Progress bars and readiness rings indicate progress visually and accessibly.
- Visa Stamps use small, legible labels and category colours.
- Culture Coach feedback combines icon, text, and explanation rather than colour alone.

## Interaction rules

- All buttons and links must perform a real action.
- Keep touch targets at least 44 by 44 pixels.
- Use visible focus states and skip navigation.
- Use `aria-pressed` for toggle filters and `aria-live="polite"` for results and toasts.
- Prevent horizontal overflow from 360px to 1440px.
- Disable animations when `prefers-reduced-motion` is active.
- Keep state changes immediate and explain the result in plain language.

## Anti-slop rules

- No purple-blue gradients.
- No glassmorphism, glow effects, or decorative glass panels.
- No emoji used as interface icons.
- No generic “revolutionary”, “next-gen”, “seamless”, or “AI-powered” copy.
- No invented social proof or audience numbers.
- No oversized text that reduces the clarity of practical information.
