# Log: Rozwój Funkcjonalności (Post-v1.0)

Ten plik zawiera chronologiczny opis pojedynczych funkcjonalności dodawanych do projektu po zakończeniu fazy MVP (v1.0). Służy jako źródło prawdy dla agentów i deweloperów o ewolucji systemu "krok po kroku".

---

## [2026-05-06] Jednostki i Ilości + Edycja Składników

**Cel:** Umożliwienie precyzyjniejszego zarządzania zawartością lodówki poprzez dodanie ilości i jednostek oraz możliwość poprawiania błędów w dodanych produktach.

### Zmiany Techniczne:
- **Shared Schema**: `AddIngredientSchema` rozszerzony o `amount` (number, positive) i `unit` (string). Dodano `UpdateIngredientSchema`.
- **Database**: Model `FridgeItem` w `fridge-service` posiada teraz pola `amount` i `unit` (oba opcjonalne).
- **API**: 
  - `POST /api/fridge` – zapisuje nowe pola.
  - `PUT /api/fridge/:id` – nowy endpoint do aktualizacji składnika.
  - `GET /api/fridge` – dodano sortowanie po dacie utworzenia (najnowsze na górze).
- **Frontend**:
  - `Fridge.tsx`: Nowy interfejs dodawania (pola Ilość i Jednostka obok Nazwy).
  - `Fridge.tsx`: Tryb edycji inline (ikona ołówka) pozwalający na zmianę wszystkich parametrów bez usuwania i ponownego dodawania.
  - `fridge.service.ts`: Obsługa nowych metod API.

### Sposób Użycia:
Użytkownik może dodać produkt wpisując tylko nazwę (np. "Mleko") lub podając parametry (np. "Mleko", "1", "l"). Każdy element na liście można edytować klikając ikonę ołówka i zatwierdzając zielonym znacznikiem.

---

## [2026-05-06] Optymalizacja Logiki AI (Pełna Lodówka & Przyprawy)

**Cel:** Większa kontrola użytkownika nad procesem generowania przepisów oraz lepsza kategoryzacja składników.

### Zmiany Techniczne:
- **Backend (Recipe Service)**:
  - Rozszerzono listę `PANTRY_STAPLES` o popularne zioła i warzywa bazowe (cebula, czosnek).
  - Zmodyfikowano prompt systemowy: Przyprawy i dodatki są teraz wyraźnie separowane i zawsze oznaczane jako `isStaple: true`.
  - Usunięto sztywny limit 3 składników dla `Smart Supplement` – AI dobiera teraz tyle, ile potrzeba do sensownego dania.
  - Wprowadzono restrykcyjną obsługę `unselectedIngredients`: jeśli lista jest pusta, AI ma zakaz używania produktów z lodówki, których użytkownik nie zaznaczył.
- **Frontend**:
  - Dodano przełącznik **"Pełna lodówka"** (domyślnie wyłączony). Gdy jest wyłączony, system przesyła pustą listę produktów dodatkowych, zmuszając AI do użycia tylko zaznaczonych.
  - Zmieniono opisy przełączników na bardziej czytelne.
  - W widoku przepisu zmieniono nagłówek "Dodatki z szafki" na **"Przyprawy i dodatki"**.
  - Przycisk generowania zmienił nazwę na **"Generuj Przepis"**.

### Sposób Użycia:
Domyślnie system używa tylko zaznaczonych składników + przypraw. Jeśli użytkownik chce, aby AI "przejrzało" całą jego lodówkę i dobrało pasujące rzeczy, których sam nie zaznaczył, może włączyć opcję "Pełna lodówka".

---

## [2026-05-06] Poprawki Klasyfikacji Składników i Jednostek

**Cel:** Rozwiązanie problemu losowej kategoryzacji produktów (np. cebula/czosnek jako przyprawy) oraz brakujących jednostek w przepisie.

### Zmiany Techniczne:
- **Backend (Recipe Service)**:
  - Usunięto cebulę i czosnek z listy `PANTRY_STAPLES` – są teraz traktowane jako normalne składniki.
  - Usztywniono instrukcje dla AI: flagę `isStaple: true` mogą otrzymać TYLKO przyprawy i podstawowe płyny/tłuszcze.
  - Wymuszono na AI podawanie jednostek (g, szt, ml, łyżeczka itp.) w osobnym polu `unit` i czystych liczb w polu `amount`.
- **Frontend**:
  - Zaktualizowano renderowanie listy składników w przepisie, aby wyświetlały zarówno ilość, jak i jednostkę (np. "2 szt.", "500 g").
  - Poprawiono wyświetlanie jednostek również w sekcji "Przyprawy i dodatki".

