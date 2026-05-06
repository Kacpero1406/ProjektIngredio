# Feature Landscape

**Domain:** AI Meal Planning & Virtual Fridge
**Researched:** 2024-05-22

## Table Stakes

Features users expect. Missing = product feels incomplete.

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| AI Recipe Generation | Core value prop of the app. | Medium | Must handle Polish language and ingredients. |
| Ingredient CRUD | Basic management of the virtual fridge. | Low | Must be fast and support autocomplete. |
| Favorites/Save | Users want to keep recipes they liked. | Low | Store in Recipe Service. |
| Ingredient Toggle | "What can I cook with what I have?" vs "What can I cook with +1 item?" | Medium | Logic handled by recipe-service prompt engineering. |

## Differentiators

Features that set product apart. Not expected, but valued.

| Feature | Value Proposition | Complexity | Notes |
|---------|-------------------|------------|-------|
| **Cooking Mode (Voice)** | Hands-free step-by-step navigation. | High | Solves the "messy hands" kitchen problem. |
| **Drift Repair** | One-click button to "clear all items older than 2 weeks". | Low | Solves stale inventory issues. |
| **High-Contrast Glanceable UI** | Displaying text that can be read from 5 feet away. | Low | Critical for actual cooking environments. |
| **Semantic Merging** | If two users add Milk, it sums them instead of overwriting. | Medium | Requires versioning in fridge-service. |

## Anti-Features

Features to explicitly NOT build (to avoid bloat/friction).

| Anti-Feature | Why Avoid | What to Do Instead |
|--------------|-----------|-------------------|
| Manual Calorie Counting | Too much friction, usually inaccurate. | Provide AI-estimated ranges (nutrition_per_serving). |
| Social Feed | Distracts from the "utility" aspect of the kitchen tool. | Simple "Share via Link/WhatsApp" feature. |
| Forced Scanning | OCR/Barcode scanning often fails, frustrating users. | Make text entry the primary method, scanning a secondary "bonus". |

## Feature Dependencies

```
Ingredient CRUD → Ingredient Toggle (Requires data)
AI Recipe Generation → Cooking Mode (Requires structured steps)
Cooking Mode → Voice Control (Requires active step context)
```

## MVP Recommendation (v1.1 / Next Steps)

Prioritize:
1. **OpenAI Structured Outputs:** Transition current generation to use strict JSON schemas for reliability.
2. **Glanceable UI:** A toggleable "Cooking Mode" with large text and high contrast.
3. **Smart Inventory Cleanup:** A simple "Is this still in your fridge?" notification for old items.

Defer: **Barcode Scanning**: Postpone until OCR reliability is tested for Polish products.

## Sources

- [Competitor analysis (SuperCook, Cooklist, Mealime)](https://reddit.com/r/mealplanning)
- [Kitchen UX Best Practices](https://uxdesign.cc/designing-for-the-kitchen)
