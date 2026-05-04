# Research Summary: Ingredio

**Domain:** Food Waste Minimization & AI Recipes
**Researched:** May 2026
**Overall confidence:** HIGH

## Executive Summary

Ingredio is a microservices-based application designed to reduce food waste through a "Virtual Fridge" and AI-generated recipes. The research confirms that a stack consisting of **React 19**, **Express 5**, and **MongoDB 8.0** is the optimal choice for 2025+, providing high development speed and a modern feature set (like the React Compiler and native Promise support in Express).

The core technical challenge lies in managing the boundaries between microservices and ensuring reliable, structured output from the OpenAI API. By using **Zod** for schema validation and **Docker Compose** for orchestration, the project can maintain a professional architecture while remaining manageable for a student-level development team.

## Key Findings

**Stack:** React 19 (Frontend), Node 22/Express 5 (Backend), MongoDB 8 (Database), OpenAI 6.x SDK.
**Architecture:** 3 Services (Auth, Fridge, Recipe) + API Gateway, communicating via REST and sharing schemas via a local Zod package.
**Critical pitfall:** AI response inconsistency and hallucination, addressed by using OpenAI "Structured Outputs" and Zod validation.

## Implications for Roadmap

Based on research, the suggested phase structure is:

1. **Phase 1: Infrastructure & Shared Core** - Setting up the monorepo, Docker Compose, and the shared Zod schema package.
2. **Phase 2: Auth & Fridge Services** - Implementing the foundation (users and ingredient storage) to enable AI context.
3. **Phase 3: AI Recipe Engine** - Integrating OpenAI with strict JSON output and implementing the "Intelligent Refill" logic.
4. **Phase 4: Frontend Integration** - Building the React 19 UI using the new compiler and Tailwind 4.0.

**Phase ordering rationale:**
- Infrastructure must come first to establish the microservice communication patterns.
- Fridge logic is a dependency for the Recipe service (which needs to know what ingredients are available).

**Research flags for phases:**
- Phase 3: Likely needs deeper research on **Prompt Engineering** to ensure "Intelligent Refill" logic works consistently without halluciation.

## Confidence Assessment

| Area | Confidence | Notes |
|------|------------|-------|
| Stack | HIGH | Versions are current and stable (2025/2026 target). |
| Features | HIGH | Based on successful apps in the domain (SuperCook). |
| Architecture | MEDIUM | Microservices add overhead; requires discipline with Docker networking. |
| Pitfalls | HIGH | Common LLM and microservice issues are well-documented. |

## Gaps to Address

- **Ingredient Dataset**: A pre-defined list of common ingredients is needed for autocomplete.
- **Cost Estimation**: Need to monitor token usage during development to stay within API limits.
