# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with
code in this repository.

## Development Commands

- `pnpm dev` - Start development server
- `pnpm build` - Build production bundle
- `pnpm lint` - Run ESLint
- `pnpm format` - Format code with Prettier

## Architecture Overview

This is a Next.js 16+ frontend boilerplate with Gitea OAuth authentication,
using React 19 with the React Compiler enabled.

### Authentication System

Multi-layer architecture:

1. **Global State (Zustand)**: `src/lib/auth/store.ts` - Vanilla store managing
   accessToken and refreshToken
2. **React Context**: `src/lib/auth/context.tsx` - React wrapper providing
   `AuthProvider` and `useAuth()` hook
3. **Cookie Management**: `src/lib/auth/index.ts` - Server actions for
   Base64-encoded cookie storage with `react.cache()` optimization
4. **Axios Integration**: `src/lib/axios/index.ts` - Auto token injection for
   `gitea` instance

### Data Fetching

- **TanStack Query** with custom `defaultQueryFn` in
  `src/lib/query/default-query-fn.ts`
- **Query Key Pattern**: `[['instance', 'endpoint', params?]]`
  - `queryKey[0][0]` = Instance identifier ('api' | 'gitea')
  - `queryKey[0][1]` = Endpoint path
  - `queryKey[0][2]` = Optional query parameters
- **Extensible**: Add instances by extending `AppQueryInstance` type in
  `src/lib/query/type.ts`
- **Query Factories**: Use `src/lib/queries/gitea.ts` pattern for typed query
  options (e.g., `giteaQueries.repos.search()`, `giteaQueries.repos.pulls()`)

### Directory Structure

- `src/app/(auth)/` - Public auth routes (sign-in, OAuth callback)
- `src/app/(panel)/` - Protected routes requiring authentication
- `src/lib/` - Core utilities (auth, axios, query, utils)
- `src/lib/queries/` - Query option factories for TanStack Query
- `src/types/` - Shared TypeScript types
- `src/types/gitea/` - Gitea API response types
- `src/configs/` - Configuration files
- `src/components/ui/` - Reusable UI components (shadcn/ui pattern with CVA)

### Key Patterns

1. **Authentication Flow**: Gitea OAuth → Code exchange → Cookie storage → Token
   auto-injection on requests
2. **Route Protection**: Panel layout checks auth cookie, redirects to
   `/sign-in` if missing
3. **Server/Client Split**: Panel layout is server component (auth check),
   `Providers` is client component (context + query)
4. **State Management**: Zustand for auth (global), TanStack Query for server
   state

### Component Conventions

- Use `-components/` subdirectories for route-specific components
- Route groups with parentheses: `(auth)`, `(panel)`

### Import Conventions

- **Path Alias**: Use `~/` for imports from `src/` (e.g.,
  `import { authConfig } from '~/configs/auth'`)
- **Type Imports**: Use separate type imports - enforced by ESLint
  (`import type { Foo } from '...'`)
- **Import Order** (enforced): type → builtin → object → external → internal
  (`~/`) → parent → sibling → index
- **JSX Props**: Sort alphabetically, callbacks last, shorthand first

### Gitea API

- **Swagger Definition**: `gitea.swagger.v1.json` (v1.25.1) - Full API spec
- **Types Location**: `src/types/gitea/` - Define types matching Gitea API
  responses (Repository, PullRequest, etc.)
- **Endpoints Used**: `/repos/search`, `/repos/{owner}/{repo}/pulls`

### Environment Variables

- `NEXT_PUBLIC_API_URL` - API base URL (defaults to /api/v1)
- `AUTH_COOKIES_NAME` - Auth cookie name (defaults to 'auth_token')
- `AUTH_GITEA_CLIENT_ID` - Gitea OAuth client ID
- `AUTH_GITEA_CLIENT_SECRET` - Gitea OAuth client secret
- `AUTH_GITEA_URL` - Gitea base URL
- `AUTH_URL` - Application URL for OAuth redirect

### API Proxy

Next.js rewrites `/api/gitea/*` to `https://git.gamatecha.com/api/v1/*`
(configured in `next.config.ts`)
