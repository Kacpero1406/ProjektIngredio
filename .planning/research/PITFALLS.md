# Domain Pitfalls

**Domain:** Food Waste Minimization & AI Recipes
**Researched:** May 2026

## Critical Pitfalls

### Pitfall 1: OpenAI Response Inconsistency
**What goes wrong:** AI returns a recipe that is missing steps, contains hallucinations (e.g., "cook for 400 hours"), or fails to follow the requested JSON format.
**Why it happens:** LLMs are probabilistic. Small changes in prompt or model version can break the UI if it expects a strict structure.
**Prevention:** Use **JSON Mode** or **Function Calling** (Structured Outputs) in the OpenAI SDK. Always validate the AI response with **Zod** before sending it to the frontend.

### Pitfall 2: High Latency in Recipe Generation
**What goes wrong:** User clicks "Generate" and waits 15+ seconds. The UI looks frozen or the request times out.
**Prevention:** Implement a clear loading state in the React frontend. Consider using **Server-Sent Events (SSE)** or simply a robust "Pending" UI with optimistic updates if applicable.

### Pitfall 3: Microservice Networking Complexity
**What goes wrong:** `fridge-service` can't find `auth-service` inside Docker, leading to `ECONNREFUSED`.
**Prevention:** Use a shared Docker network. Reference services by their service name in the `docker-compose.yml` (e.g., `http://auth:3000`) rather than `localhost`.

## Moderate Pitfalls

### Pitfall 1: Token Usage and Costs
**What goes wrong:** A simple "Show Recipes" button triggered multiple times by a user drains the API credit.
**Prevention:** Add a simple debounce/throttle on the frontend. Cache the last generated recipe for a user in the `Recipe Service` database.

### Pitfall 2: Authentication Desync
**What goes wrong:** User is logged out but the frontend still shows the "Virtual Fridge" with stale data.
**Prevention:** Use TanStack Query's `onError` global handler to redirect to `/login` when a 401 response is received from any service.

## Minor Pitfalls

### Pitfall 1: Autocomplete Noise
**What goes wrong:** User types "Tom" and gets "Tomahawk Steak" instead of "Tomato".
**Prevention:** Use a curated list of top 500 ingredients for the autocomplete, rather than a generic dictionary.

## Phase-Specific Warnings

| Phase Topic | Likely Pitfall | Mitigation |
|-------------|---------------|------------|
| **Phase 1: Setup** | Docker Networking | Test connectivity between containers early using `curl` inside the container. |
| **Phase 2: Fridge** | State Sync | Ensure React state updates immediately (optimistic) and then syncs with the backend. |
| **Phase 3: Recipe** | Hallucinations | Use a strict system prompt ("You are a master chef. Output ONLY JSON. Do not include chat.") |

## Sources
- OpenAI Cookbook for Structured Outputs.
- Community discussions on "Dockerizing Microservices".
