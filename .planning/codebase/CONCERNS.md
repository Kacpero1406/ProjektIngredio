# Codebase Concerns

**Analysis Date:** 2025-02-13

## Tech Debt

**TypeScript Inconsistency:**
- Issue: Inconsistent file extensions in imports (mixing `.js` and `.ts`) and use of `any` type for Express request objects.
- Files: `services/fridge-service/src/routes/fridge.ts`, `services/auth-service/src/routes/auth.ts`, `packages/shared/src/middleware/auth.ts`
- Impact: Potential runtime errors if ESM resolution fails; loss of type safety for user context and request bodies.
- Fix approach: Standardize on a single import convention (ideally no extensions or `.js` if required by ESM) and define proper interfaces for `Request` objects extending Express.

**Lack of Centralized Error Handling:**
- Issue: Redundant `try-catch` blocks in almost every route handler with repetitive error response logic.
- Files: `services/auth-service/src/routes/auth.ts`, `services/fridge-service/src/routes/fridge.ts`
- Impact: Inconsistent error responses across services and harder maintenance.
- Fix approach: Implement a global error-handling middleware in `packages/shared` and use it across all services. Use an async wrapper or `express-async-errors`.

## Security Considerations

**Hardcoded JWT Secret Fallback:**
- Risk: If `JWT_SECRET` environment variable is missing, services default to `'secret'`, making the tokens trivial to forge.
- Files: `services/auth-service/src/routes/auth.ts`, `services/fridge-service/src/index.ts`, `services/recipe-service/src/index.ts`
- Current mitigation: None (beyond the fallback value itself).
- Recommendations: Throw an error if `JWT_SECRET` is not provided in environment variables.

**Missing Environment Variable Validation:**
- Risk: Services might start with missing critical configuration (e.g., `MONGO_URI`), leading to failures only when specific code paths are hit.
- Files: `services/*/src/index.ts`
- Current mitigation: Basic fallbacks (e.g., `mongodb://mongodb:27017/ingredio`).
- Recommendations: Use a library like `envalid` or a custom validation script to ensure all required environment variables are present at startup.

## Performance Bottlenecks

**Synchronous File Read at Startup:**
- Problem: `fridge-service` reads a JSON database of ingredients using `fs.readFileSync` at module level.
- Files: `services/fridge-service/src/services/autocomplete.ts`
- Cause: Synchronous I/O blocks the event loop during initialization.
- Improvement path: Switch to `fs.promises.readFile` or load the data asynchronously during a service initialization phase.

## Missing Critical Features

**Logging Framework:**
- Problem: Service uses `console.log` and `console.error` for all logging.
- Blocks: Proper log aggregation, structured logging, and level-based filtering in production environments.
- Fix approach: Integrate a logging library like `pino` or `winston`.

## Test Coverage Gaps

**Untested Services:**
- What's not tested: Entire business logic, auth flows, and database interactions.
- Files: All files in `services/` and `packages/shared/`
- Risk: Regressions can be easily introduced; manual testing is required for every change.
- Priority: High

---

*Concerns audit: 2025-02-13*
