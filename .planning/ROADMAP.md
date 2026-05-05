# Roadmap: Ingredio

## Phases

- [x] **Phase 1: Infrastructure & Auth** - Foundation with Docker, shared schemas, and secure user access.
- [x] **Phase 2: Virtual Fridge & Inventory** - Management of user's available food resources.
- [ ] **Phase 3: AI Recipes & UI Polish** - Intelligent recipe generation, favorites, and responsive frontend.

## Phase Details

### Phase 1: Infrastructure & Auth
**Goal**: Establish the microservice foundation and secure user access.
**Depends on**: Nothing
**Requirements**: REQ-INF-01, REQ-INF-02, REQ-AUTH-01, REQ-AUTH-02
**Success Criteria** (what must be TRUE):
  1. Entire project environment starts with a single `docker-compose up` command.
  2. Services share validation logic via a common Zod package.
  3. User can register, log in, and receive a valid JWT.
  4. Microservices reject requests without a valid or expired JWT.
**Plans**: 3 plans
- [x] 01-01-PLAN.md — Monorepo Foundation & Shared Logic
- [x] 01-02-PLAN.md — Auth Service Implementation
- [x] 01-03-PLAN.md — Protected Services Skeletons

### Phase 2: Virtual Fridge & Inventory
**Goal**: Enable users to manage their food inventory.
**Depends on**: Phase 1
**Requirements**: REQ-FRID-01, REQ-FRID-02, REQ-FRID-03
**Success Criteria** (what must be TRUE):
  1. User can add ingredients to their virtual fridge using text input.
  2. Input field provides autocomplete suggestions from a predefined ingredient list.
  3. User can view all items currently in their fridge.
  4. User can remove items from the fridge list.
**Plans**: 3 plans
- [x] 02-01-PLAN.md — Fridge Data Contracts & Models
- [x] 02-02-PLAN.md — Autocomplete & Data Prep
- [x] 02-03-PLAN.md — Fridge Inventory CRUD

### Phase 3: AI Recipes & UI Polish
**Goal**: Deliver the core AI value and wrap the experience in a polished UI.
**Depends on**: Phase 2
**Requirements**: REQ-RECI-01, REQ-RECI-02, REQ-RECI-03, REQ-RECI-04, REQ-UI-01, REQ-UI-02, REQ-UI-03
**Success Criteria** (what must be TRUE):
  1. User can select specific fridge items to generate a recipe.
  2. System generates a valid recipe with structured data (ingredients, steps, time) using OpenAI.
  3. User can toggle "Smart Supplement" to get recipes requiring 2-3 missing items.
  4. Basic items (salt, water, etc.) are automatically handled/ignored in AI prompts.
  5. User can save recipes to "Favorites" and view them later.
  6. The application is fully responsive and usable on mobile devices.
**Plans**: 3 plans
- [x] 03-01-PLAN.md — Recipe Service Foundations & Shared Logic
- [x] 03-02-PLAN.md — AI Recipe Generation Implementation
- [ ] 03-03-PLAN.md — Frontend Foundation & Auth Integration
**UI hint**: yes

## Progress Table

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Infrastructure & Auth | 3/3 | Completed | 2026-05-05 |
| 2. Virtual Fridge & Inventory | 3/3 | Completed | 2026-05-05 |
| 3. AI Recipes & UI Polish | 2/3 | In Progress | - |
