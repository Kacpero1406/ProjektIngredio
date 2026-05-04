# Ingredio

## What This Is

Aplikacja webowa mająca na celu minimalizację marnowania żywności poprzez inteligentne zarządzanie "wirtualną lodówką". Użytkownicy mogą dodawać posiadane składniki, a system, wykorzystując AI, generuje na ich podstawie przepisy kulinarne, pozwalając na optymalne wykorzystanie dostępnych zasobów.

## Core Value

Zmniejszenie marnowania jedzenia poprzez ułatwienie użytkownikom przygotowania posiłków z tego, co już mają w domu, przy minimalnym wysiłku decyzyjnym.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] **Wirtualna Lodówka**: Dodawanie i usuwanie składników poprzez wpisywanie tekstu (z podpowiedziami).
- [ ] **Generowanie Przepisów (AI)**: Tworzenie przepisów na podstawie wybranych składników z lodówki (użycie OpenAI API).
- [ ] **Inteligentne Uzupełnianie**: Przycisk "toggle" pozwalający na generowanie przepisów wymagających dokupienia niewielkiej liczby brakujących składników.
- [ ] **Ulubione**: Możliwość zapisywania i przeglądania ulubionych przepisów.
- [ ] **Struktura Mikroserwisowa**: Podział na serwisy Auth, Fridge i Recipe komunikujące się przez REST API.
- [ ] **Konteneryzacja**: Uruchamianie całego środowiska (serwisy + MongoDB) za pomocą Docker Compose.

### Out of Scope

- [ ] **Zaawansowane Skanowanie** — (v1) Skanowanie paragonów i kodów kreskowych odłożone na później.
- [ ] **Lista Zakupów** — (v1) Osobna zakładka listy zakupów z interakcjami zostanie dodana w kolejnych wersjach.
- [ ] **Rozbudowana Personalizacja** — (v1) Kategorie, poziomy trudności i diety jako sztywne filtry zostaną dodane później.
- [ ] **Pełna Analityka** — (v1) Statystyki marnowania jedzenia poza zakresem MVP.
- [ ] **Tryb Offline dla Ulubionych** — (v1) Wymagana łączność z serwerem.

## Context

Projekt realizowany na studia, co oznacza priorytet dla czytelnej architektury i demonstracji technologii (mikroserwisy, Docker, AI) nad pełną produkcyjną odpornością na błędy. System ma być prosty w edycji i rozwoju.

## Constraints

- **Technologia**: React (Frontend), Node.js/Express (Backend), MongoDB (Baza danych).
- **Architektura**: 3 mikroserwisy (auth-service, fridge-service, recipe-service).
- **AI**: Integracja z OpenAI API (klucz przechowywany w `.env`).
- **Wdrożenie**: Docker + Docker Compose.
- **Logika składników**: Podstawowe produkty jak woda czy przyprawy nie są traktowane jako główne składniki do wyboru (uproszczenie logiki).

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Mikroserwisy | Wymóg projektowy / demonstracja architektury. | — Pending |
| Express zamiast NestJS | Prostota implementacji, edycji i rozwoju dla potrzeb projektu studenckiego. | — Pending |
| Prosta autoryzacja | Szkielet dla przyszłego systemu kont przy zachowaniu skupienia na logice lodówki w v1. | — Pending |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd:complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 4 maja 2026 after initialization*
