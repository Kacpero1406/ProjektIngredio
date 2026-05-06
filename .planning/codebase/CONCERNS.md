# Codebase Concerns

**Analysis Date:** 2026-05-06

## Tech Debt

**Type Safety and `any` Usage:**
- Issue: Widespread use of `any` types for request handling, response objects, and error catching.
- Files: `packages/shared/src/middleware/auth.ts`, `services/auth-service/src/routes/auth.ts`, `services/frontend/src/pages/Fridge.tsx`
- Impact: Defeats the purpose of TypeScript, leading to potential runtime errors and difficult refactoring.
- Fix approach: Create and use proper interfaces for Express Requests (extending global/namespace to include `user`), API responses, and use `unknown` for errors with proper type assertions.

## Known Bugs

**Missing Request Context:**
- Symptoms: TypeScript compiler isn't validating `req.user` or similar properties because `req` is cast to `any`.
- Files: `services/recipe-service/src/routes/recipes.ts`, `services/fridge-service/src/routes/fridge.ts`
- Trigger: Attempting to access request properties that should be populated by auth middleware.
- Workaround: Developers are currently forced to cast `(req as any)` to bypass compilation errors.

## Security Considerations

**Hardcoded JWT Secrets:**
- Risk: Production services falling back to `'secret'` if environment variables are not set.
- Files: `services/auth-service/src/routes/auth.ts`, `services/fridge-service/src/index.ts`, `services/recipe-service/src/index.ts`
- Current mitigation: Relies on `process.env.JWT_SECRET` being correctly set in all deployment environments.
- Recommendations: Throw a fatal error on startup if `JWT_SECRET` is not provided in production instead of using a weak fallback.

**Client-Side Token Storage:**
- Risk: XSS attacks can easily extract the authentication token since it's stored in `localStorage`.
- Files: `services/frontend/src/services/auth.service.ts`
- Current mitigation: None.
- Recommendations: Migrate to HttpOnly, secure cookies for session management.

## Performance Bottlenecks

**Lack of Pagination:**
- Problem: Fetching recipes or fridge items could return too many records and overload the frontend/database.
- Files: `services/recipe-service/src/routes/recipes.ts`, `services/fridge-service/src/routes/fridge.ts`
- Cause: API endpoints `GET /` or `GET /favorites` do not implement limits or cursors.
- Improvement path: Implement pagination (offset/limit or cursors) in the Mongoose queries and frontend lists.

## Fragile Areas

**Frontend API Error Handling:**
- Files: `services/frontend/src/pages/Recipes.tsx`, `services/frontend/src/pages/Fridge.tsx`
- Why fragile: Catching errors as `any` and assuming structure (e.g., `err.response?.data?.message` without checks) can lead to unhandled exceptions crashing the UI.
- Safe modification: Create a centralized API error handler or Axios interceptor.
- Test coverage: Gaps in error state testing on the frontend.

## Scaling Limits

**OpenAI API Calls:**
- Current capacity: Direct calls to OpenAI API per user request during recipe generation.
- Limit: Potential rate limiting from OpenAI if recipe generation requests spike, and long-running HTTP requests may time out.
- Scaling path: Implement a background job queue (e.g., BullMQ) for asynchronous recipe generation and webhooks/polling for the frontend.

## Dependencies at Risk

**None identified:**
- Risk: N/A
- Impact: N/A
- Migration plan: N/A

## Missing Critical Features

**Centralized Error Handling:**
- Problem: Duplicated `catch` blocks in every Express route returning manual 500 status codes (e.g., `res.status(500).json({ message: 'Błąd serwera' })`).
- Blocks: Makes standardizing error responses difficult and litters business logic with boilerplate.

## Test Coverage Gaps

**Error States and Edge Cases:**
- What's not tested: Network failures, unauthorized states, invalid data payloads.
- Files: `services/frontend/src/pages/*.tsx`, `services/*/src/routes/*.ts`
- Risk: Unhandled promise rejections or poor UX during failures.
- Priority: High

---

*Concerns audit: 2026-05-06*
