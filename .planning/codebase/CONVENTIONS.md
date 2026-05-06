# Coding Conventions

**Analysis Date:** 2026-05-06

## Naming Patterns

**Files:**
- **React Components:** PascalCase (e.g., `src/pages/Home.tsx`, `src/components/Layout.tsx`).
- **Mongoose Models:** PascalCase (e.g., `src/models/User.ts`, `src/models/Recipe.ts`).
- **Routes & Services:** camelCase (e.g., `src/routes/auth.ts`, `src/services/openai.ts`).
- **Configuration:** camelCase or kebab-case (e.g., `vite.config.ts`, `eslint.config.js`).

**Functions:**
- **General Functions:** camelCase (e.g., `generateRecipeFromIngredients`).
- **React Functional Components:** PascalCase (e.g., `Login()`, `Layout()`).
- **Middleware:** camelCase (e.g., `authMiddleware`).

**Variables:**
- **Standard Variables:** camelCase (e.g., `validatedData`, `existingUser`).
- **Constants:** UPPER_SNAKE_CASE (e.g., `JWT_SECRET`, `PORT`).

**Types:**
- **Zod Schemas:** PascalCase with `Schema` suffix (e.g., `UserRegisterSchema`).
- **TypeScript Types/Interfaces:** PascalCase (e.g., `UserRegisterInput`).

## Code Style

**Formatting:**
- Primarily handled by **ESLint** with modern flat configuration (`eslint.config.js`).
- Uses **Tailwind CSS** for styling, adhering to utility-first patterns.

**Linting:**
- Tool: **ESLint**
- Config: `eslint.config.js` in `services/frontend`.
- Key Plugins:
  - `@eslint/js`
  - `typescript-eslint`
  - `eslint-plugin-react-hooks`
  - `eslint-plugin-react-refresh`

## Import Organization

**Order:**
1. **Third-party libraries:** (e.g., `react`, `express`, `mongoose`).
2. **Monorepo shared packages:** (e.g., `@ingredio/shared`).
3. **Internal relative paths:** (e.g., `../models/User.js`).

**Path Aliases:**
- `@ingredio/shared`: Used for sharing Zod schemas and middleware across services.

## Error Handling

**Patterns:**
- **Backend:** Uses `try/catch` blocks in Express routes. Zod validation errors are caught specifically (`err.name === 'ZodError'`) and returned as 400 Bad Request.
- **Frontend:** Uses `try/catch` around API calls. Errors are stored in component state and displayed to the user.
- **Language:** Error messages for end-users are written in **Polish**.

## Logging

**Framework:** `console`

**Patterns:**
- `console.error`: Used for logging failures in external services (API, Database).
- `console.log`: Used for server lifecycle events.

## Comments

**When to Comment:**
- Section headers in route files (e.g., `// Register`, `// Login`).
- **JSDoc:** Used for documenting service logic and utility functions.

**JSDoc/TSDoc:**
- Example:
  ```typescript
  /**
   * Generuje przepis na podstawie listy składników użytkownika.
   */
  ```

## Function Design

**Size:** Functions are kept focused on a single responsibility.

**Parameters:** Use explicit TypeScript types. Default values are used where appropriate.

**Return Values:** Backend routes return JSON objects, usually containing `message`, `token`, or requested data on success, and `error` on failure.

## Module Design

**Exports:**
- **Named Exports:** Preferred for utility functions, schemas, and models to ensure better IDE support and explicit imports.
- **Default Exports:** Used for Express routers and React page components.

**Barrel Files:**
- Used in `packages/shared/src/index.ts` to export all shared schemas and middleware.

---

*Convention analysis: 2026-05-06*
