# Requirements: Ingredio v1

## v1 Requirements

### Infrastructure & Orchestration (INF)
- [ ] **REQ-INF-01**: Orkiestracja mikroserwisów (Auth, Fridge, Recipe) oraz MongoDB za pomocą Docker Compose.
- [ ] **REQ-INF-02**: Współdzielone schematy walidacji (Zod) pomiędzy serwisami.

### Authentication (AUTH)
- [ ] **REQ-AUTH-01**: Rejestracja i logowanie użytkownika (E-mail/Hasło).
- [ ] **REQ-AUTH-02**: Generowanie i weryfikacja tokenów JWT dla dostępu do mikroserwisów.

### Virtual Fridge (FRID)
- [ ] **REQ-FRID-01**: Dodawanie składnika do lodówki (wpisywanie tekstu z autouzupełnianiem z prostej bazy).
- [ ] **REQ-FRID-02**: Wyświetlanie listy wszystkich składników w wirtualnej lodówce użytkownika.
- [ ] **REQ-FRID-03**: Usuwanie składników z lodówki.

### AI Recipe Engine (RECI)
- [ ] **REQ-RECI-01**: Wybór konkretnych składników z lodówki jako bazy do przepisu.
- [ ] **REQ-RECI-02**: Generowanie przepisu przez OpenAI AI na podstawie wybranych składników (Structured Output JSON).
- [ ] **REQ-RECI-03**: Funkcja "Smart Supplement" (toggle): generowanie przepisów wymagających dokupienia max 2-3 brakujących produktów.
- [ ] **REQ-RECI-04**: Automatyczne ignorowanie podstawowych produktów (woda, sól, pieprz) w procesie selekcji składników dla AI.

### Favorites & UI (UI)
- [ ] **REQ-UI-01**: Możliwość zapisania wygenerowanego przepisu w profilu użytkownika.
- [ ] **REQ-UI-02**: Przeglądanie listy zapisanych (ulubionych) przepisów.
- [ ] **REQ-UI-03**: Responsywny interfejs webowy (React) umożliwiający płynną obsługę lodówki i przepisów.

## v2 Requirements (Deferred)
- **REQ-V2-01**: Zaawansowane skanowanie paragonów/kodów kreskowych.
- **REQ-V2-02**: Pełna zakładka "Lista Zakupów" z integracją z lodówką.
- **REQ-V2-03**: Rozbudowana personalizacja (diety, kuchnie świata, poziomy trudności).
- **REQ-V2-04**: Tryb nocny (Dark Mode).
- **REQ-V2-05**: Powiadomienia o kończącej się dacie ważności produktów.

## Out of Scope
- **Publiczne udostępnianie przepisów** — Skupiamy się na prywatnej lodówce użytkownika.
- **Aplikacja mobilna (Native)** — Budujemy wersję webową (PWA/Responsive).
- **Integracja ze sklepami online** — Poza zakresem projektu studenckiego.

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| REQ-INF-01 | Phase 1 | Pending |
| REQ-INF-02 | Phase 1 | Pending |
| REQ-AUTH-01 | Phase 1 | Pending |
| REQ-AUTH-02 | Phase 1 | Pending |
| REQ-FRID-01 | Phase 2 | Pending |
| REQ-FRID-02 | Phase 2 | Pending |
| REQ-FRID-03 | Phase 2 | Pending |
| REQ-RECI-01 | Phase 3 | Pending |
| REQ-RECI-02 | Phase 3 | Pending |
| REQ-RECI-03 | Phase 3 | Pending |
| REQ-RECI-04 | Phase 3 | Pending |
| REQ-UI-01 | Phase 3 | Pending |
| REQ-UI-02 | Phase 3 | Pending |
| REQ-UI-03 | Phase 3 | Pending |

---
*Last updated: 4 maja 2026 after requirements definition*
