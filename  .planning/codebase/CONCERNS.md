# Codebase Concerns

**Analysis Date:** 2026-05-07

## Tech Debt

**Type Safety:**
- Issue: Extensive use of `any` in backend route handlers and service functions, bypassing TypeScript's benefits.
- Files: `services/auth-service/src/routes/auth.ts`, `services/fridge-service/src/routes/fridge.ts`, `services/recipe-service/src/routes/recipes.ts`, `services/recipe-service/src/services/openai.ts`
- Impact: Increased risk of runtime errors and harder refactoring.
- Fix approach: Define proper Request/Response types and interface for services. Replace `any` with specific types or `unknown`.

**Configuration Management:**
- Issue: `dotenv.config()` is called in individual service files and route files. Hardcoded fallbacks for critical secrets exist.
- Files: `services/auth-service/src/index.ts`, `services/recipe-service/src/index.ts`, `services/recipe-service/src/services/openai.ts`
- Impact: Inconsistent configuration and security risk if environment variables are not properly set.
- Fix approach: Create a centralized configuration module in each service or in `@ingredio/shared` that validates environment variables on startup.

**Component Complexity:**
- Issue: Frontend pages like `Recipes.tsx` and `Fridge.tsx` are large and mix UI layout with complex state management and API calls.
- Files: `services/frontend/src/pages/Recipes.tsx`, `services/frontend/src/pages/Fridge.tsx`
- Impact: Harder to maintain and test UI components.
- Fix approach: Extract logic into custom hooks and split large components into smaller, reusable presentational components.

**Hardcoded Domain Data:**
- Issue: List of `PANTRY_STAPLES` is hardcoded in the AI service.
- Files: `services/recipe-service/src/services/openai.ts`
- Impact: Difficult to update or localize staple ingredients.
- Fix approach: Move domain data to a configuration file or a database collection.

## Security Considerations

**Authentication Vulnerabilities:**
- Risk: No rate limiting on `/register` and `/login` endpoints.
- Files: `services/auth-service/src/routes/auth.ts`
- Current mitigation: None.
- Recommendations: Implement `express-rate-limit` on all authentication endpoints to prevent brute-force attacks.

**Secret Management:**
- Risk: Hardcoded fallback `'secret'` for `JWT_SECRET` is used if the environment variable is missing.
- Files: `services/auth-service/src/routes/auth.ts`, `services/recipe-service/src/index.ts`
- Current mitigation: None.
- Recommendations: Throw an error and prevent startup if required security secrets are missing. Never use default values for production secrets.

**Token Lifecycle:**
- Risk: Short token expiration (1h) without a refresh token mechanism.
- Files: `services/auth-service/src/routes/auth.ts`
- Current mitigation: 1h expiration.
- Recommendations: Implement refresh tokens to allow users to stay logged in securely without frequent re-authentication.

## Performance Bottlenecks

**Inefficient Database Operations:**
- Problem: Batch adding ingredients performs individual `save()` calls in a loop.
- Files: `services/fridge-service/src/routes/fridge.ts` (POST /batch)
- Cause: Synchronous loop with awaits for each DB operation.
- Improvement path: Use MongoDB's `insertMany` or `bulkWrite` for batch operations.

**Memory Usage (Audio Processing):**
- Problem: Voice parsing stores uploaded audio files in memory.
- Files: `services/recipe-service/src/routes/recipes.ts` (POST /voice-parse)
- Cause: Using `multer.memoryStorage()`.
- Improvement path: Switch to disk storage or stream the audio directly to the transcription service if possible.

**Blocking I/O on Startup:**
- Problem: `fs.readFileSync` used synchronously to load ingredients list.
- Files: `services/fridge-service/src/services/autocomplete.ts`
- Cause: Synchronous file reading.
- Improvement path: Use `fs.promises.readFile` or load data asynchronously during service initialization.

**External API Dependency:**
- Problem: OpenAI calls can be slow and expensive.
- Files: `services/recipe-service/src/services/openai.ts`
- Cause: Direct calls to LLM for every generation request.
- Improvement path: Implement caching for common ingredient combinations and use optimistic UI or better loading states.

## Fragile Areas

**Test Coverage:**
- Files: Entire project except `services/recipe-service/src/services/openai.test.ts`
- Why fragile: Only one test file exists in the whole codebase. Changes to business logic or shared packages could cause regressions that go unnoticed.
- Safe modification: Add unit tests for all services and integration tests for critical paths.
- Test coverage: Extremely low (< 5%).

**Shared Package Dependencies:**
- Files: `packages/shared/`
- Why fragile: All services depend on this package. A breaking change here without adequate testing can bring down the entire system.
- Safe modification: Implement strict versioning for the shared package and ensure it has high test coverage.

## Missing Critical Features

**Observability:**
- Problem: Lack of structured logging, error tracking (e.g., Sentry), or metrics.
- Blocks: Debugging production issues and monitoring system health.

**Data Management:**
- Problem: No search, filtering, or pagination for favorite recipes.
- Blocks: User experience as the number of saved recipes grows.

**User Account Security:**
- Problem: Missing password reset and email verification.
- Blocks: Production readiness and user trust.

---

*Concerns audit: 2026-05-07*
