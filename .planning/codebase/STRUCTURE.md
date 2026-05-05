# Codebase Structure

**Analysis Date:** 2025-05-05

## Directory Layout

```
ingredio/
├── services/           # Microservices
│   ├── auth-service/   # Authentication & User Management
│   ├── fridge-service/ # Inventory & Ingredient Management
│   └── recipe-service/ # AI Recipe Generation
├── packages/           # Shared logic and libraries
│   └── shared/         # Common schemas, middleware, and types
├── .planning/          # GSD planning and documentation
├── docker-compose.yml  # Orchestration for local development
├── package.json        # Root package.json defining workspaces
└── .env.example        # Template for environment variables
```

## Directory Purposes

**services/:**
- Purpose: Contains individual backend services, each running as a separate process/container.
- Contains: Express.js applications.
- Key files: `Dockerfile` in each subdirectory.

**packages/shared/:**
- Purpose: Shared code used by multiple services to maintain consistency and reduce duplication.
- Contains: Zod schemas, Express middleware, shared TypeScript types.
- Key files: `src/index.ts` (exports), `src/schemas/`, `src/middleware/`.

**services/*/src/routes/:**
- Purpose: API endpoint definitions.
- Contains: Express Routers.
- Key files: `auth.ts`, `fridge.ts`.

**services/*/src/models/:**
- Purpose: Database schema and model definitions.
- Contains: Mongoose schemas.
- Key files: `User.ts`, `FridgeItem.ts`.

**services/*/src/services/:**
- Purpose: Internal business logic separated from route handlers.
- Contains: Helper functions and algorithms.
- Key files: `autocomplete.ts`.

## Key File Locations

**Entry Points:**
- `services/auth-service/src/index.ts`: Entry for Auth service.
- `services/fridge-service/src/index.ts`: Entry for Fridge service.
- `services/recipe-service/src/index.ts`: Entry for Recipe service.

**Configuration:**
- `docker-compose.yml`: Defines the local development environment (containers, networks, volumes).
- `package.json`: Manages monorepo workspaces and shared scripts.
- `.env`: (Ignored) Contains sensitive secrets like `JWT_SECRET` and `OPENAI_API_KEY`.

**Core Logic:**
- `services/fridge-service/src/services/autocomplete.ts`: Ingredient search logic.
- `packages/shared/src/middleware/auth.ts`: Centralized JWT verification logic.

**Testing:**
- (TBD) Tests are expected to be co-located or in `__tests__` directories within each package/service.

## Naming Conventions

**Files:**
- Source files: `camelCase.ts` (e.g., `authMiddleware.ts`).
- Models: `PascalCase.ts` (e.g., `FridgeItem.ts`).
- Routes: `kebab-case.ts` or `camelCase.ts` (e.g., `fridge.ts`).

**Directories:**
- Package/Service names: `kebab-case` (e.g., `auth-service`, `recipe-service`).

## Where to Add New Code

**New Microservice:**
- Create new directory in `services/`.
- Add `package.json` with name `@ingredio/<name>`.
- Add `Dockerfile`.
- Register in root `docker-compose.yml`.

**New Shared Logic:**
- Add to `packages/shared/src/`.
- Export from `packages/shared/src/index.ts`.

**New API Endpoint:**
- Implementation: Add to appropriate service in `src/routes/`.
- Validation: Add Zod schema to `packages/shared/src/schemas/`.

**New Data Model:**
- Implementation: Add to `src/models/` in the relevant service.

## Special Directories

**services/fridge-service/data/:**
- Purpose: Static data for ingredient search.
- Contains: `ingredients.json`.

---

*Structure analysis: 2025-05-05*
