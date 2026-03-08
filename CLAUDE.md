# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Next.js 16 frontend (App Router) with TypeScript, Tailwind CSS v4, and better-auth for authentication (Google OAuth). Part of a fullstack bootcamp project with a separate backend API.

## Commands

- **Dev server:** `bun dev` (runs on port 3000)
- **Build:** `bun run build`
- **Lint:** `bun run lint` (ESLint with next/core-web-vitals + typescript configs)
- **Start production:** `bun start`

## Architecture

- Uses Next.js App Router (`src/app/`)
- Path alias: `@/*` maps to `./src/*`
- Auth client in `src/app/_lib/auth-client.ts` using better-auth with Google social sign-in
- Backend API expected at `NEXT_PUBLIC_API_URL` (default: `http://localhost:3333`)
- Styling: Tailwind CSS v4 via PostCSS, fonts via `next/font` (Geist family)

## Environment Variables

- `NEXT_PUBLIC_API_URL` — Backend API base URL
- `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` — Google OAuth credentials
