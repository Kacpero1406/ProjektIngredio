# Phase 1: Infrastructure & Authentication - Research

**Researched:** 2026-05-05
**Domain:** Microservices, Infrastructure, Authentication
**Confidence:** HIGH

## Summary

Faza 1 projektu Ingredio koncentruje się na budowie fundamentów architektury mikroserwisowej oraz implementacji bezpiecznego systemu uwierzytelniania. Głównym wyzwaniem jest stworzenie środowiska, które jest łatwe w rozwoju (student project) przy zachowaniu separacji usług. Rekomendowane podejście opiera się na **npm workspaces** do zarządzania monorepo, co pozwala na łatwe współdzielenie schematów Zod bez publikowania paczek. Uwierzytelnianie zostanie oparte na **JWT z współdzielonym kluczem (shared secret)**, co jest najprostszym i wystarczającym rozwiązaniem dla tego typu skali.

**Primary recommendation:** Użyj monorepo opartego na `npm workspaces` z folderami `services/` dla mikroserwisów i `packages/` dla wspólnej logiki (Zod).

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| Orkiestracja | Infrastruktura | — | Docker Compose zarządza cyklem życia i siecią usług. |
| Rejestracja/Logowanie | API/Backend (Auth) | Database | Auth-service obsługuje hasła i wystawianie tokenów. |
| Walidacja danych | API/Backend | Shared Lib (Zod) | Serwisy używają schematów z `packages/shared`. |
| Kontrola dostępu | API/Backend | — | Każdy serwis weryfikuje JWT lokalnie (shared secret). |
| Interfejs użytkownika | Browser / Client | — | Aplikacja React do interakcji z użytkownikiem. |

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| express | ^5.2.1 | Framework backendowy | Najnowsza stabilna wersja, wsparcie dla async/await bez middleware. [VERIFIED: npm] |
| zod | ^3.23.0 | Walidacja schematów | Standard de-facto w ekosystemie TS/JS dla walidacji. [VERIFIED: npm] |
| react | ^19.0.0 | Frontend | Najnowsza wersja React z natywnym wsparciem dla Actions. [VERIFIED: npm] |
| mongodb | ^8.0.0 | Baza danych | Skalowalna baza dokumentowa, wymóg projektowy. [ASSUMED] |
| mongoose | ^8.0.0 | ODM dla MongoDB | Najpopularniejszy mapper dla Node.js. [VERIFIED: npm] |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|--------------|
| jsonwebtoken | ^9.0.0 | Obsługa tokenów JWT | Tworzenie i weryfikacja tokenów dostępu. |
| bcryptjs | ^2.4.3 | Haszowanie haseł | Bezpieczne przechowywanie haseł użytkowników. |
| nodemon | ^3.1.0 | Hot-reload | Automatyczny restart serwisu podczas developmentu. |
| cors | ^2.8.5 | Cross-Origin Resource Sharing | Umożliwienie komunikacji React -> Backend. |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| npm workspaces | Turborepo | Turbo dodaje cache buildów, ale jest bardziej złożone w konfiguracji początkowej. |
| Shared Secret | API Gateway (Kong) | Gateway lepiej separuje auth, ale jest zbyt trudny w konfiguracji na start projektu studenckiego. |

**Installation:**
```bash
# Root monorepo
npm init -y
# Dodanie workspace w package.json: "workspaces": ["services/*", "packages/*"]
```

## Architecture Patterns

### Recommended Project Structure
```
ingredio/
├── services/
│   ├── auth-service/       # Rejestracja, login, JWT
│   ├── fridge-service/     # Zarządzanie składnikami
│   └── recipe-service/     # Integracja z AI
├── packages/
│   └── shared/             # Schematy Zod, wspólne middleware
├── docker-compose.yaml     # Główna orkiestracja
└── package.json            # Konfiguracja workspaces
```

### Pattern 1: Shared Zod Package via Workspaces
**What:** Definiowanie schematów w `packages/shared` i importowanie ich jako lokalnych paczek.
**When to use:** Zawsze, gdy frontend i backend (lub dwa serwisy) muszą walidować te same dane (np. `UserLoginSchema`).
**Example:**
```typescript
// packages/shared/index.ts
import { z } from 'zod';
export const UserLoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});
```
*In auth-service package.json:* `"dependencies": { "@ingredio/shared": "*" }`

