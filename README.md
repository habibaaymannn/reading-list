# Reading List

A local web app for keeping track of books you want to read, are reading, and have finished. Add titles and authors, update a book's status, and rate finished books from 1 to 5.

## Technology

- Backend: Java 21, Spring Boot, Maven, and PostgreSQL
- Frontend: Angular and TypeScript
- Browser acceptance specs: Playwright

Backend and frontend setup details are in [`implementation/README.md`](implementation/README.md).

## Run locally on Windows

### 1. Create the database

In pgAdmin, create a PostgreSQL database named `reading_list`. The app creates its `book` table from the checked-in schema when it starts.

### 2. Set PostgreSQL credentials

In IntelliJ, open **Run → Edit Configurations** for `ReadingListApplication` and add these environment variables, using the username and password for your PostgreSQL account:

```text
DB_USERNAME=your_postgres_username
DB_PASSWORD=your_postgres_password
```

Do not put your password in a tracked properties file or commit it to Git. The defaults are username `postgres` and password `postgres`; use the environment variables when your local credentials differ.

### 3. Start the backend

Run `implementation/backend/src/main/java/com/readinglist/ReadingListApplication.java` from IntelliJ, or open PowerShell in `implementation/backend` and run:

```powershell
mvn.cmd spring-boot:run
```

The API listens on <http://localhost:8080>.

### 4. Start the frontend

Use Node.js 22.22.3+ or 24.15.0+ with npm. Open PowerShell in `implementation/frontend` and run:

```powershell
npm install
npm run start
```

Open <http://localhost:4200>.

## Main API routes

| Method | Route | Purpose |
|---|---|---|
| `GET` | `/api/books` | List books |
| `POST` | `/api/books` | Add a book |
| `PATCH` | `/api/books/{bookId}/status` | Change reading status |
| `PUT` | `/api/books/{bookId}/rating` | Set or clear a finished book's rating |

## Browser acceptance specs

With PostgreSQL and the app prerequisites set up, run from `implementation/frontend`:

```powershell
npx playwright install chromium
npm run e2e
```

The specs add uniquely named records to the configured database and do not delete existing records.
