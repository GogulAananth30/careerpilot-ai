# CareerPilot AI Agent Instructions

## Project purpose and architecture

CareerPilot AI is a Next.js dashboard prototype for placement preparation. It includes profile management, resume analysis, job matching, skill-gap analysis, career recommendations, and interview preparation views.

The app uses the Next.js App Router. Route entry points live in `app/`, reusable feature UI lives in `components/`, shared sample data lives in `lib/`, and static assets live in `public/`. Many interactions are currently client-side prototype behavior; do not present sample output as real AI or backend functionality.

## Technology stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- pnpm for dependency and script management
- shadcn-style UI primitives and Radix/Base UI components
- Recharts for charts
- Lucide React for icons

## Working rules

- Inspect the existing implementation and nearby call sites before modifying code.
- Preserve existing conventions, abstractions, and component ownership.
- Do not redesign completed pages or replace established patterns unnecessarily.
- Modify only files required for the requested task.
- Do not overwrite existing user changes or revert unrelated work.
- Do not commit or push unless the user explicitly approves it.
- Report exact changed files and every test or check actually performed. Never claim a check passed unless it was executed.

## Coding conventions

- Prefer small, focused changes with explicit types and clear names.
- TypeScript strictness is required; avoid `any`, unsafe casts, and untyped object shapes.
- Preserve existing semicolon style and formatting conventions in touched files.
- Use workspace aliases such as `@/` for imports when appropriate.
- Keep server/client boundaries intentional and add `'use client'` only where browser APIs or React state are required.
- Reuse existing components from `components/ui/` and feature folders before creating new primitives.
- Extract repeated logic only when it removes meaningful duplication.
- Keep feature samples and demo values in `lib/`; do not fabricate production records or claims inside components.

## Design, accessibility, and responsive behavior

- Reuse the existing Tailwind theme, shadcn-style primitives, typography, colors, spacing, and component patterns.
- Do not introduce a new visual system or redesign completed screens.
- Support keyboard operation and visible focus states.
- Use semantic HTML and explicit labels for form controls.
- Associate labels with controls using stable `id`/`htmlFor` pairs; do not wrap multiple interactive controls in one label.
- Use appropriate live regions and roles for feedback.
- Preserve sufficient text contrast and do not rely on color alone to communicate state.
- Include meaningful alternative text for informative images and mark decorative icons as hidden.
- Build layouts that remain usable across mobile, tablet, and desktop widths.

## Data and AI behavior

- Never fabricate data sources, scores, matches, recommendations, or backend responses.
- Clearly label sample, mock, prototype, or demonstration data.
- Do not imply that deterministic demo logic or placeholder state is a real AI model, live analysis, or external API integration.
- Preserve prototype disclosures and avoid presenting unverified results as facts.

## Dependencies

- Use pnpm for adding, removing, and updating dependencies.
- Add dependencies only when required for the implementation.
- Use existing libraries and utilities before introducing another package.
- Avoid changes to `package.json` or `pnpm-lock.yaml` unless the requested work requires them.

## Validation

- Run the narrowest relevant test or check after a substantive edit.
- For repository setup changes, run the TypeScript check, configured lint check, and `git diff --check`.
- When tests are available, cover the behavior touched by the change and run the exact command.
- Inspect the final diff and report exact modified, created, and protected files.

## Git safety

- Never revert or rewrite existing uncommitted changes.
- Leave user-owned or protected files unchanged unless explicitly requested and approved.
- Do not create commits or branches unless explicitly requested.
- Do not push commits or modify remotes without explicit approval.
