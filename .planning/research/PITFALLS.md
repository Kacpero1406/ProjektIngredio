# Domain Pitfalls

**Domain:** AI Meal Planning & Inventory Management
**Researched:** 2024-05-22

## Critical Pitfalls

Mistakes that cause rewrites or major issues.

### Pitfall 1: Inventory Drift
**What goes wrong:** The virtual fridge eventually stops matching the physical fridge because users forget to remove items they ate.
**Why it happens:** Friction. Removing an item takes too many clicks.
**Consequences:** AI generates recipes for items the user doesn't actually have, leading to frustration and abandonment.
**Prevention:** Implement "Smart Cleanup" (remind users to check old items) and "One-Tap Use" (when a recipe is cooked, automatically remove those ingredients).

### Pitfall 2: Schema Inflexibility
**What goes wrong:** OpenAI fails to generate a recipe because the requested schema is too rigid or doesn't allow for "refusals".
**Why it happens:** Not handling the `refusal` field in Structured Outputs.
**Consequences:** The app crashes or shows a generic error when AI cannot fulfill a request (e.g., "make a recipe from only water").
**Prevention:** Always check `completion.choices[0].message.refusal` and provide a friendly UI message.

## Moderate Pitfalls

### Pitfall 1: Kitchen Glare & Steam
**What goes wrong:** Users can't read the recipe or interact with the screen.
**Prevention:** High-contrast themes (black background, yellow/cyan text) and voice control.

### Pitfall 2: Sync Conflicts
**What goes wrong:** User A adds Milk, User B deletes Milk at the same time; the state becomes inconsistent.
**Prevention:** Use a Conflict-free Replicated Data Type (CRDT) approach or a simple "Last Write Wins" with timestamps for every inventory change.

## Minor Pitfalls

### Pitfall 1: Unit Mismatches
**What goes wrong:** AI suggests "12 units of salt" or "0.0001kg of pepper".
**Prevention:** Use strict Enums for units in the Structured Output schema.

## Phase-Specific Warnings

| Phase Topic | Likely Pitfall | Mitigation |
|-------------|---------------|------------|
| AI Integration | Hallucinated Ingredients | Use a "vetted" list of ingredients in the prompt to constrain the AI. |
| UI/UX | Accidental Screen Lock | Use the **Screen Wake Lock API** to keep the screen on during cooking. |
| Fridge Service| Slow Autocomplete | Index the ingredient database by name and use a lightweight "suggestion" cache. |

## Sources

- [Post-mortem: Why inventory apps fail](https://medium.com/topic/ux-design)
- [OpenAI Refusal Handling](https://platform.openai.com/docs/guides/structured-outputs#refusals)
