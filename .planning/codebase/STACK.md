# Technology Stack

**Analysis Date:** 2026-05-06

## Languages

**Primary:**
- TypeScript ^6.0.3 - Used throughout the codebase (frontend, backend services, and shared packages).

**Secondary:**
- JavaScript (ES Modules) - Used in configuration files like `eslint.config.js`.

## Runtime

**Environment:**
- Node.js - Backend services runtime environment.

**Package Manager:**
- npm - Version not specified but uses `workspaces` feature.
- Lockfile: `package-lock.json` present.

## Frameworks

**Core:**
- React ^19.2.5 - Frontend library.
- Express ^5.2.1 - Backend framework for all microservices.
- Vite ^8.0.10 - Frontend build tool and dev server.

**Testing:**
- Vitest ^4.1.5 - Used in `recipe-service`.
- npm test - Configured as workspace-wide test runner.

**Build/Dev:**
- Docker & Docker Compose - Orchestration for development and deployment.
- tsx ^4.21.0 - Used for running TypeScript directly in development.
- nodemon ^3.1.0 - Process manager for development with hot-reloading.

## Key Dependencies

**Critical:**
- `mongoose` ^8.0.0 - ODM for MongoDB interactions.
- `openai` ^4.55.0 - Integration with OpenAI for recipe generation.
- `zod` ^3.23.0 - Schema validation used in shared packages and frontend.

**Infrastructure:**
- `mongodb` 8.0 - Database image used in `docker-compose.yml`.
- `cors` ^2.8.5 - Cross-origin resource sharing middleware.
- `dotenv` ^16.4.5 - Environment variable management.

## Configuration

**Environment:**
- Configured via `.env` file (see `.env.example`).
- `JWT_SECRET`, `MONGO_URI`, `OPENAI_API_KEY` are mandatory.

**Build:**
- `tsconfig.json` - TypeScript configuration (found in services/frontend).
- `vite.config.ts` - Vite configuration in `services/frontend`.
- `docker-compose.yml` - Root orchestration config.

## Platform Requirements

**Development:**
- Docker and Docker Compose.
- Node.js environment.

**Production:**
- Docker-compatible hosting environment.
- MongoDB instance.

---

*Stack analysis: 2026-05-06*
