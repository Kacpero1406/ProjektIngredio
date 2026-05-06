# Testing Patterns

**Analysis Date:** 2026-05-06

## Test Framework

**Runner:**
- Vitest (`describe`, `it`, `expect`, `vi`)
- Config: Implied via Vite/Vitest defaults (no standalone config files discovered, potentially runs via standard package.json scripts or `vite.config.ts`).

**Assertion Library:**
- Built-in Vitest assertions (Chai/Jest-compatible).

**Run Commands:**
```bash
npm test              # Presumed standard run script
```

## Test File Organization

**Location:**
- Co-located with implementation files (e.g., `services/recipe-service/src/services/openai.test.ts` lives next to `openai.ts`).

**Naming:**
- Uses the `.test.ts` suffix (no `.spec.ts` files were detected).

## Test Structure

**Suite Organization:**
```typescript
import { describe, it, expect, vi, beforeEach } from 'vitest';

describe('OpenAIService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('powinien wywołać OpenAI z poprawnymi parametrami', async () => {
    // test body
  });
});
```

**Patterns:**
- **Setup:** `beforeEach` is used to clear mocks (`vi.clearAllMocks()`).
- **Naming:** Test case descriptions (`it` blocks) are written strictly in Polish (e.g., `'powinien rzucić błąd gdy AI nie zwróci danych'`).
- **Assertions:** Makes heavy use of deep matchers like `expect.objectContaining()` and `expect.arrayContaining()`.

## Mocking

**Framework:** Vitest (`vi`)

**Patterns:**
```typescript
const { mockParse } = vi.hoisted(() => ({
  mockParse: vi.fn()
}));

// External library mocking
vi.mock('openai', () => {
  return {
    default: class {
      beta = {
        chat: {
          completions: {
            parse: mockParse
          }
        }
      };
    }
  };
});

vi.mock('openai/helpers/zod', () => ({
  zodResponseFormat: vi.fn()
}));
```

**What to Mock:**
- External SDKs and APIs (like `openai`).
- Implementation dependencies that shouldn't make network calls during test suites.
- `vi.hoisted()` is leveraged to move mock variables above module imports, preventing reference errors.

## Common Patterns

**Async Testing:**
- Functions are awaited, and responses are checked directly or via mock spy validations:
```typescript
await generateRecipeFromIngredients(ingredients);
expect(mockParse).toHaveBeenCalledWith(expect.objectContaining({ ... }));
```

**Error Testing:**
- Promises are asserted for rejection using Vitest's `.rejects.toThrow()` pattern:
```typescript
await expect(generateRecipeFromIngredients(['test']))
  .rejects.toThrow('AI nie zwróciło poprawnego przepisu.');
```

---

*Testing analysis: 2026-05-06*