### Anti-Patterns to Avoid
- **Hardcoding URLs:** Nie używaj `localhost:3001` wewnątrz kontenerów. Używaj nazw serwisów z Docker Compose (np. `http://auth-service:3001`).
- **Storing Secrets in Git:** Nigdy nie commituj `JWT_SECRET`. Używaj `.env` i `.env.example`.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Haszowanie haseł | Własny algorytm SHA | `bcryptjs` | Bcrypt ma wbudowany salt i jest odporny na brute-force. |
| Walidacja JWT | `atob()` + check | `jsonwebtoken` | Poprawna weryfikacja podpisu cyfrowego jest kluczowa dla bezpieczeństwa. |
| Walidacja danych | Regexy / Ify | `zod` | Zapewnia spójność typów i czytelne błędy walidacji. |

## Common Pitfalls

### Pitfall 1: Docker Volume Hot-Reloading
**What goes wrong:** Zmiany w kodzie na hostu nie restartują kontenera.
**Why it happens:** Nodemon nie zawsze poprawnie wykrywa eventy systemu plików przez montowane wolumeny (szczególnie na Windows/WSL2).
**How to avoid:** Użyj flagi `-L` (legacy watch) w nodemon: `nodemon -L src/index.ts`.

### Pitfall 2: Circular Dependencies w Workspaces
**What goes wrong:** Serwis A zależy od Shared, a Shared próbuje importować coś z A.
**How to avoid:** Paczka `shared` powinna być "leaf" w grafie zależności — nie może zależeć od żadnego mikroserwisu.

## Code Examples

### JWT Validation Middleware (Shared)
```typescript
// packages/shared/auth.ts
import jwt from 'jsonwebtoken';

export const authMiddleware = (secret: string) => (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No token provided' });

  try {
    const decoded = jwt.verify(token, secret);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ error: 'Invalid or expired token' });
  }
};
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| callbacks | async/await (native) | Node 7.6+ | Brak "callback hell", czystszy kod. |
| Joi walidacja | Zod | ~2022 | Lepsza integracja z TypeScript (Type Inference). |
| Docker links | Docker Networks | v2+ | Izolacja sieciowa i DNS per serwis. |

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | MongoDB 8.0 jest stabilne i dostępne | Standard Stack | Konieczność downgrade do 7.0 jeśli drivery nie będą kompatybilne. |
| A2 | Shared Secret jest akceptowalny | Summary | User może wymagać bardziej zaawansowanego Auth (np. Auth0), co zmieni scope. |

## Open Questions

1. **Gdzie przechowywać klucz OpenAI?**
   - Rekomendacja: W `recipe-service/.env` lub głównym `.env` wstrzykiwanym przez Docker Compose.
2. **Czy frontend ma być w tym samym monorepo?**
   - Rekomendacja: Tak, jako `apps/frontend` lub `services/frontend` dla spójności Zod.

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Docker | Infrastruktura | ✓ | 24+ | Manualne uruchamianie procesów |
| Node.js | Środowisko | ✓ | 20+ | — |
| npm | Workspaces | ✓ | 10+ | yarn/pnpm |

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | Vitest |
| Config file | `vitest.config.ts` |
| Quick run command | `npm test --workspace=auth-service` |

### Phase Requirements → Test Map
| Req ID | Behavior | Test Type | Automated Command |
|--------|----------|-----------|-------------------|
| REQ-INF-01 | Wszystkie serwisy wstają | Smoke Test | `docker-compose ps` i check statusów |
| REQ-INF-02 | Shared Zod działa | Unit | `vitest packages/shared` |
| REQ-AUTH-01 | Rejestracja usera | Integration | `supertest` POST /register |
| REQ-AUTH-02 | Weryfikacja JWT | Integration | `supertest` GET /protected z tokenem |

## Security Domain

### Applicable ASVS Categories

| ASVS Category | Applies | Standard Control |
|---------------|---------|-----------------|
| V2 Authentication | Tak | Haszowanie haseł bcrypt, blokada po kilku próbach (opcjonalnie). |
| V3 Session Management | Tak | JWT z krótkim czasem życia (np. 1h). |
| V5 Input Validation | Tak | Zod na każdym punkcie wejścia (API). |
| V6 Cryptography | Tak | Użycie standardowych bibliotek (jsonwebtoken). |

### Known Threat Patterns for Node/Express

| Pattern | STRIDE | Standard Mitigation |
|---------|--------|---------------------|
| NoSQL Injection | Tampering | Mongoose (zapytania parametryzowane) + Zod. |
| JWT Secret Leak | Information Disclosure | .env poza gitem, silne klucze w prod. |

## Sources

### Primary (HIGH confidence)
- [Context7] - Express 5, React 19 capabilities
- [Official docs] - npm workspaces, Docker Compose volumes
- [Official docs] - MongoDB 8.0 release notes

### Secondary (MEDIUM confidence)
- Blog posts o monorepo node.js (2024-2025)
- GitHub examples dla shared Zod packages
