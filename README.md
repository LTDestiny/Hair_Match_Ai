# HairMatch AI

Web MVP for AI-powered hairstyle recommendations.

## Quick Start

```bash
npm install -g pnpm@9.15.5
pnpm install
pnpm dev
```

The web app works in demo mode without Supabase keys. Add `apps/web/.env.local` using `.env.example` values to connect real Supabase services.

## Useful Commands

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

## Supabase

Install the Supabase CLI separately before running local database/functions:

```bash
npm install -g supabase
supabase start
supabase db push
supabase functions serve analyze-face
```
