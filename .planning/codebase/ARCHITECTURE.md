# Architecture

**Analysis Date:** 2025-05-05

## System Overview

```text
┌─────────────────────────────────────────────────────────────┐
│                    Client (Frontend/Mobile)                 │
└───────────────┬───────────────┬────────────────┬────────────┘
                │               │                │
                ▼               ▼                ▼
┌──────────────────┐   ┌──────────────────┐   ┌──────────────────┐
│   Auth Service   │   │  Fridge Service  │   │  Recipe Service  │
│ `services/auth-s`│   │ `services/fridg` │   │ `services/recip` │
└────────┬─────────┘   └────────┬─────────┘   └────────┬─────────┘
         │                      │                      │
         │          ┌───────────┴───────────┐          │
         └─────────►│        MongoDB        │◄─────────┘
                    │   `mongodb:27017`     │
                    └───────────────────────┘
                                ▲
                                │
                    ┌───────────┴───────────┐
                    │    @ingredio/shared   │
                    │   `packages/shared`   │
                    └───────────────────────┘
```

## Component Responsibilities

| Component | Responsibility | File |
|-----------|----------------|------|
| Auth Service | User registration, login, and JWT generation | `services/auth-service/` |
| Fridge Service | Inventory management, ingredient search/autocomplete | `services/fridge-service/` |
| Recipe Service | AI recipe generation (planned), recipe management | `services/recipe-service/` |
| Shared Package | Shared middleware (Auth), Zod validation schemas, types | `packages/shared/` |

## Pattern Overview

**Overall:** Microservices Monorepo

**Key Characteristics:**
- **Service Independence:** Each service is a standalone Express application with its own dependencies and Dockerfile.
- **Shared Utilities:** Cross-cutting concerns like authentication middleware and validation schemas are centralized in `packages/shared`.
- **Database per Service (Logical):** Services connect to a shared MongoDB instance but manage their own collections/models.

## Layers

**API Layer:**
- Purpose: Handles HTTP requests, authentication, and request validation.
- Location: `services/*/src/routes/`
- Contains: Express routers, Zod validation calls, response formatting.
- Depends on: Shared middleware, Service/Model layers.
- Used by: External clients.

**Service Layer:**
- Purpose: Contains specific business logic and external integrations.
- Location: `services/*/src/services/`
- Contains: Logic like autocomplete algorithms, external API wrappers (e.g., OpenAI).
- Depends on: Models, Shared package.
- Used by: API Layer.

**Data Layer:**
- Purpose: Handles data persistence and retrieval.
- Location: `services/*/src/models/`
- Contains: Mongoose schemas and models.
- Depends on: Mongoose.
- Used by: API Layer, Service Layer.

## Data Flow

### Primary Request Path (Protected Resource)

1. **Client** sends request with `Authorization: Bearer <token>` to an endpoint (e.g., `services/fridge-service/src/index.ts`).
2. **Auth Middleware** (`packages/shared/src/middleware/auth.ts`) intercepts, verifies JWT using `JWT_SECRET`.
3. **Route Handler** (`services/fridge-service/src/routes/fridge.ts`) validates request body using Zod schema from `@ingredio/shared`.
4. **Logic/Model** interaction occurs (e.g., `FridgeItem.find()`).
5. **Response** is returned to client.

### Authentication Flow

1. **Client** sends credentials to `services/auth-service/src/routes/auth.ts`.
2. **Auth Service** validates credentials against `User` model.
3. **Auth Service** signs a JWT and returns it to the client.

## Key Abstractions

**Zod Schemas:**
- Purpose: Single source of truth for data validation across services.
- Examples: `packages/shared/src/schemas/auth.ts`, `packages/shared/src/schemas/fridge.ts`
- Pattern: Schema-first validation.

**Mongoose Models:**
- Purpose: Object-Document Mapping for MongoDB.
- Examples: `services/auth-service/src/models/User.ts`, `services/fridge-service/src/models/FridgeItem.ts`

## Entry Points

**Microservice Entry:**
- Location: `services/*/src/index.ts`
- Triggers: Docker container startup / `npm start`.
- Responsibilities: Initialize Express, connect to MongoDB, mount routes, start HTTP server.

**Shared Library:**
- Location: `packages/shared/src/index.ts`
- Responsibilities: Export all shared components for use in services.

## Architectural Constraints

- **Single Language:** Entirely TypeScript based.
- **Shared Secret:** Services currently share a `JWT_SECRET` via environment variables for token verification.
- **Dockerized:** Local development depends on Docker Compose.

---

*Architecture analysis: 2025-05-05*
