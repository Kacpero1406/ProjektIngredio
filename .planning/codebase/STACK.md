# Technology Stack

**Analysis Date:** 2026-05-06

## Languages

**Primary:**
- TypeScript 6.0.3 - Used universally across frontend, backend services, and shared packages

**Secondary:**
- HTML/CSS - Used for frontend structure and styling

## Runtime

**Environment:**
- Node.js (v24 based on `@types/node`)

**Package Manager:**
- npm (based on `package-lock.json`)
- Lockfile: present

## Frameworks

**Core:**
- React 19.2.5 - Frontend UI library
- Express 5.2.1 - Backend service framework

**Testing:**
- Vitest 4.1.5 - Testing framework (used in `recipe-service`)

**Build/Dev:**
- Vite 8.0.10 - Frontend build tool and dev server
- tsx 4.21.0 - TypeScript execution in development
- Nodemon 3.1.0 - Backend development auto-reloader
- Docker Compose - Local multi-container orchestration

## Key Dependencies

**Critical:**
- Mongoose 8.0.0 - MongoDB object modeling for backend services
- TailwindCSS 4.2.4 - Utility-first CSS framework for frontend
- React Router DOM 7.14.2 - Frontend routing

**Infrastructure:**
- OpenAI 4.55.0 - AI integration for recipe generation
- jsonwebtoken 9.0.0 - JWT based authentication
- bcryptjs 2.4.3 - Password hashing

## Configuration

**Environment:**
- Environment variables configured via `.env` files and `docker-compose.yml`
- Key configs required: `MONGO_URI`, `JWT_SECRET`, `OPENAI_API_KEY`, service URLs/ports

**Build:**
- `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json` - TypeScript configuration
- `vite.config.ts` - Frontend build configuration
- `eslint.config.js` - Linting configuration

## Platform Requirements

**Development:**
- Docker and Docker Compose (primary development method via `docker compose up`)
- Node.js & npm (for package management and local builds)

**Production:**
- Docker-compatible hosting environment (services containerized with Dockerfiles)

---

*Stack analysis: 2026-05-06*