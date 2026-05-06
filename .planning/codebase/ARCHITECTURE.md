<!-- refreshed: 2026-05-06 -->
# Architecture

**Analysis Date:** 2026-05-06

## System Overview

```text
┌─────────────────────────────────────────────────────────────┐
│                       Frontend (Vite/React)                 │
│         `services/frontend/src/App.tsx`                     │
└────────┬─────────┴────────┬─────────┴──────────┬────────────┘
         │ (HTTP)           │ (HTTP)             │ (HTTP)
         ▼                  ▼                    ▼
┌──────────────────┬──────────────────┬───────────────────────┐
│ Auth Service     │ Fridge Service   │ Recipe Service        │
│`services/auth-*` │`services/fridge*`│`services/recipe-*`    │
└────────┬─────────┴────────┬─────────┴──────────┬────────────┘
         │                  │                    │
         ▼                  ▼                    ▼
┌─────────────────────────────────────────────────────────────┐
│                    MongoDB (Shared Database)                │
│             `mongodb://mongodb:27017/ingredio`              │
└─────────────────────────────────────────────────────────────┘
```

*Note: All backend services and frontend share typing and validation logic via a local `@ingredio/shared` package.*

## Component Responsibilities

| Component | Responsibility | File |
|-----------|----------------|------|
| **Frontend** | Client application. Handles routing, auth state, and UI. | `services/frontend/src/App.tsx` |
| **Auth Service** | JWT authentication, user registration, login. | `services/auth-service/src/index.ts` |
| **Fridge Service** | Managing users' virtual fridge inventory, ingredient auto-complete. | `services/fridge-service/src/index.ts` |
| **Recipe Service** | AI recipe generation (via OpenAI), managing saved favorite recipes. | `services/recipe-service/src/index.ts` |
| **Shared Package** | Centralized Zod validation schemas, interfaces, shared auth middleware. | `packages/shared/src/index.ts` |

## Pattern Overview

**Overall:** Microservices Monorepo (NPM Workspaces)

**Key Characteristics:**
- **Monorepo:** Managed via npm workspaces in a single repository.
- **Microservices:** Backend is divided into domain-specific REST APIs (Auth, Fridge, Recipe) running on separate ports in Docker.
- **Shared Library:** Uses a local package (`@ingredio/shared`) to enforce consistent schemas across all services and frontend.
- **Shared Database:** Services connect directly to the same MongoDB instance instead of maintaining separate isolated datastores.

## Layers

**Frontend Presentation Layer:**
- Purpose: UI Components, layout, and page views.
- Location: `services/frontend/src/components/`, `services/frontend/src/pages/`
- Contains: React TSX components.

**Frontend State & API Layer:**
- Purpose: Context management and HTTP client logic.
- Location: `services/frontend/src/context/`, `services/frontend/src/services/`
- Contains: Axios instance setup, interceptors, Context API.
- Depends on: Axios, React Context.

**Backend API Routing Layer:**
- Purpose: Express controllers handling HTTP requests and responses.
- Location: `services/*/src/routes/`
- Contains: Express Routers.
- Depends on: Shared schemas, Mongoose models, external services (OpenAI).

**Backend Data/Model Layer:**
- Purpose: Data schemas and database interaction.
- Location: `services/*/src/models/`
- Contains: Mongoose schemas and models.
- Used by: Route controllers.

## Data Flow

### Primary Request Path (Adding Fridge Item)

1. **User Interaction:** User types ingredient and submits in UI (`services/frontend/src/pages/Fridge.tsx`).
2. **API Call:** Frontend service method `addFridgeItem` is called, utilizing intercepted Axios instance (`services/frontend/src/services/fridge.service.ts`).
3. **Gateway/Routing:** Request hits Fridge Service endpoint `POST /api/fridge` (`services/fridge-service/src/routes/fridge.ts`).
4. **Validation:** Request body is validated against `AddIngredientSchema` from `@ingredio/shared`.
5. **Database Operation:** Express route checks for duplicates and saves the new `FridgeItem` via Mongoose.
6. **Response:** 201 Created is returned, frontend updates its state.

### AI Recipe Generation Flow

1. **Client Request:** Frontend sends list of ingredients to Recipe Service (`services/recipe-service/src/routes/recipes.ts`).
2. **Rate Limiting:** Request passes through `express-rate-limit` middleware.
3. **External API Call:** Route delegates to `generateRecipeFromIngredients` which makes an OpenAI API call (`services/recipe-service/src/services/openai.ts`).
4. **Processing:** Response is parsed from OpenAI into a structured recipe format.
5. **Return to Client:** JSON recipe is returned directly to the frontend without storing in MongoDB initially.

**State Management:**
- Frontend utilizes React Context (`AuthContext`) for global auth state. Local state (`useState`, `useEffect`) is used heavily in Page components for data fetching.

## Key Abstractions

**Shared Zod Schemas:**
- Purpose: Single source of truth for request and data validation schemas.
- Examples: `packages/shared/src/schemas/fridge.ts`
- Pattern: Schema validation shared across frontend UI and backend routes.

**Axios Interceptor:**
- Purpose: Automatically attaches JWT Bearer tokens to all API requests and handles 401 unauthenticated fallbacks.
- Examples: `services/frontend/src/services/api.ts`

**Shared Auth Middleware:**
- Purpose: Verifies JWT token and populates `req.user`.
- Examples: `packages/shared/src/middleware/auth.ts`

## Entry Points

**Frontend Application:**
- Location: `services/frontend/src/main.tsx`
- Triggers: Browser load.
- Responsibilities: Initializes React, routing, and context providers.

**Microservice Servers (x3):**
- Location: `services/*/src/index.ts`
- Triggers: Node start command / Docker Compose.
- Responsibilities: Bootstraps Express application, registers shared middleware, sets up routes, connects to MongoDB.

## Architectural Constraints

- **Shared Database:** While deployed as microservices, they all communicate with a single monolithic MongoDB instance (`ingredio-db`). They don't enforce strict data boundaries (e.g. Fridge and Recipe could theoretically import each other's models, though they are currently physically separated in folders).
- **Synchronous HTTP Communication:** Frontend acts as the API gateway. There is no message broker (e.g., RabbitMQ, Redis) for inter-service communication.
- **Global state:** Frontend relies heavily on `localStorage` for token persistence.

## Anti-Patterns

### Monolithic Database for Microservices
**What happens:** Auth, Fridge, and Recipe services all connect to the exact same MongoDB database via the same URI.
**Why it's wrong:** It couples the microservices at the database level. If a schema changes, it could impact multiple services, negating the decoupling benefits of microservices.
**Do this instead:** Each service should have its own logical database (e.g., `mongodb://mongodb:27017/ingredio_auth`, `.../ingredio_fridge`).

### Route-Level Business Logic
**What happens:** Express routes contain heavy business logic, direct Mongoose queries, and validation handling inside the route handlers (`services/fridge-service/src/routes/fridge.ts`).
**Why it's wrong:** Makes testing business logic difficult without spinning up Express and mocking HTTP requests.
**Do this instead:** Extract logic into separate Service classes or functions (e.g., `FridgeService.addItem()`), keeping routes responsible only for HTTP translation.

## Error Handling

**Strategy:** Try-Catch blocks in Express route handlers.

**Patterns:**
- **Zod Validation Handling:** Backend routes explicitly check for `ZodError` and return 400 Bad Request with error details.
- **Standardized Error Responses:** Fallback to generic 500 status with JSON `{ message: 'Błąd serwera' }`.
- **Frontend Interceptor:** Axios automatically handles 401 responses by triggering a logout and redirecting to the login page.

## Cross-Cutting Concerns

**Logging:** Uses standard `console.log` and `console.error` in backend controllers.
**Validation:** `@ingredio/shared` Zod schemas applied universally on frontend forms and backend endpoints.
**Authentication:** JWT stored in `localStorage` on the frontend, verified by a shared Express middleware across protected backend routes.

---

*Architecture analysis: 2026-05-06*
