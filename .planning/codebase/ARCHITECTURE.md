# Architecture

**Analysis Date:** 2026-05-06

## Pattern Overview

**Overall:** Microservices with Shared Package (Monorepo-lite)

**Key Characteristics:**
- **Service-Oriented:** Functionality split into domain-specific services (`auth`, `fridge`, `recipe`).
- **Shared Contracts:** Common schemas and middleware shared via `packages/shared`.
- **Stateless Services:** JWT-based authentication allows services to be stateless (except for DB connection).
- **Frontend Gateway:** Vite dev server acts as a proxy/gateway during development to route traffic to appropriate services.

## Layers

**Frontend (Presentation):**
- Purpose: User interface and client-side logic.
- Location: `services/frontend`
- Contains: React components, pages, context providers, and API client services.
- Depends on: All backend services (via proxy).
- Used by: End users.

**API Layer (Services):**
- Purpose: Domain logic and RESTful endpoints.
- Location: `services/auth-service`, `services/fridge-service`, `services/recipe-service`
- Contains: Express routes, business logic, and external integrations (OpenAI).
- Depends on: `packages/shared`, MongoDB, External APIs.
- Used by: Frontend.

**Data Layer (Persistence):**
- Purpose: Permanent storage of user data, fridge items, and recipes.
- Location: MongoDB (infrastructure) + `src/models` in each service.
- Contains: Mongoose schemas and models.
- Depends on: MongoDB.
- Used by: API Services.

**Shared Layer (Utilities & Contracts):**
- Purpose: Enforce consistency across services and frontend.
- Location: `packages/shared`
- Contains: Zod schemas, TypeScript interfaces, and shared Express middleware.
- Depends on: `jsonwebtoken`, `zod`.
- Used by: All backend services, potentially frontend (types).

## Data Flow

**Standard API Request:**

1. Frontend initiates a request via `services/frontend/src/services/api.ts` (Axios).
2. Vite Proxy (`services/frontend/vite.config.ts`) routes the request based on prefix (e.g., `/api/auth` -> `auth-service:3001`).
3. Service entry point (`services/*/src/index.ts`) receives the request.
4. `authMiddleware` (from `@ingredio/shared`) validates the JWT from headers.
5. Domain-specific route (`src/routes/*`) processes the request using Mongoose models.
6. Response is returned through the stack to the React component.

**AI Recipe Generation:**

1. User selects ingredients in the Fridge page.
2. Frontend calls `recipe-service` with ingredient list.
3. `recipe-service` calls `services/recipe-service/src/services/openai.ts`.
4. OpenAI returns a structured recipe.
5. `recipe-service` returns the recipe to the frontend for display.

**State Management:**
- **Server State:** Handled by MongoDB and fetched as needed.
- **Auth State:** Managed via `services/frontend/src/context/AuthContext.tsx` and persisted in `localStorage`.
- **UI State:** Handled by React `useState` and `useMemo` within components.

## Key Abstractions

**Auth Middleware:**
- Purpose: Standardized JWT verification across all services.
- Examples: `packages/shared/src/middleware/auth.ts`
- Pattern: Higher-order function returning Express middleware.

**Shared Schemas:**
- Purpose: Single source of truth for data validation.
- Examples: `packages/shared/src/schemas/auth.ts`, `packages/shared/src/schemas/fridge.ts`
- Pattern: Zod schemas for runtime validation and TS type inference.

**Service Clients:**
- Purpose: Abstracting API calls on the frontend.
- Examples: `services/frontend/src/services/fridge.service.ts`
- Pattern: Singleton objects with async methods.

## Entry Points

**Frontend Entry:**
- Location: `services/frontend/src/main.tsx`
- Triggers: Browser page load.
- Responsibilities: Mount React app, provide Context.

**Service Entry Points:**
- Location: `services/auth-service/src/index.ts`, `services/fridge-service/src/index.ts`, `services/recipe-service/src/index.ts`
- Triggers: Docker container start / Process execution.
- Responsibilities: Connect to DB, configure middleware, mount routes, start HTTP server.

## Error Handling

**Strategy:** Fail-fast with descriptive error messages and consistent HTTP status codes.

**Patterns:**
- **Backend:** `try-catch` blocks in routes returning JSON errors `{ error: string }`.
- **Frontend:** Axios interceptors in `services/frontend/src/services/api.ts` handle `401 Unauthorized` globally by logging out the user.

## Cross-Cutting Concerns

**Logging:** Standard `console.log` and `console.error` (to be improved).
**Validation:** Zod schemas in `packages/shared`.
**Authentication:** JWT-based, verified via shared middleware.

---

*Architecture analysis: 2026-05-06*
