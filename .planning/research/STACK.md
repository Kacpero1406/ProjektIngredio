# Technology Stack

**Project:** Ingredio
**Researched:** May 2026 (for 2025+ Standards)

## Recommended Stack

### Frontend (SPA)
| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| **React** | 19.2.x | UI Framework | React 19 is the 2025 standard. The **React Compiler** eliminates manual memoization (`useMemo`/`useCallback`), significantly reducing boilerplate and bugs. |
| **Vite** | 6.0.x | Build Tool | Industry standard for fast HMR and optimized production builds. |
| **Tailwind CSS**| 4.0.x | Styling | The new **Oxide engine** (Rust-based) provides 5x faster builds. CSS-first configuration simplifies theme management. |
| **TanStack Query**| v5 | Server State | Essential for microservices; handles caching, loading states, and synchronization with the backend efficiently. |
| **Zustand** | 5.0.x | Client State | Much simpler than Redux for the limited global state needed (e.g., UI toggles, user session). |
| **React Router**| 7.x | Routing | Unified library (formerly Remix) providing powerful data loading and navigation patterns. |

### Backend (Microservices)
| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| **Node.js** | 22.x LTS | Runtime | Current LTS version providing the best balance of performance and stability for 2025. |
| **Express** | 5.2.x | Framework | Native **Promise support** in routes removes the need for `try/catch` wrappers. Improved security and stricter routing. |
| **TypeScript** | 5.7.x | Language | Essential for maintainable microservices. Provides "shared types" capability across the system. |
| **Zod** | 3.24.x | Validation | Schema-first validation is critical for enforcing boundaries between microservices and validating AI responses. |
| **OpenAI SDK** | 6.x | AI Logic | Latest SDK supporting GPT-4o-mini and reasoning models, optimized for structured output (JSON mode). |

### Database
| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| **MongoDB** | 8.0.x | Data Store | Schema-less design is perfect for varying recipe structures. 8.0 features high performance and native vector search for future recipe similarity features. |
| **Mongoose** | 9.x | ODM | Standard Node.js ODM with improved TypeScript support and MongoDB 8 compatibility. |

### Infrastructure
| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| **Docker** | Latest | Containerization | Ensures "it works on my machine" consistency across development and student presentation. |
| **Docker Compose**| V2 | Orchestration | Simplified management of multiple services and the database in a single command. |
| **Pnpm** | 10.x | Package Manager | Faster and more disk-efficient than npm/yarn, excellent for monorepo-style microservice structures. |

## Architecture Components

### Shared Library (`@ingredio/common`)
A local package within the project to share:
- Zod schemas (request/response validation).
- TypeScript interfaces.
- Error handling middleware.
- JWT utilities.

### API Gateway (Entry Point)
For a student project, a simple **Nginx** container or a lightweight **Express-based Proxy** is recommended to route requests from the frontend (port 80) to specific services:
- `/api/auth` -> `auth-service:3001`
- `/api/fridge` -> `fridge-service:3002`
- `/api/recipe` -> `recipe-service:3003`

## Alternatives Considered

| Category | Recommended | Alternative | Why Not |
|----------|-------------|-------------|---------|
| **Framework** | Express 5 | NestJS | NestJS has a steeper learning curve (Dependency Injection, Decorators). Project goal prioritizes simplicity. |
| **State** | Zustand | Redux Toolkit | Redux is overkill for a "Virtual Fridge". Zustand is easier to teach and maintain. |
| **Build** | Vite | Next.js | Next.js's App Router adds complexity (Server Components vs Client Components) that might distract from the microservices focus. |

## Installation

### Project Setup (Monorepo-lite)
```bash
# Recommended structure:
# /services/auth
# /services/fridge
# /services/recipe
# /packages/common
# /frontend

# Install dependencies using pnpm
pnpm install

# Core Packages (Backend)
pnpm add express@latest mongoose@latest zod@latest openai@latest jsonwebtoken bcryptjs
pnpm add -D typescript @types/node @types/express

# Frontend
pnpm add react@latest react-dom@latest react-router@latest @tanstack/react-query zustand lucide-react
pnpm add -D tailwindcss@latest vite@latest
```

## Sources
- [Express 5.0 Release Notes](https://expressjs.com/en/5x/api.html) - HIGH Confidence
- [React 19 Documentation](https://react.dev/blog/2024/12/05/react-19) - HIGH Confidence
- [Tailwind CSS 4.0 Blog](https://tailwindcss.com/blog/tailwindcss-v4-alpha) - HIGH Confidence
- [MongoDB 8.0 Performance Report](https://www.mongodb.com/blog/post/announcing-mongodb-8-0) - MEDIUM Confidence
- [Node.js Release Schedule](https://github.com/nodejs/release) - HIGH Confidence
