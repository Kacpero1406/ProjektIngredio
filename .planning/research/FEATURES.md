# Feature Landscape

**Domain:** Food Waste Minimization & AI Recipes
**Researched:** May 2026

## Table Stakes

Features users expect in a "Virtual Fridge" app. Missing these makes the product feel incomplete.

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| **Ingredient Management** | Users need to add/remove what they have. | Low | Must include autocomplete for common ingredients. |
| **Basic AI Recipes** | The core promise: "What can I cook with X?" | Medium | Requires prompt engineering to ensure recipes are edible and safe. |
| **Authentication** | Saving fridge state across devices. | Medium | Standard JWT-based system. |
| **Favorite Recipes** | Users want to save good AI generations. | Low | Simple CRUD operation. |

## Differentiators

Features that set Ingredio apart and increase value.

| Feature | Value Proposition | Complexity | Notes |
|---------|-------------------|------------|-------|
| **Intelligent Refill** | Shows recipes that need only 1-2 extra items. | Medium-High | Requires "Refill Toggle" logic in the prompt and UI. |
| **Structured AI Output** | Recipes with exact steps, prep time, and difficulty. | Medium | Using OpenAI JSON mode for consistent UI rendering. |
| **Microservice Isolation** | High availability for the Fridge even if Recipe AI is down. | High | Demonstrates architectural maturity. |

## Anti-Features

Features to explicitly NOT build for MVP (v1).

| Anti-Feature | Why Avoid | What to Do Instead |
|--------------|-----------|-------------------|
| **Barcode Scanning** | High implementation cost (DB of barcodes needed). | Manual text entry with intelligent suggestions. |
| **Social Sharing** | Distracts from core utility of food waste reduction. | Keep recipes local to the user profile. |
| **Offline Mode** | Complex sync logic; OpenAI requires internet anyway. | Require active connection for all operations. |

## Feature Dependencies

```
Auth Service (Users) → Fridge Service (Ingredients)
Fridge Service + OpenAI API → Recipe Service (Generation)
Recipe Service → Favorites (Storage)
```

## MVP Recommendation

Prioritize:
1. **Core Fridge CRUD**: Text-based entry with autocomplete.
2. **AI Recipe Generator**: Simple "Cook with what I have" mode.
3. **Structured Recipe Display**: Clear ingredients/steps UI.
4. **Favorites**: Simple "Save" button on generated recipes.

Defer:
- **Intelligent Refill**: Move to Phase 2 once basic generation is stable.
- **Expiry Notifications**: Complexity with date management; manual removal is fine for v1.

## Sources
- Competitive analysis of apps like "SuperCook" and "Plant Jammer".
- Project requirements from `.planning/PROJECT.md`.
