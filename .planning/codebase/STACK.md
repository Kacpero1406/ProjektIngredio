# Technology Stack

**Analysis Date:** 2026-05-05

## Languages

**Primary:**
- TypeScript - Core logic across all services and shared packages
- JavaScript (Node.js) - Runtime environment

**Secondary:**
- JSON - Configuration and data fixtures (`services/fridge-service/data/ingredients.json`)

## Runtime

**Environment:**
- Node.js (v20+ recommended)
- Docker - Containerized services

**Package Manager:**
- npm - Using Workspaces for monorepo management
- Lockfile: `package-lock.json` present

## Frameworks

**Core:**
- Express 5.x - Web framework for all services (`services/*/package.json`)
- Mongoose 8.x - ODM for MongoDB (`services/auth-service/package.json`, `services/fridge-service/package.json`)

**Testing:**
- Not explicitly configured in package manifests, though `npm test` script exists in root.

**Build/Dev:**
- Nodemon - For development hot-reloading
- Docker Compose - Orchestration of multi-service environment

## Key Dependencies

**Critical:**
- `@ingredio/shared` - Internal shared library for common logic and types.
- `zod` - Schema validation (used in `packages/shared`).
- `jsonwebtoken` - Auth token handling.
- `bcryptjs` - Password hashing (in `auth-service`).

**Infrastructure:**
- `dotenv` - Environment variable management.
- `cors` - Cross-origin resource sharing middleware.
- `fuse.js` - Lightweight fuzzy-search (in `fridge-service`).
- `openai` - AI integration (in `recipe-service`).

## Configuration

**Environment:**
- Configured via `.env` files (see `.env.example`).
- Environment variables passed through `docker-compose.yml`.

**Build:**
- Individual `Dockerfile` for each service.
- `tsconfig.json` in `packages/shared`.

## Platform Requirements

**Development:**
- Docker and Docker Compose
- Node.js & npm

**Production:**
- Docker-compatible hosting environment.

---

*Stack analysis: 2026-05-05*
