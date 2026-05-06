# Coding Conventions

**Analysis Date:** 2026-05-06

## Naming Patterns

**Files:**
- Models and React Components use PascalCase (e.g., `User.ts`, `Recipe.ts`, `Home.tsx`, `Layout.tsx`).
- Services, routes, and utilities use camelCase or kebab-case (e.g., `auth.ts`, `openai.ts`, `index.ts`).

**Functions:**
- Standard functions and middleware use camelCase (e.g., `generateRecipeFromIngredients`, `authMiddleware`).
- React functional components use PascalCase (e.g., `Home`).

**Variables:**
- Variables and instances use camelCase (e.g., `validatedData`, `existingUser`, `authHeader`).
- Global constants use UPPER_SNAKE_CASE (e.g., `PORT`, `MONGO_URI`, `PANTRY_STAPLES`).

**Types:**
- Zod schemas use PascalCase with a `Schema` suffix (e.g., `UserRegisterSchema`, `RecipeSchema`).

## Code Style

**Formatting:**
- Controlled by ESLint flat config (`eslint.config.js`) and likely Prettier. 
- Uses Tailwind CSS utility classes in React templates.

**Linting:**
- Tool: ESLint (flat config)
- Plugins: `@eslint/js`, `typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`.
- Ignores built output like `dist`.

## Import Organization

**Order:**
1. Built-in Node modules / Third-party libraries (e.g., `express`, `mongoose`, `jsonwebtoken`, `openai`).
2. Local Monorepo Aliases (e.g., `@ingredio/shared`).
3. Relative internal modules (e.g., `../models/User.js`).

**Path Aliases:**
- `@ingredio/shared` is actively used in backend services to share schemas and middleware.

## Error Handling

**Patterns:**
- Express routes use explicit `try/catch` blocks.
- Zod validation errors are specifically caught and handled by checking `if (err.name === 'ZodError')`, returning HTTP 400 with the first schema error message.
- Unhandled errors return HTTP 500 with generic Polish messages (e.g., `'Błąd serwera podczas rejestracji'`).
- Error messages returned to clients are strictly in Polish.

## Logging

**Framework:** `console`

**Patterns:**
- `console.error` is used for catching external service failures (e.g., OpenAI API errors, MongoDB connection failures).
- `console.log` is used for service startup and lifecycle events (e.g., `'Connected to MongoDB'`).

## Comments

**When to Comment:**
- Section separators in route files (e.g., `// Register`, `// Login`, `// Routes`).
- JSDoc is used for non-trivial utility functions and services.

**JSDoc/TSDoc:**
- Used for summarizing function behavior. Example in `services/recipe-service/src/services/openai.ts`:
  ```typescript
  /**
   * Generuje przepis na podstawie listy składników użytkownika.
   */
  ```

## Function Design

**Parameters:** 
- Explicit typing is used. Some function signatures use default parameters (e.g., `unselectedIngredients: string[] = []`).

## Module Design

**Exports:** 
- Named exports are heavily utilized for schemas, models, and shared functions (`export const authMiddleware`).
- Default exports are used for Express routers and React pages (`export default router`, `export default function Home()`).

---

*Convention analysis: 2026-05-06*