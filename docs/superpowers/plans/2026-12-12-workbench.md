# Workbench Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the portfolio into an illustrated interactive workstation with a complete text directory.

**Architecture:** Retain the single React document and typed project data. Share native fragment destinations between desk and directory and isolate decoration from controls.

**Tech Stack:** Vite, React, TypeScript, CSS, Motion, pnpm, headless Chromium.

**Spec:** docs/superpowers/specs/2026-12-12-workbench-design.md

## Global Constraints
- Keep existing anchors, public paths, CV, structured data and GitHub Pages support.
- Local assets, reduced motion, keyboard access and 44px touch targets. No backend or credentials.

## Review Focus
- Narrow windows must provide a complete directory without crowded labels.
- Saved night preference must select matching art on reload.
- Direct fragments must focus the right article after fonts load.
- Store downtime must preserve usable dialogs and examples.
- Keyboard users need a path back from a modal and a compact menu.

### Task 1: Desk
- [ ] In src/structure.test.ts assert the new order, mint default and two art files. Run corepack pnpm test and confirm the old order fails.
- [ ] In src/App.tsx, src/sections/Hero.tsx and hero.css give Hero a theme prop and link three named objects to #project- targets. Store transparent art under public/desk.
- [ ] Update src/components/Nav.tsx, nav.css, src/styles, src/hooks/useTheme.ts and index.html for local typography, a floppy icon, day default and night preference.
- [ ] Check theme after reload, compact menu Escape and label alignment in Chromium. Commit the desk.

### Task 2: Directory and stories
- [ ] Assert the directory links to the API section and project fragments in src/structure.test.ts. Run node --experimental-strip-types src/structure.test.ts to observe the missing API link.
- [ ] Rewrite src/sections/Projects.tsx and projects.css around the shared slugs, original report, Trackr gallery and infrastructure diagrams. Use native links back to #projects.
- [ ] Verify all five destinations, direct load focus and 320px access. Commit the directory.

### Task 3: Remaining page and delivery
- [ ] Verify the existing grid lacks a compact list. Replace it in src/sections/apis and restyle src/sections/Apis.tsx while retaining dialog and filter behavior.
- [ ] Update Stack, Capabilities, Experience, Contact and Footer components and styles for static tool groups, dated work and direct contact. Refresh README and scripts/og-card.html and generate public/og.png.
- [ ] Run corepack pnpm run lint, corepack pnpm test and corepack pnpm run build. Require all four test scripts and compilation to pass.
- [ ] Preview dist and verify layout through desktop and phone widths, CV, gallery, simulated live data, failed fetch, modal focus and no-script content. Commit verified changes.
