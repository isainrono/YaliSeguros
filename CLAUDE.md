# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

AsesoriaNM is a React/Vite website for an experienced insurance advisor who helps families, individuals, self-employed professionals, and businesses understand and compare insurance options. It is not presented as an independent brokerage. Read the repository-root `AGENTS.md` first; it is the authoritative project guide.

## Stack

- **Main application**: React 18 and Vite, under `src/`.
- **Tailwind CSS**: built through PostCSS using `tailwind.config.js`.
- **Fonts**: Google Fonts (Noto Serif, Work Sans) and Material Symbols Outlined via CDN.
- `indexy.html` is a legacy static mockup, not the main application source.

## Design System

All colors, border radii, spacing, and font scales are defined in the inline Tailwind config — do not use arbitrary Tailwind values or hardcoded hex colors in HTML; use the named tokens instead (e.g., `text-primary`, `bg-secondary`, `font-headline-lg`).

Key color roles:
- `primary` / `primary-container` — navy blues (`#002045`, `#1a365d`)
- `secondary` / `secondary-container` — gold tones (`#775a19`, `#fed488`)
- `surface` variants — off-white backgrounds
- `error` / `error-container` — red tones used for problem-highlight cards

Font scale tokens: `font-headline-xl`, `font-headline-lg`, `font-headline-md`, `font-body-lg`, `font-body-md`, `font-label-bold`, `font-button`.

## Running Locally

Run `npm install` and `npm run dev`. Use `npm run build` to verify changes.
