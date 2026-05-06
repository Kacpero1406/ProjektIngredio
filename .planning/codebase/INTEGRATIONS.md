# External Integrations

**Analysis Date:** 2026-05-06

## APIs & External Services

**AI Services:**
- OpenAI - Used for generating recipes based on available ingredients
  - SDK/Client: `openai` package
  - Auth: `OPENAI_API_KEY`

## Data Storage

**Databases:**
- MongoDB
  - Connection: `MONGO_URI`
  - Client: Mongoose ORM

**File Storage:**
- Local filesystem only

**Caching:**
- None

## Authentication & Identity

**Auth Provider:**
- Custom
  - Implementation: Built-in solution using `jsonwebtoken` for issuing JWTs and `bcryptjs` for hashing passwords. User accounts are stored in MongoDB. Handled by `auth-service` and verified via `@ingredio/shared` middleware.

## Monitoring & Observability

**Error Tracking:**
- None

**Logs:**
- Basic console logging

## CI/CD & Deployment

**Hosting:**
- Docker-based multi-container hosting

**CI Pipeline:**
- None detected

## Environment Configuration

**Required env vars:**
- `MONGO_URI`
- `JWT_SECRET`
- `OPENAI_API_KEY`
- `PORT_AUTH`, `PORT_FRIDGE`, `PORT_RECIPE`

**Secrets location:**
- `.env` files for local environments, passed into containers via `docker-compose.yml`

## Webhooks & Callbacks

**Incoming:**
- None

**Outgoing:**
- None

---

*Integration audit: 2026-05-06*