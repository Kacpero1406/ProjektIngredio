# Architecture Patterns

**Domain:** AI-Powered Kitchen Assistant
**Researched:** 2024-05-22

## Recommended Architecture

A **Microservices Architecture** with an **Offline-First Synchronization Layer** for the Fridge Service.

### Component Boundaries

| Component | Responsibility | Communicates With |
|-----------|---------------|-------------------|
| **Auth Service** | Identity, session management. | All services (JWT) |
| **Fridge Service** | Virtual inventory management, expiration tracking. | Database, Recipe Service |
| **Recipe Service** | AI generation (OpenAI), favorite storage. | Fridge Service, OpenAI API |
| **Sync Gateway** | Handles real-time synchronization between devices. | Fridge Service, Frontend |

### Data Flow

1. **Fridge Update**: Frontend → Local Storage (PouchDB) → Sync Gateway → Fridge Service (MongoDB).
2. **Recipe Generation**: Frontend → Recipe Service → Fridge Service (get ingredients) → OpenAI API (generate) → Frontend.

## Patterns to Follow

### Pattern 1: OpenAI Structured Outputs with Zod
**What:** Define a Zod schema that OpenAI *must* adhere to.
**When:** All recipe generation requests.
**Example:**
```typescript
const RecipeSchema = z.object({
  title: z.string(),
  ingredients: z.array(z.object({
    name: z.string(),
    amount: z.number(),
    unit: z.enum(['g', 'ml', 'szt', 'łyżka'])
  })),
  steps: z.array(z.string())
});

const completion = await openai.beta.chat.completions.parse({
  model: "gpt-4o-2024-08-06",
  messages: [...],
  response_format: zodResponseFormat(RecipeSchema, "recipe"),
});
```

### Pattern 2: Optimistic UI for Fridge Updates
**What:** Update the UI immediately when a user adds/removes an item, then sync in the background.
**Why:** Kitchen environments often have "dead zones" (fridge acts as a Faraday cage).

## Anti-Patterns to Avoid

### Anti-Pattern 1: Large Prompt Bloat
**What:** Sending the entire fridge inventory and past recipe history in every prompt.
**Why bad:** High cost and latency.
**Instead:** Filter ingredients to only those "available" and relevant before sending to AI.

### Anti-Pattern 2: Real-time Only State
**What:** Making the UI wait for a server response for every ingredient toggle.
**Why bad:** Feels sluggish; fails entirely if Wi-Fi drops.

## Scalability Considerations

| Concern | At 100 users | At 10K users | At 1M users |
|---------|--------------|--------------|-------------|
| **AI Costs** | Negligible | Needs caching | Prompt caching + Local LLM fallback |
| **Fridge Sync** | Simple REST | WebSockets | Dedicated Sync Gateway (CouchDB) |
| **DB Performance**| Single instance | Indexed queries | Sharding by UserID |

## Sources

- [OpenAI Zod Integration](https://platform.openai.com/docs/guides/structured-outputs#zod)
- [Microservices Patterns (Chris Richardson)](https://microservices.io/)
