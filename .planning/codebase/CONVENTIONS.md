# Coding Conventions

**Analysis Date:** 2026-05-05

## Naming Patterns

**Files:**
- Routes: kebab-case (e.g., `auth.ts`, `fridge.ts`)
- Models: PascalCase (e.g., `User.ts`, `FridgeItem.ts`)
- Schemas: kebab-case (within `shared` package) or matching model names.

**Functions:**
- Route handlers: Anonymous arrow functions passed to express router.
- Helpers/Services: camelCase (e.g., `searchIngredients`).

**Variables:**
- Local variables: camelCase.
- Constants: SCREAMING_SNAKE_CASE (e.g., `MONGO_URI`, `PORT`).
- Environment variables: SCREAMING_SNAKE_CASE.

**Types:**
- Zod Schemas: PascalCase (e.g., `UserRegisterSchema`, `AddIngredientSchema`).
- Interface/Types: Often uses `any` for express request/response in routes, but PascalCase when defined.

## Code Style

**Formatting:**
- **Indentation:** 2 spaces.
- **Quotes:** Single quotes for strings in JS/TS files.
- **Semicolons:** Always used.
- **Trailing Commas:** Used in multi-line objects/arrays.

**Linting:**
- Not detected. No `.eslintrc` or `biome.json` found in the codebase.

## Import Organization

**Order:**
1. External libraries (e.g., `express`, `mongoose`).
2. Internal modules/models (e.g., `../models/User.js`).
3. Shared packages (e.g., `@ingredio/shared`).

**Path Aliases:**
- `@ingredio/shared` is used to reference the shared package in the monorepo.

## Error Handling

**Patterns:**
- Try/catch blocks are used wrapping the entire logic of route handlers.
- Specific check for `ZodError` to return 400 status code with validation messages.
- Console logging of errors (`console.error`) before returning 500 status code.

## Logging

**Framework:** console

**Patterns:**
- `console.log` for successful connections (e.g., "Connected to MongoDB").
- `console.error` for caught exceptions in routes and service initialization.

## Comments

**When to Comment:**
- JSDoc-style comments are used for some exported functions and routes to describe purpose and parameters.
- Brief inline comments for logic steps (e.g., "// Register", "// Check if user exists").

**JSDoc/TSDoc:**
- Used in `services/fridge-service/src/routes/fridge.ts` and `services/fridge-service/src/services/autocomplete.ts`.

## Function Design

**Size:** Most functions are short route handlers or focused service functions.

**Parameters:** Standard express `(req, res)` or single parameters for service functions.

**Return Values:** Service functions return results directly; route handlers use `res.json()` or `res.status().json()`.

## Module Design

**Exports:**
- Named exports for services and schemas.
- Default exports for express routers (e.g., `export default router`).

**Barrel Files:**
- Used in `packages/shared/src/index.ts` to export all schemas and middleware.

---

*Convention analysis: 2026-05-05*
