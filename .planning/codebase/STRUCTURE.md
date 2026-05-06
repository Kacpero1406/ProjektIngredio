# Codebase Structure

**Analysis Date:** 2026-05-06

## Directory Layout

```
ingredio/
├── .planning/                  # Project planning, tracking and design docs
├── packages/                   # Shared libraries/packages in the monorepo
│   └── shared/                 # Zod schemas, interfaces, shared Express middlewares
├── services/                   # Backend microservices and frontend app
│   ├── auth-service/           # User authentication microservice (Express)
│   ├── fridge-service/         # Inventory management microservice (Express)
│   ├── frontend/               # User interface (Vite/React)
│   └── recipe-service/         # AI generation microservice (Express)
├── docker-compose.yml          # Container orchestration for local dev
└── package.json                # Root workspace configuration
```

## Directory Purposes

**`packages/shared`:**
- Purpose: Code reused across multiple microservices and the frontend.
- Contains: Typescript schemas (Zod), shared Express middlewares.
- Key files: `packages/shared/src/index.ts`, `packages/shared/src/schemas/recipe.ts`

**`services/frontend`:**
- Purpose: The main client-facing web application.
- Contains: React components, pages, context, and service wrappers (Axios).
- Key files: `services/frontend/src/App.tsx`, `services/frontend/src/main.tsx`

**`services/*-service` (Backend Services):**
- Purpose: API endpoints for specific domains (auth, fridge, recipe).
- Contains: Express routes, Mongoose models, and service logic.
- Key files: `services/*/src/index.ts`, `services/*/src/routes/*.ts`

## Key File Locations

**Entry Points:**
- `services/frontend/src/main.tsx`: React frontend entry point.
- `services/auth-service/src/index.ts`: Auth API server entry point.
- `services/fridge-service/src/index.ts`: Fridge API server entry point.
- `services/recipe-service/src/index.ts`: Recipe API server entry point.

**Configuration:**
- `package.json` (Root): Defines NPM workspaces configuration.
- `docker-compose.yml`: Defines networking, ports, and environment variables for all services.
- `services/frontend/vite.config.ts`: Vite bundler configuration.

**Core Logic:**
- `services/recipe-service/src/services/openai.ts`: Core AI integration logic for recipe generation.
- `services/fridge-service/src/routes/fridge.ts`: Core virtual fridge inventory API logic.

**Testing:**
- `services/recipe-service/src/services/openai.test.ts`: Example of testing service logic.

## Naming Conventions

**Files:**
- PascalCase: React components, Pages, Mongoose models (e.g., `ProtectedRoute.tsx`, `FridgeItem.ts`).
- camelCase: Express routes, context providers, service wrappers, test files (e.g., `api.ts`, `auth.service.ts`).

**Directories:**
- kebab-case: Top-level service directories (e.g., `auth-service`, `recipe-service`).
- camelCase or flat case: Subdirectories inside `src/` (e.g., `components`, `models`, `routes`).

## Where to Add New Code

**New Feature (End-to-End):**
- Shared Schema: `packages/shared/src/schemas/newFeature.ts`
- Backend Route: `services/[domain]-service/src/routes/newFeature.ts`
- Backend Model: `services/[domain]-service/src/models/NewFeature.ts`
- Frontend API Client: `services/frontend/src/services/newFeature.service.ts`
- Frontend UI: `services/frontend/src/pages/NewFeature.tsx`

**New Component/Module (Frontend):**
- Implementation: `services/frontend/src/components/MyComponent.tsx`
- Reusable logic: `services/frontend/src/hooks/useMyHook.ts` (if hooks folder created)

**Utilities:**
- Shared across backend/frontend: `packages/shared/src/utils/`

## Special Directories

**`packages/shared/dist/` (Implicit post-build):**
- Purpose: Compiled Javascript and TypeScript declarations for the shared package.
- Generated: Yes (during workspace build).
- Committed: No

---

*Structure analysis: 2026-05-06*
