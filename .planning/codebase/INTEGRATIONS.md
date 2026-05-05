# External Integrations

**Analysis Date:** 2026-05-05

## APIs & External Services

**Artificial Intelligence:**
- OpenAI - Used for smart recipe generation.
  - SDK/Client: `openai` package
  - Auth: `OPENAI_API_KEY` env var

## Data Storage

**Databases:**
- MongoDB (v8.0)
  - Connection: `MONGO_URI` (defaults to `mongodb://mongodb:27017/ingredio`)
  - Client: Mongoose ODM

**File Storage:**
- Local filesystem only (used for `services/fridge-service/data/ingredients.json`).

**Caching:**
- None detected.

## Authentication & Identity

**Auth Provider:**
- Custom Implementation
  - Implementation: JWT-based authentication. `auth-service` issues tokens; other services verify them using shared middleware in `packages/shared/src/middleware/auth.ts`.
  - Secret: `JWT_SECRET` env var.

## Internal Service Boundaries

**Service Discovery:**
- Defined via `docker-compose.yml` service names (`mongodb`, `auth-service`, etc.).

**Inter-Service Communication:**
- Primarily REST/HTTP.
- `auth-service`: Port 3001
- `fridge-service`: Port 3002
- `recipe-service`: Port 3003

## Monitoring & Observability

**Error Tracking:**
- None detected (standard Express error handling).

**Logs:**
- Console logging (standard output).

## CI/CD & Deployment

**Hosting:**
- Docker-ready infrastructure (e.g., VPS, AWS ECS, GCP Cloud Run).

**CI Pipeline:**
- None detected.

## Environment Configuration

**Required env vars:**
- `JWT_SECRET`: Critical for token signing and verification.
- `MONGO_URI`: Required for database connectivity.
- `OPENAI_API_KEY`: Required for recipe generation in `recipe-service`.
- `PORT_AUTH`, `PORT_FRIDGE`, `PORT_RECIPE`: Port configurations for individual services.

**Secrets location:**
- `.env` file (local development).
- Environment variables in `docker-compose.yml`.

## Webhooks & Callbacks

**Incoming:**
- None detected.

**Outgoing:**
- None detected.

---

*Integration audit: 2026-05-05*
