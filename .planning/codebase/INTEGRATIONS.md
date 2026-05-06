# External Integrations

**Analysis Date:** 2026-05-06

## APIs & External Services

**AI Services:**
- OpenAI - Used for smart recipe generation and potential food image analysis.
  - SDK/Client: `openai` ^4.55.0
  - Auth: `OPENAI_API_KEY`

## Data Storage

**Databases:**
- MongoDB (Running via Docker)
  - Connection: `MONGO_URI`
  - Client: `mongoose` ^8.0.0

**File Storage:**
- Local filesystem (via `multer`) - Used in `recipe-service` for temporary upload handling.

**Caching:**
- None detected.

## Authentication & Identity

**Auth Provider:**
- Custom JWT Implementation
  - Implementation: `jsonwebtoken` and `bcryptjs` for password hashing.
  - Shared logic: `@ingredio/shared` contains JWT verification logic.

## Monitoring & Observability

**Error Tracking:**
- None detected.

**Logs:**
- Console logging (standard in Express services).

## CI/CD & Deployment

**Hosting:**
- Docker-ready infrastructure (based on `docker-compose.yml`).

**CI Pipeline:**
- None detected in root.

## Environment Configuration

**Required env vars:**
- `JWT_SECRET`: Secret key for token signing.
- `MONGO_URI`: MongoDB connection string.
- `OPENAI_API_KEY`: API key for OpenAI services.
- `PORT_AUTH`, `PORT_FRIDGE`, `PORT_RECIPE`: Service ports.

**Secrets location:**
- `.env` file (local development).

## Webhooks & Callbacks

**Incoming:**
- None detected.

**Outgoing:**
- Requests to OpenAI API.

---

*Integration audit: 2026-05-06*
