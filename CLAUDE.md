# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A Next.js AI documentation chatbot that uses Mixedbread Search for semantic search and Google's Gemini for LLM responses. The app indexes documentation from GitHub repos (default: Next.js docs) into a Mixedbread Store and provides a chat interface for querying the docs.

## Commands

```bash
bun install          # Install dependencies
bun dev              # Start development server
bun build            # Run ingest-docs + next build
bun lint             # Run Biome linter (biome check)
bun format           # Format code with Biome
bun ingest-docs      # Fetch docs from GitHub and upload to Mixedbread Store
```

## Architecture

### Core Flow
1. User sends message → `/app/api/chat/route.ts`
2. Chat route uses Gemini model with a `searchStore` tool
3. LLM calls `searchStoreTool` (in `lib/tools.ts`) to query Mixedbread Store
4. Results are returned to LLM which generates a response with citations

### Key Files
- `app/api/chat/route.ts` - Chat API endpoint with system prompt and LLM config
- `lib/tools.ts` - AI SDK tool definition for `searchStore` (vector search)
- `lib/mxbai.ts` - Mixedbread SDK client (server-only)
- `lib/google.ts` - Google Generative AI client (server-only)
- `env.ts` - Environment variable validation with @t3-oss/env-nextjs
- `scripts/ingest-docs.ts` - Fetches docs from GitHub and uploads to Mixedbread

### Environment Variables
Required in `.env`:
- `MXBAI_API_KEY` - Mixedbread API key (must start with `mxb_`)
- `MXBAI_STORE_ID` - Mixedbread Store ID
- `GEMINI_API_KEY` - Google Gemini API key
- `GITHUB_TOKEN` - GitHub token for API rate limits

### Tech Stack
- Next.js 16 with App Router and React 19
- Vercel AI SDK (`ai` package) for streaming chat
- Mixedbread SDK for vector search
- Google Gemini 2.5 Flash as the LLM
- Biome for linting/formatting
- Tailwind CSS v4 for styling
- Radix UI primitives for components

### Path Aliases
`@/*` maps to project root (e.g., `@/lib/tools` → `./lib/tools`)
