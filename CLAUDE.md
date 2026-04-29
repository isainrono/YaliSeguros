# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Yali Seguros is a single-page static HTML landing site for an independent insurance consultancy targeting high-net-worth families and SMEs in the Spanish market.

## Stack

- **Single file**: `indexy.html` — no build step, no bundler, no package manager.
- **Tailwind CSS**: loaded via CDN (`cdn.tailwindcss.com`). Config is inline in a `<script id="tailwind-config">` block.
- **Fonts**: Google Fonts (Noto Serif, Work Sans) and Material Symbols Outlined via CDN.
- No JavaScript logic beyond Tailwind config; the page is purely presentational.

## Design System

All colors, border radii, spacing, and font scales are defined in the inline Tailwind config — do not use arbitrary Tailwind values or hardcoded hex colors in HTML; use the named tokens instead (e.g., `text-primary`, `bg-secondary`, `font-headline-lg`).

Key color roles:
- `primary` / `primary-container` — navy blues (`#002045`, `#1a365d`)
- `secondary` / `secondary-container` — gold tones (`#775a19`, `#fed488`)
- `surface` variants — off-white backgrounds
- `error` / `error-container` — red tones used for problem-highlight cards

Font scale tokens: `font-headline-xl`, `font-headline-lg`, `font-headline-md`, `font-body-lg`, `font-body-md`, `font-label-bold`, `font-button`.

## Running Locally

Open `indexy.html` directly in a browser — no server required.