### Sposób Użycia:
Wygenerowane przepisy są teraz bardziej czytelne dzięki jasnym miarom. Składniki takie jak cebula czy czosnek pojawiają się na głównej liście składników, co ułatwia śledzenie ich posiadania (isOwned).

---

## [2026-05-06] Filtry Generowania Przepisów

**Cel:** Umożliwienie użytkownikowi personalizacji generowanego przepisu poprzez określenie czasu, trudności, diety, kuchni oraz typu posiłku.

### Zmiany Techniczne:
- **Frontend**:
  - Dodano stan `filters` przechowujący preferencje użytkownika.
  - Wprowadzono nową sekcję UI w generatorze z 5 listami wyboru (Czas, Trudność, Dieta, Kuchnia, Typ posiłku).
  - Zaktualizowano serwis API, aby przesyłał obiekt filtrów do backendu.
- **Backend (Recipe Service)**:
  - Rozszerzono endpoint `/generate` o obsługę obiektu filtrów.
  - Zaktualizowano prompt AI: wprowadzono sekcję "WYMAGANIA DODATKOWE", która instruuje AI o konieczności bezwzględnego przestrzegania wybranych filtrów (np. dieta wegetariańska wyklucza mięso nawet jeśli jest wybrane z lodówki).
  - AI dopasowuje teraz poziom skomplikowania instrukcji i czas przygotowania do wybranych filtrów.

### Sposób Użycia:
Przed kliknięciem "Generuj Przepis", użytkownik może (ale nie musi) wybrać z list rozwijanych swoje preferencje. Domyślnie wszystkie filtry są ustawione na "Dowolny", co zachowuje dotychczasową swobodę AI.

---

## [2026-05-06] Zarządzanie Sesją i Profil Użytkownika

**Cel:** Poprawa UX poprzez wizualną informację o zalogowanym użytkowniku oraz umożliwienie bezpiecznego wylogowania z aplikacji.

### Zmiany Techniczne:
- **Frontend (AuthContext)**:
  - Zaimplementowano funkcję `decodeJWT` (bez zewnętrznych bibliotek), która wyciąga dane o użytkowniku (ID i Email) z tokena JWT zapisanego w `localStorage`.
  - Rozszerzono stan `AuthContext` o obiekt `user`, dostępny w całej aplikacji przez hook `useAuth`.
- **Frontend (Layout)**:
  - **Desktop**: Dodano w nagłówku sekcję profilu z ikoną użytkownika i adresem email oraz przycisk "Wyloguj" z ikoną.
  - **Mobile**: Dodano przycisk "Wyloguj" do dolnego paska nawigacji oraz subtelną belkę z informacją "Zalogowany jako: [email]".
  - Zastosowano spójną stylistykę (zielone akcenty dla profilu, czerwone dla wylogowania).

### Sposób Użycia:
Po zalogowaniu, użytkownik zawsze widzi swój adres email w górnym rogu (lub na dole na telefonie). Kliknięcie "Wyloguj" czyści token z pamięci przeglądarki i przenosi do ekranu logowania.

---

## [2026-05-06] Głosowe Dodawanie Składników (Whisper & GPT-4o)

**Cel:** Maksymalne uproszczenie wprowadzania produktów do lodówki poprzez wykorzystanie mowy.

### Zmiany Techniczne:
- **Shared Schema**: Dodano `VoiceIngredientsSchema` dla strukturyzowanych danych z AI.
- **Recipe Service (STT/NLP)**:
  - Zaimplementowano obsługę przesyłania plików audio (`multer`).
  - Zintegrowano model **OpenAI Whisper** do precyzyjnej transkrypcji mowy (język polski).
  - Wykorzystano **GPT-4o Structured Outputs** do zamiany tekstu na listę obiektów (nazwa, ilość, jednostka).
- **Fridge Service**:
  - Dodano endpoint `POST /batch` pozwalający na masowe dodawanie wielu produktów w jednym zapytaniu.
- **Frontend**:
  - Wdrożono nagrywanie dźwięku w przeglądarce (`MediaRecorder API`).
  - Dodano przycisk mikrofonu z wizualną sygnalizacją nagrywania (pulsowanie).
  - Wprowadzono system komunikatów o statusie ("Analizowanie mowy przez AI...").
  - Automatyczne odświeżanie listy po rozpoznaniu i dodaniu produktów.

### Sposób Użycia:
Użytkownik klika ikonę mikrofonu w zakładce Lodówka, mówi np. "Dwa litry mleka, pół kilo mąki i sól", po czym ponownie klika mikrofon. System automatycznie rozpozna produkty i doda je do listy z poprawnymi jednostkami.

---
