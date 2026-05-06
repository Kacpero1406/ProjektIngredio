# Testing Patterns

**Analysis Date:** 2026-05-06

## Test Framework

**Runner:**
- **Vitest** (Version ^4.1.5)
- Config: Default configuration (no specific `vitest.config.ts` detected, uses `package.json` scripts).

**Assertion Library:**
- Vitest's built-in assertions (Chai/Jest compatible).

**Run Commands:**
```bash
npm test              # Run all tests across workspaces (defined in root package.json)
```

## Test File Organization

**Location:**
- **Co-located:** Test files live alongside the implementation (e.g., `services/recipe-service/src/services/openai.test.ts` is in the same directory as `openai.ts`).

**Naming:**
- Pattern: `[filename].test.ts` (e.g., `openai.test.ts`).

## Test Structure

**Suite Organization:**
```typescript
import { describe, it, expect, vi, beforeEach } from 'vitest';

describe('ComponentNameOrService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('powinien [oczekiwane zachowanie] w języku polskim', async () => {
    // Arrange
    // Act
    // Assert
  });
});
```

**Patterns:**
- **Setup:** `beforeEach` is used to reset state or clear mocks.
- **Naming:** Test descriptions (`it` blocks) are written in **Polish** (e.g., `'powinien rzucić błąd gdy AI nie zwróci danych'`).
- **Deep Matchers:** Heavy use of `expect.objectContaining()` and `expect.arrayContaining()` for validating complex objects.

## Mocking

**Framework:** **Vitest (`vi`)**

**Patterns:**
- **Hoisted Mocks:** Used to define mock variables that are accessible within `vi.mock()` calls.
```typescript
const { mockParse } = vi.hoisted(() => ({
  mockParse: vi.fn()
}));

vi.mock('openai', () => {
  return {
    default: class {
      beta = { chat: { completions: { parse: mockParse } } };
    }
  };
});
```

**What to Mock:**
- **External Services:** OpenAI API, Database connections.
- **Complex Helpers:** `openai/helpers/zod`.

## Fixtures and Factories

**Test Data:**
- Currently defined inline within test files (e.g., `const ingredients = ['pomidor', 'bazylia'];`).

**Location:**
- Inline (no dedicated fixtures directory detected).

## Test Types

**Unit Tests:**
- Focus on individual services and business logic (e.g., `openai.test.ts`).

**Integration Tests:**
- Not explicitly separated, but service tests that mock external APIs can be considered unit-integration.

**E2E Tests:**
- Not detected in the current codebase.

## Common Patterns

**Async Testing:**
- Use `async/await` in test blocks.
- Assertions on called mocks after awaiting the operation.

**Error Testing:**
- Use `.rejects.toThrow()` to verify that specific error messages are thrown.
```typescript
await expect(generateRecipeFromIngredients(['test']))
  .rejects.toThrow('AI nie zwróciło poprawnego przepisu.');
```

---

*Testing analysis: 2026-05-06*
