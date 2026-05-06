# Research Summary: ProjektIngredio (AI Meal Planner)

**Domain:** AI-Powered Kitchen Assistant & Inventory Management
**Researched:** 2024-05-22
**Overall confidence:** HIGH

## Executive Summary

ProjektIngredio is positioned in a competitive but technically stagnant market. While apps like Paprika and SuperCook exist, they either lack modern AI capabilities or suffer from high friction in inventory management. The research focuses on leveraging **OpenAI Structured Outputs** to guarantee recipe quality, implementing **Offline-First Synchronization** for reliable kitchen use, and adopting a **Voice-First UI** to solve the "messy hands" problem.

The key differentiator for Ingredio will be its ability to handle "Inventory Drift"—the inevitable gap between the digital and physical fridge—through low-friction manual "repair" tools and smart AI-assisted cleanup suggestions.

## Key Findings

**Stack:** React 19 + Node/Express (current), with a recommendation for **Zod**-backed OpenAI Structured Outputs for 100% schema compliance.
**Architecture:** Microservices (Auth, Fridge, Recipe) using **Delta Synchronization** and **Optimistic UI** to handle intermittent kitchen connectivity.
**Critical pitfall:** "Inventory Drift"—users stop using the app when the digital fridge no longer matches reality due to tedious manual updates.

## Implications for Roadmap

Based on research, suggested phase structure for upcoming improvements:

1. **Phase 4: Robust AI Integration** - Transition to OpenAI Structured Outputs with strict Zod validation.
   - Addresses: [features from FEATURES.md] (Recipe Quality, Consistency)
   - Avoids: [pitfall from PITFALLS.md] (Schema Mismatches, Hallucinations)

2. **Phase 5: Kitchen-Ready UI** - Implement voice control and high-contrast "Cooking Mode".
   - Addresses: [features from FEATURES.md] (Hands-free navigation, Glanceable steps)
   - Avoids: [pitfall from PITFALLS.md] (Physical contact with devices while cooking)

3. **Phase 6: Inventory Synchronization** - Build robust sync and "Drift Repair" tools.
   - Addresses: [features from FEATURES.md] (Multi-user sync, Easy fridge cleanup)
   - Avoids: [pitfall from PITFALLS.md] (Stale inventory abandoned by users)

**Phase ordering rationale:**
- AI quality is the core value proposition and should be perfected first.
- The UI improvements provide the most immediate UX "wow" factor.
- Inventory sync is technically complex and requires the foundation of the other two to be truly useful.

## Confidence Assessment

| Area | Confidence | Notes |
|------|------------|-------|
| Stack | HIGH | OpenAI documentation and best practices are well-documented. |
| Features | MEDIUM | Competitor gaps are based on community feedback (Reddit/App Store). |
| Architecture | HIGH | Standard patterns for offline-first/sync exist and are mature. |
| Pitfalls | MEDIUM | "Inventory Drift" is a common UX observation but needs user testing. |

## Gaps to Address

- **Barcode/Receipt Accuracy:** Further research into the best OCR/Barcode APIs for the Polish market (e.g., specific grocery chains).
- **Voice Recognition in Noise:** Testing different "Wake Word" engines (Picovoice vs. Web Speech API) in actual kitchen environments (mixer/water noise).
- **Local Nutrition Data:** Finding a reliable Polish-language nutrition database for accurate calorie counting.
