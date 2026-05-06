<!-- generated-by: gsd-doc-writer -->
# Phase 2: Virtual Fridge & Inventory - Research

**Researched:** 2026-05-05
**Domain:** Inventory Management, Autocomplete Systems
**Confidence:** HIGH

## Summary
Faza 2 skupia się na zarządzaniu zapasami jedzenia użytkownika. Kluczowym elementem jest balans między wygodą wprowadzania danych (autocomplete) a prostotą implementacji. Wykorzystamy MongoDB do przechowywania stanów lodówek oraz Fuse.js do wydajnego wyszukiwania podpowiedzi po stronie serwera z lokalnej bazy składników.

**Primary recommendation:** Użyj lokalnego pliku JSON z ~500 najpopularniejszymi składnikami w języku polskim dla autocomplete, aby uniknąć opóźnień i limitów zewnętrznych API w fazie MVP.

## Architectural Responsibility Map
| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| Przechowywanie stanów | Database (MongoDB) | — | Trwałość danych inwentarza. |
| Autocomplete Logic | API / Backend | Memory | Szybkie filtrowanie listy składników przy użyciu Fuse.js. |
| Walidacja dodawania | Shared Lib (Zod) | API / Backend | Zapewnienie poprawności nazw i ilości składników. |
| UI Lodówki | Browser / Client | — | Interaktywna lista z funkcją usuwania i filtrowania. |

## Standard Stack
### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| mongoose | ^8.0.0 | ODM | Integracja z MongoDB, obsługa schematów. |
| fuse.js | ^7.3.0 | Fuzzy Search | Lekka biblioteka do wyszukiwania rozmytego w JSON. |
| zod | ^3.23.0 | Walidacja | Spójna walidacja danych wejściowych (shared). |

## Autocomplete Strategy
**Źródło danych:** 
1. **Opcja A (Rekomendowana):** Statyczny plik `ingredients-pl.json` zawierający podstawowe produkty (warzywa, owoce, nabiał, mięsa). Pozwala na działanie offline kontenera i zero kosztów.
2. **Opcja B:** Open Food Facts API (PL dataset). Bardziej rozbudowane, ale wymaga obsługi błędów sieciowych i asynchroniczności.

**Implementacja:**
W `fridge-service` ładujemy listę do pamięci przy starcie:
```typescript
const ingredients = JSON.parse(fs.readFileSync('./data/ingredients-pl.json', 'utf-8'));
const fuse = new Fuse(ingredients, { keys: ['name'], threshold: 0.3 });
```

## Recommended Project Structure
```
services/fridge-service/
├── src/
│   ├── models/
│   │   └── FridgeItem.ts    # Schema: userId, ingredientName, addedAt
│   ├── routes/
│   │   └── fridge.ts        # GET, POST, DELETE endpoints
│   └── data/
│       └── ingredients.json # Base list for autocomplete
packages/shared/
└── src/schemas/
    └── fridge.ts           # AddIngredientSchema
```

## Common Pitfalls
- **Case Sensitivity:** Zawsze normalizuj nazwy składników do małych liter przed zapisem i wyszukiwaniem.
- **Duplicate Items:** Decyzja projektowa: czy dodanie "Pomidor" dwa razy tworzy dwa wpisy, czy sumuje? (Dla v1: pozwalamy na duplikaty/osobne wpisy dla uproszczenia).
- **Large Autocomplete Payloads:** Nigdy nie zwracaj całej listy. Ogranicz wyniki do top 10 przy użyciu `.slice(0, 10)`.

## Code Examples
### Shared Zod Schema
```typescript
export const AddIngredientSchema = z.object({
  name: z.string().min(2, "Nazwa składnika jest za krótka").max(50),
});
```

### Fridge Model
```typescript
const FridgeItemSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, required: true, index: true },
  name: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});
```

## Validation Architecture
| Req ID | Behavior | Test Type | Automated Command |
|--------|----------|-----------|-------------------|
| REQ-FRID-01 | Dodawanie składnika | Integration | `supertest POST /api/fridge` |
| REQ-FRID-02 | Lista składników | Integration | `supertest GET /api/fridge` |
| REQ-FRID-03 | Usuwanie składnika | Integration | `supertest DELETE /api/fridge/:id` |
