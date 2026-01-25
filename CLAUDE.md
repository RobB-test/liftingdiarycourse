# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` - Start development server (http://localhost:3000)
- `npm run build` - Build for production
- `npm run lint` - Run ESLint

## Architecture

This is a Next.js 16 project using the App Router with React 19, TypeScript, and Tailwind CSS 4.

**Key directories:**
- `app/` - App Router pages and layouts (uses file-based routing)

**Path alias:** `@/*` maps to the project root (e.g., `@/app/page.tsx`)

**Styling:** Tailwind CSS 4 via PostCSS plugin. Global styles in `app/globals.css`.

**Fonts:** Geist and Geist Mono loaded via `next/font/google`, exposed as CSS variables `--font-geist-sans` and `--font-geist-mono`.
