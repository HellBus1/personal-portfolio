---
name: about-page-guideline
description: Section hierarchy, grounded Experience highlight, engineering focus, aligned skills, and direct contact standards for AboutPage.
---

# AboutPage Design Guidelines

## 1. Section Sequence & Visual Rhythm
The About page uses a focused max container width (`max-w-4xl`) with `space-y-14 md:space-y-16`, an accessible breadcrumb landmark (`aria-label="Breadcrumb"`), and distinct section treatments so the page avoids repeating uniform card grids:
1. **OverviewSection** — Grounded bio (`3+ years`, PT. SMBC Indonesia, dual-audience positioning), primary canonical LinkedIn CTA, jump link to `#contact`, guarded resume slot (`RESUME_PDF_PATH` in `@/constants/contact`), and crisp portrait frame (no blurred gradient halo, no `scale-105` hover zoom).
2. **ExperienceSection** — Single grounded editorial card for PT. SMBC Indonesia (`2023 – Present · 3+ years`, Jakarta) with concrete contributions and stack pills (never a single-item vertical timeline rail or glowing node).
3. **EngineeringFocusSection** — Numbered, ruled editorial list (`01`–`03`) covering Backend & Payment Systems, Full-Stack Web Applications, and Pragmatic Mobile & Developer Tooling (no generic "What Drives Me" / sparkle / heart principle filler).
4. **SkillsSection** — Accurate 2-column capability matrix (Backend & Data, Frontend & Web, Mobile Development, Tooling & Delivery) aligned with shipped **Projects** and **Articles**.
5. **ContactSection** (`id="contact"`) — Direct email block (`hello@mattrmost.com`) with one-click `CopyEmailButton` (paired with direct `mailto:` link via `trailingAction` so live status feedback causes zero layout shift), response time/timezone note, and direct channel rows (LinkedIn, GitHub).

## 2. Copy & Domain Rules
- Keep copy grounded in real shipped facts (`PT. SMBC Indonesia`, `3+ years`, real stacks, real Flagship Projects and Articles).
- Use canonical `GLOSSARY.md` terms (**Project**, **Flagship Project**, **Case Study**, **Article**).
- Never link to `/resume.pdf` unless a real file is published at `public/resume.pdf` and wired through `RESUME_PDF_PATH`.

## 3. Direct Contact & Color Rules
- Never use a `mailto:`-hack `<form>` or hardcoded social hex colors (`#0a66c2`, `#e1306c`).
- Read canonical email and social URLs from `@/constants/contact` (including `https://www.linkedin.com/in/syubban-fakhriya/` and `https://github.com/HellBus1`).
- Use `@/components/CopyEmailButton/CopyEmailButton` so clipboard copy announces accessible confirmation/failure feedback via an external `role="status"` live region.
