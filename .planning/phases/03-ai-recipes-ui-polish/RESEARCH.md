# Phase 3: AI Recipes & UI Polish - Research

**Researched:** 2026-05-05
**Domain:** AI Integration, React 19 Frontend, Recipe Management
**Confidence:** HIGH

## Summary

This phase focuses on the core value proposition of Ingredio: generating intelligent recipes from fridge contents using OpenAI, and wrapping everything in a polished, responsive React 19 interface. We will leverage the latest "Structured Outputs" feature from OpenAI for reliable JSON responses and React 19's new form and data-fetching hooks for a modern PWA-like experience.

**Primary recommendation:** Use `openai@^4.55.0` (or later) with `zodResponseFormat` to ensure AI outputs strictly follow our Zod schemas, and build the frontend using **Vite** with `vite-plugin-pwa` for mobile-first responsiveness.

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| Recipe Generation | API (Recipe Service) | AI (OpenAI) | API handles prompt construction and validation; OpenAI performs the logic. |
| Favorites Storage | Database (MongoDB) | API (Recipe Service) | Persistent storage for user-saved recipes. |
| Ingredient Selection | Browser (Client) | — | UI for users to pick items from their virtual fridge. |
| UI Polish / PWA | Browser (Client) | — | Client-side logic for offline support, responsiveness, and animations. |
| Data Validation | Shared Library | All Tiers | Zod schemas ensure consistent data structure across services and UI. |

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| React | 19.x | UI Library | Latest performance (React Compiler) and improved hooks (`useActionState`, `use`). |
| Vite | 5.x+ | Build Tool | Extremely fast HMR and excellent PWA plugin ecosystem. |
| Tailwind CSS | 3.4+ | Styling | Industry standard for rapid, responsive UI development. |
| OpenAI SDK | ^4.55.0 | AI Client | Required for the "Structured Outputs" Zod helper. [VERIFIED: npm registry] |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| vite-plugin-pwa | 0.20+ | PWA Support | For manifest generation and service worker management. |
| Lucide React | ^0.400 | Icons | Clean, lightweight icon set for the UI. |
| Framer Motion | ^11.0 | Animations | For "UI Polish" (smooth transitions, loading states). |
| Zod | 3.x | Validation | Shared schemas between frontend and microservices. |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| React 19 | Next.js | Next.js adds complexity (SSR/App Router) that might be overkill for this microservice-backed SPA. |
| OpenAI | Anthropic Claude | Claude is excellent at JSON, but OpenAI's "Structured Outputs" guarantee is currently best-in-class for strict schema adherence. |

**Installation:**
```bash
# In recipe-service
npm install openai@^4.55.0 zod

# In new frontend service
npm create vite@latest frontend -- --template react-ts
npm install tailwindcss lucide-react framer-motion zod vite-plugin-pwa
```

## Architecture Patterns

### System Architecture Diagram
The flow for recipe generation:
1. **Frontend**: User selects ingredients -> Sends POST request to `recipe-service` with `ingredientNames` and `smartSupplement` flag.
2. **Recipe Service**: 
   - Constructs a prompt using user ingredients + "Pantry Staples" context.
   - Calls OpenAI with `response_format: zodResponseFormat`.
   - Validates and parses the AI output.
3. **OpenAI**: Returns structured JSON matching the `RecipeSchema`.
4. **Recipe Service**: Returns JSON to Frontend.
5. **Frontend**: Displays recipe. If user clicks "Save", sends POST to `recipe-service` to persist in MongoDB.

### Recommended Project Structure
```
services/
├── frontend/           # New React 19 SPA
│   ├── src/
│   │   ├── components/ # Atomic UI components
│   │   ├── hooks/      # Custom hooks for service integration
│   │   ├── pages/      # Fridge, Recipe, Favorites
│   │   └── main.tsx
│   └── vite.config.ts
├── recipe-service/
│   └── src/
│       ├── models/     # Recipe Mongoose model
│       ├── routes/     # Generation and Favorites endpoints
│       └── services/   # OpenAI logic
```

### Pattern: Smart Supplement Prompting
**What:** Telling the AI it can add a limited number of missing items.
**When to use:** When `smartSupplement` is toggled.
**Example:**
> "Based on these available ingredients: [Tomato, Onion], suggest a recipe. You may include up to 3 additional ingredients. Mark which ones are owned and which are additional."

### Anti-Patterns to Avoid
- **Hand-parsing AI JSON:** Never use `JSON.parse(response.content)` without validation. OpenAI's `parse()` helper does this safely.
- **Storing API Keys in Frontend:** Always call OpenAI from the `recipe-service` backend using the `OPENAI_API_KEY` environment variable.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| PWA Service Worker | Manual SW script | `vite-plugin-pwa` | Handles caching, updates, and manifest complexity automatically. |
| AI Schema Validation | Manual `if` checks | `zodResponseFormat` | Guaranteed adherence to the Zod schema by the AI model. |
| Form State | Complex `useState` | `useActionState` | Native React 19 support for pending states and error handling. |

## Common Pitfalls

### Pitfall 1: AI JSON Schema Violations
**What goes wrong:** AI returns a valid JSON but misses a required field or uses a different property name.
**How to avoid:** Use OpenAI `gpt-4o-2024-08-06` or later with **Strict Mode** (via `zodResponseFormat`). This forces the model to strictly follow the schema.

