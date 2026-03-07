# 📄 Dokumentacja Techniczna – Projekt "Mazurska Przystań"

**Zespół:** Mikołaj Bazis - Markuszewski
**Klasa:** 3 Technikum
**Data:** 07.03.2026

---
## 1. Analiza wymagań klienta
Na podstawie e-maila od Kierownika Przystani, aplikacja musi realizować następujące funkcje:
* **Wprowadzanie danych:** Pole na imię klienta.
* **Wybór sprzętu:** Kajak (20 zł/h), Rower wodny (35 zł/h), Żaglówka Omega (150 zł/h).
* **Ostrzeżenie:** Informacja o wymaganym patencie przy wyborze jednostki "Omega".
* **Czas wynajmu:** Wybór godzin od 1 do 8 za pomocą suwaka.
* **Opcje dodatkowe:** Kapok dla dziecka (5 zł jednorazowo) oraz instruktor (50 zł/h).
* **Płatność i regulamin:** Wybór metody (BLIK/Karta) oraz obowiązkowa akceptacja regulaminu.
* **Dynamiczna cena:** Koszt musi aktualizować się na żywo podczas zmiany opcji.

---
## 2. Architektura rozwiązania
Zdecydowaliśmy się na jeden główny komponent `App.tsx`, ponieważ:
* Projekt ma charakter jednostronicowego kalkulatora (SPA).
* Ułatwia to zarządzanie stanem i przesyłanie danych między formularzem a podsumowaniem.
* Struktura jest przejrzysta i podzielona na sekcje JSX (Header, Form, Summary).

---
## 3. Zarządzanie stanem (`useState`)
(Tę tabelę uzupełnimy w pełni po napisaniu kodu logicznego).

| Nazwa zmiennej stanu | Typ danych | Za co odpowiada? |
| :--- | :--- | :--- |
| `name` | string | Przechowuje imię klienta |
| `boat` | string | Przechowuje typ wybranego sprzętu |
| `hours` | number | Przechowuje liczbę godzin (1-8) |
| `kapok` | boolean | Czy wybrano kapok? |
| `instructor` | boolean | Czy wybrano instruktora? |
| `terms` | boolean | Czy zaakceptowano regulamin? |

---
## 4. Algorytm obliczania ceny
(Opiszemy go szczegółowo, gdy napiszemy funkcję `calculateTotal`).
Wzór ogólny: `(Cena za sprzęt * Godziny) + (Instruktor * Godziny) + Kapok`

---
## 5. Layout i Stylizacja (`Flexbox`)
Aplikacja wykorzystuje Flexbox do zachowania responsywności:
1. `display: flex` - na głównym kontenerze, aby podzielić ekran na formularz i podsumowanie.
2. `flex-wrap: wrap` - aby na urządzeniach mobilnych sekcje układały się jedna pod drugą.
3. `justify-content: center` - do wyśrodkowania kalkulatora na stronie.

---
## 6. Wnioski z realizacji projektu (SDLC)
* **Co było najtrudniejsze?** (Uzupełnij na końcu)
* **Czego nowego się nauczyliście?** Pracy z procesem SDLC, obsługi Webhooków i GitHuba w trybie profesjonalnym.
* **Co byście zmienili?** (Uzupełnij na końcu)

---
## 7. Checklisty (Zaznacz [x])
- [ ] Aplikacja uruchamia się bez błędów (npm start).
- [ ] Konsola przeglądarki jest czysta (brak "red errors").
- [ ] Wszystkie commity są widoczne na kanale #github-feed.
- [ ] Pull Requesty zostały zaakceptowane.