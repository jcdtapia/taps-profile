# AGENTS.md

## Overview
Personal frontend developer portfolio built with Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Commands
- `npm run dev` — Start local dev server
- `npm run lint` — Run ESLint
- `npm run typecheck` — Run `tsc --noEmit`
- `npm run build` — Production build check (run before finishing major UI changes)

## Architecture
- `src/app/` — Next.js routes and layouts
- `src/components/ui/` — Reusable, stateless UI primitives
- `src/components/sections/` — Page-level portfolio sections (Hero, Projects, Experience)
- `src/data/` — Typed TypeScript objects holding portfolio content

## Coding & UI Rules
- Use TypeScript strict mode; avoid `any`.
- Prefer Server Components by default; add `'use client'` only when hooks or browser APIs are required.
- Maintain WCAG AA contrast and ensure all interactive elements support keyboard navigation and `prefers-reduced-motion`.
- Keep portfolio copy and project data inside `src/data/` rather than hardcoding text inside JSX components.

## Guardrails
- Do not modify `next.config.ts` or deployment workflows unless explicitly requested.
- Do not add new third-party UI libraries without asking first.