### Pitfall 2: Pantry Staple Duplication
**What goes wrong:** AI suggests "Salt" as a missing ingredient for a "Smart Supplement" recipe.
**How to avoid:** Include a list of "Pantry Staples" (Salt, Pepper, Water, Oil) in the System Prompt, telling the AI the user *always* has these. [ASSUMED]

### Pitfall 3: Mobile Keyboard Overlap
**What goes wrong:** Input fields at the bottom of the screen (e.g., adding ingredients) are covered by the mobile keyboard.
**How to avoid:** Use CSS `visualViewport` API or ensure the layout is flexible with `min-h-screen`.

## Code Examples

### AI Generation with Zod (Recipe Service)
```typescript
// Source: https://github.com/openai/openai-node/blob/master/helpers.md
import { zodResponseFormat } from 'openai/helpers/zod';
import { z } from 'zod';

const RecipeSchema = z.object({
  title: z.string(),
  ingredients: z.array(z.object({
    name: z.string(),
    amount: z.string(),
    unit: z.string(),
    isOwned: z.boolean()
  })),
  instructions: z.array(z.string()),
  prepTimeMinutes: z.number(),
});

const completion = await client.chat.completions.parse({
  model: 'gpt-4o-2024-08-06',
  messages: [
    { role: 'system', content: 'You are a professional chef. Use the provided ingredients. You can add up to 3 missing items if requested.' },
    { role: 'user', content: `Ingredients: ${ingredients.join(', ')}. Smart Supplement: ${smartSupplement}` },
  ],
  response_format: zodResponseFormat(RecipeSchema, 'recipe'),
});

const recipe = completion.choices[0].message.parsed;
```

### React 19 Form Action (Frontend)
```tsx
// Source: https://react.dev/reference/react/useActionState
import { useActionState } from 'react';

async function generateRecipeAction(prevState, formData) {
  const ingredients = formData.getAll('selectedIngredients');
  const response = await api.generateRecipe(ingredients);
  return response.data;
}

function RecipeGenerator() {
  const [recipe, formAction, isPending] = useActionState(generateRecipeAction, null);

  return (
    <form action={formAction}>
      {/* Ingredient Checkboxes */}
      <button type="submit" disabled={isPending}>
        {isPending ? 'Generating...' : 'Get Recipe'}
      </button>
      {recipe && <RecipeDisplay data={recipe} />}
    </form>
  );
}
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Prompting for JSON | Structured Outputs | Aug 2024 | 100% reliability in JSON structure. |
| React Helmet | Native `<title>` tags | React 19 | Better SEO/Metadata handling in components. |
| axios/useEffect | `use` hook | React 19 | Cleaner data fetching with Suspense. |

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|---|---|---|
| A1 | Pantry Staples (Salt, etc.) should be in System Prompt | Pitfalls | AI might list basic items as "missing" in Smart Supplement. |
| A2 | User prefers "Save" over auto-saving every recipe | Architecture | Unnecessary database growth if auto-saving. |
| A3 | Vite is the preferred build tool | Standard Stack | User might prefer Create React App (deprecated) or Next.js. |

## Open Questions

1. **How should we handle recipe images?**
   - Recommendation: Use a placeholder or a simple icon for now. AI image generation (DALL-E) is out of scope for v1.
2. **Do we need a dedicated "Saved Recipes" collection or just a flag?**
   - Recommendation: A `Recipe` collection where each document has a `userId`. If a user generates and saves, it's stored. Ephemeral generations are not stored.

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | Vitest |
| Config file | `frontend/vitest.config.ts` |
| Quick run command | `npm test` |

### Phase Requirements → Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| REQ-RECI-02 | OpenAI structured output validation | integration | `npm test services/recipe-service` | ❌ Wave 0 |
| REQ-UI-03 | Mobile responsiveness | e2e | `npx playwright test` | ❌ Wave 0 |

## Security Domain

### Applicable ASVS Categories

| ASVS Category | Applies | Standard Control |
|---------------|---------|-----------------|
| V5 Input Validation | yes | Zod schemas for all API inputs and AI outputs. |
| V12 File/Resources | yes | Rate limiting on OpenAI calls to prevent cost exhaustion. |

### Known Threat Patterns for AI

| Pattern | STRIDE | Standard Mitigation |
|---------|--------|---------------------|
| Prompt Injection | Tampering | Use "System Role" for instructions; sanitize user input. |
| Resource Exhaustion | Denial of Service | Implement request limits per user (JWT-based). |

## Sources

### Primary (HIGH confidence)
- `/openai/openai-node` - Structured Outputs documentation.
- `/facebook/react` - React 19 Actions and `use` hook.
- `vite-plugin-pwa` - Official documentation for PWA setup.

### Secondary (MEDIUM confidence)
- OpenAI Cookbook for Smart Supplement prompting strategies.

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH - Latest stable versions identified.
- Architecture: HIGH - Microservice pattern maintained.
- Pitfalls: MEDIUM - Based on common AI integration challenges.

**Research date:** 2026-05-05
**Valid until:** 2026-06-04
