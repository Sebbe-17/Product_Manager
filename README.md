# Product Manager – Web API
Denna Readme-fil har skapats med hjälp av AI för att spara tid.

## Om projektet

Product Manager är ett webbprojekt där syftet är att utveckla ett Web API för att hantera produkter genom ett användargränssnitt.

Applikationen gör det möjligt att lägga till, visa, redigera och ta bort produkter genom ett användargränssnitt som kommunicerar med backend via ett Web API.

Backend är utvecklad med JavaScript och Express och använder SQLite som databas för att lagra produktinformation.

Projektet använder CRUD-funktionalitet (Create, Read, Update, Delete) för att hantera produkter.

## Funktioner

- Hämta och visa alla produkter.
- Lägga till nya produkter.
- Uppdatera befintliga produkter.
- Ta bort produkter.
- Spara produktinformation i en SQLite-databas.
- Uppdatera produkttabellen dynamiskt utan att ladda om sidan.
- Visa felmeddelanden om ett API-anrop misslyckas.
- Validera formulär så att alla fält är ifyllda och priset är ett positivt tal.

## Produktinformation

Varje produkt innehåller följande information:

- **ID** – Unikt ID för produkten.
- **Produktnamn** – Produktens namn.
- **SKU** – Unik produktkod.
- **Pris** – Produktens pris.
- **Beskrivning** – En beskrivning av produkten.

## Tekniker

Projektet använder följande tekniker:

- **HTML** – Struktur för användargränssnittet.
- **CSS** – Styling och layout för användargränssnittet.
- **JavaScript** – Programmeringsspråk.
- **Node.js** – Körmiljö för JavaScript på serversidan.
- **Express** – Ramverk för att bygga backend och Web API.
- **SQLite** – Databas för att lagra produktinformation.
- **SQL** – Används för att skapa och hantera databastabeller.
- **Git** – Versionshantering av projektets kod.

## API – CRUD-funktionalitet

| HTTP-metod | Endpoint | Funktion |
|---|---|---|
| GET | `/api/products` | Hämtar alla produkter |
| POST | `/api/products` | Skapar en ny produkt |
| PUT | `/api/products/:id` | Uppdaterar en befintlig produkt |
| DELETE | `/api/products/:id` | Tar bort en produkt |

## Databas

Projektet använder SQLite för att lagra produktinformation.

En SQL-fil ingår i projektet och innehåller SQL-satser för att skapa de tabeller som behövs i databasen.

Produktens namn, SKU, pris och beskrivning sparas i databasen.

## Installation och uppstart

1. Klona projektet från GitHub:

   ```bash
   git clone <projektets-github-adress>
   ```

2. Gå till projektmappen:

   ```bash
   cd <projektnamn>
   ```

3. Installera projektets beroenden:

   ```bash
   npm install
   ```

4. Starta servern:

   ```bash
   npm start
   npm run dev
   ```

## Versionshantering

Git används för att versionshantera projektets kod.

Ändringar sparas med commits under utvecklingens gång. GitHub används för att lagra projektet online och visa projektets commit-historik.