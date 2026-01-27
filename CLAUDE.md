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

## Authentication

Uses Clerk (`@clerk/nextjs`) for authentication.

**Key files:**
- `proxy.ts` - Clerk middleware using `clerkMiddleware()` from `@clerk/nextjs/server`
- `app/layout.tsx` - Wraps app with `<ClerkProvider>`, includes auth UI components in header

**Environment variables** (in `.env.local`):
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
- `CLERK_SECRET_KEY`

**Clerk components:** `<SignInButton>`, `<SignUpButton>`, `<UserButton>`, `<SignedIn>`, `<SignedOut>`

**Server-side auth:** Use `auth()` from `@clerk/nextjs/server` with async/await.
