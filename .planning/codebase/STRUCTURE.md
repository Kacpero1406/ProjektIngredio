# Codebase Structure

**Analysis Date:** 2026-05-06

## Directory Layout

```
ProjektIngredio/
├── .planning/              # Project documentation and roadmap
├── packages/
│   └── shared/             # Common models, schemas, and middleware
├── services/
│   ├── auth-service/       # User identity and session management
│   ├── fridge-service/     # Virtual fridge inventory management
│   ├── recipe-service/     # AI recipe generation and storage
│   └── frontend/           # React single-page application
├── docker-compose.yml      # Infrastructure orchestration
└── package.json            # Root workspace configuration
```

## Directory Purposes

**packages/shared:**
- Purpose: Shared code used by multiple services and potentially the frontend.
- Contains: Zod schemas, TypeScript interfaces, shared Express middleware.
- Key files: `src/middleware/auth.ts`, `src/schemas/auth.ts`, `src/index.ts`.

**services/auth-service:**
- Purpose: Handles user registration, authentication, and JWT issuance.
- Contains: Express server, Mongoose models for Users.
- Key files: `src/index.ts`, `src/routes/auth.ts`, `src/models/User.ts`.

**services/fridge-service:**
- Purpose: Manages user's virtual fridge inventory and ingredient autocomplete.
- Contains: Express server, Mongoose models for Fridge items, ingredient data.
- Key files: `src/index.ts`, `src/routes/fridge.ts`, `src/models/FridgeItem.ts`.

**services/recipe-service:**
- Purpose: Generates recipes using AI and manages saved recipes.
- Contains: Express server, OpenAI integration, Mongoose models for Recipes.
- Key files: `src/index.ts`, `src/routes/recipes.ts`, `src/services/openai.ts`.

**services/frontend:**
- Purpose: React-based web interface for the Ingredio platform.
- Contains: Vite config, React components, Tailwind CSS, Axios client.
- Key files: `src/main.tsx`, `src/App.tsx`, `src/context/AuthContext.tsx`, `vite.config.ts`.

## Key File Locations

**Entry Points:**
- `services/auth-service/src/index.ts`: Auth microservice entry.
- `services/fridge-service/src/index.ts`: Fridge microservice entry.
- `services/recipe-service/src/index.ts`: Recipe microservice entry.
- `services/frontend/src/main.tsx`: React frontend entry.

**Configuration:**
- `docker-compose.yml`: Local infrastructure setup (MongoDB, networking).
- `services/frontend/vite.config.ts`: Frontend build and proxy settings.
- `packages/shared/tsconfig.json`: Base TS configuration for shared code.

**Core Logic:**
- `services/recipe-service/src/services/openai.ts`: OpenAI API wrapper.
- `packages/shared/src/middleware/auth.ts`: Global authentication guard.

**Testing:**
- `services/recipe-service/src/services/openai.test.ts`: Service integration test.

## Naming Conventions

**Files:**
- **React Components:** PascalCase (`ProtectedRoute.tsx`)
- **Routes/Models/Services:** kebab-case or camelCase (`auth.ts`, `Recipe.ts`, `openai.ts`)
- **Schemas:** kebab-case (`auth.ts`)

**Directories:**
- **Feature Folders:** kebab-case (`auth-service`)
- **Internal Folders:** lowercase (`src`, `models`, `routes`)

## Where to Add New Code

**New Feature (e.g., Shopping List):**
- Primary code: Create `services/shopping-service` or add to `services/fridge-service`.
- Models: `src/models/` in the respective service.
- Shared Schema: Add Zod schema to `packages/shared/src/schemas/`.

**New Component/Module:**
- Implementation: `services/frontend/src/components/` for UI, `services/frontend/src/pages/` for views.

**Utilities:**
- Shared helpers: `packages/shared/src/` (if cross-service) or `services/*/src/utils/` (if service-specific).

## Special Directories

**.planning:**
- Purpose: GSD project management, roadmap, and architecture docs.
- Generated: No (Maintained by GSD).
- Committed: Yes.

**packages/shared/src/schemas:**
- Purpose: Contract definition between services.
- Generated: No.
- Committed: Yes.

---

*Structure analysis: 2026-05-06*
