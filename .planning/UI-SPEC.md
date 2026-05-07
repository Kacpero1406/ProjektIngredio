# Kontrakt Projektowy UI (UI-SPEC) - Projekt Ingredio

Ten dokument definiuje kontrakt wizualny i interakcyjny dla całkowitego odświeżenia aplikacji Ingredio. Skupia się na nowoczesnej estetyce, przejrzystości i "żywym" interfejsie typu "Kitchen-Ready".

## 1. Wytyczne Ogólne
- **Styl**: Glassmorphism (szklany interfejs), głębokie gradienty mesh, nowoczesny Dark Mode.
- **Odczucia**: Czystość, profesjonalizm, świeżość (motyw warzywny/kuchenny), "Alive" feel dzięki mikroruchom.
- **Technologia**: React 19, Tailwind CSS 4, Framer Motion.
- **Język**: Polski (wszystkie etykiety i komunikaty).

## 2. Typografia
Wybrane fonty muszą zapewniać maksymalną czytelność w warunkach kuchennych (np. urządzenie na stojaku).

| Element | Font | Rozmiar | Waga | Wysokość linii |
|---------|------|---------|------|----------------|
| Nagłówek (H1) | Poppins / Inter | 28px | 600 (Semibold) | 1.2 |
| Podtytuł (H2) | Poppins / Inter | 20px | 600 (Semibold) | 1.3 |
| Tekst Główny (Body) | Inter | 16px | 400 (Regular) | 1.6 |
| Podpisy (Caption) | Inter | 14px | 400 (Regular) | 1.4 |

## 3. Paleta Kolorystyczna (Zasada 60/30/10)

Zastosowanie motywu "Emerald Glass" – głęboka zieleń z efektami przezroczystości.

| Typ | Procent | Kolor (Hex/RGBA) | Zastosowanie |
|-----|---------|------------------|--------------|
| **Dominujący** | 60% | `#050807` | Główne tło (Głęboka czerń z odcieniem zieleni). |
| **Drugoplanowy** | 30% | `rgba(16, 185, 129, 0.05)` | Panele Glassmorphism, karty przepisów, Sidebar. |
| **Akcent** | 10% | `#10B981` | Przyciski CTA, ikony aktywne, akcenty wizualne. |
| **Błąd** | - | `#EF4444` | Stany błędu, usuwanie składników. |
| **Ostrzeżenie** | - | `#F59E0B` | Niskie stany magazynowe, braki w przepisach. |

## 4. Spacing i Układ (Layout)
- **Skala Spacingu**: Standardowa skala 8px: 4, 8, 16, 24, 32, 48, 64.
- **Touch Targets**: Wszystkie przyciski interaktywne muszą mieć min. 48px wysokości/szerokości.
- **Border Radius**: 
  - Karty/Panele: 20px (miękki, nowoczesny wygląd).
  - Przyciski/Inputy: 12px.
- **Efekty**: `backdrop-filter: blur(16px)` dla wszystkich elementów drugoplanowych.

## 5. Copywriting (Język Polski)

| Element | Treść |
|---------|-------|
| Główny CTA (Dashboard) | "Zajrzyj do lodówki" |
| Przycisk Generowania | "Wyczaruj przepis (AI)" |
| Pusta lodówka | "Twoja lodówka jest pusta. Dodaj składniki, aby zacząć gotować bez marnowania!" |
| Błąd API | "Nie udało się połączyć z kuchnią. Sprawdź połączenie." |
| Usunięcie produktu | "Wykorzystano / Usunięto" |

## 6. Interakcje (Framer Motion)
- **Dashboard Stats**: Liczniki animowane (od 0 do wartości docelowej).
- **Inventory Grid**: Animacja typu `staggerChildren` przy wchodzeniu na stronę lodówki.
- **Swipe Actions**: (Mobile) Przesunięcie w lewo na produkcie, aby go usunąć.
- **Loading**: Pulsujący szkielet (Skeleton) w kształcie naczynia lub produktu.

## 7. Rejestr Komponentów (shadcn)
- **Registry**: shadcn official (Slate preset).
- **Bloki do wdrożenia**: 
  - `Data Table` (dla listy lodówki w wersji deskryptywnej).
  - `Card` (customized with glass effect).
  - `Sheet` (dla mobilnego menu i szybkich akcji).
  - `Toast` (dla potwierdzeń dodania/usunięcia).

## 8. Bezpieczeństwo i Dostępność
- Kontrast tekstu min. 4.5:1 dla tekstu body.
- Wsparcie dla nawigacji klawiaturą (wyraźne Focus States w kolorze Emerald).
- Obsługa czytników ekranu dla dynamicznie generowanych przepisów.

---
**Status:** draft
**Opracowano:** 2026-05-07
**Źródła:** PROJECT.md, REQUIREMENTS.md
