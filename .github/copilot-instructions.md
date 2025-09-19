# Copilot Instructions for onchain-miniapps

## Project Overview
This is a Next.js 13+ app using the App Router (`app/`), TypeScript, and pnpm for package management. The project focuses on onchain score checking and leaderboard display, with Farcaster integration and custom UI components.

## Architecture & Key Patterns
- **App Router**: All routes are under `app/`. API routes use serverless functions (e.g., `app/api/frame/route.tsx`).
- **Components**: UI is modularized in `components/`, with reusable primitives in `components/ui/` (e.g., `button.tsx`, `card.tsx`).
- **Hooks**: Custom React hooks are in `hooks/` (e.g., `use-toast.ts`, `use-mobile.ts`).
- **Lib**: Utility and SDK logic lives in `lib/` (e.g., `farcaster-sdk.ts` for Farcaster integration).
- **Styles**: Global styles in `styles/globals.css` and `app/globals.css`.

## Developer Workflows
- **Install dependencies**: `pnpm install`
- **Run dev server**: `pnpm dev` (Next.js)
- **Build**: `pnpm build`
- **Lint**: `pnpm lint`
- **Format**: `pnpm format`
- **No explicit test setup detected**: Add tests in `__tests__/` or similar if needed.

## Project-Specific Conventions
- **API routes**: Use `NextRequest` and `NextResponse` from `next/server`. Return HTML or JSON as needed.
- **Frame endpoints**: `app/api/frame/route.tsx` generates HTML with Farcaster frame meta tags and dynamic image URLs.
- **Component structure**: Prefer functional components, colocate styles if needed, and use UI primitives for consistency.
- **TypeScript**: Strict typing is enforced; always annotate props and API params.
- **Environment variables**: Not detected, but use `.env.local` for secrets if needed.

## Integration Points
- **Farcaster**: SDK logic in `lib/farcaster-sdk.ts`.
- **Frame images**: Served via `app/api/frame/image/route.tsx`.
- **Leaderboard**: UI in `components/leaderboard.tsx`.

## Examples
- **API route pattern**:
  ```ts
  import { type NextRequest, NextResponse } from "next/server"
  export async function GET(request: NextRequest) { /* ... */ }
  ```
- **Component pattern**:
  ```tsx
  export function Leaderboard() { /* ... */ }
  ```

## Key Files & Directories
- `app/api/frame/route.tsx`: Farcaster frame HTML endpoint
- `app/api/frame/image/route.tsx`: Dynamic image API for frames
- `components/leaderboard.tsx`: Leaderboard UI
- `lib/farcaster-sdk.ts`: Farcaster integration
- `components/ui/`: UI primitives

## Additional Notes
- Use pnpm for all package management commands.
- Follow Next.js App Router conventions for routing and API endpoints.
- Use TypeScript throughout; avoid any usage.
- No legacy pages/ directory detected.

---

For questions or unclear conventions, review the referenced files or ask for clarification.
