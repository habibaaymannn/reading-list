# Reading List local development

This repository contains a Spring Boot API, an Angular web app, and Playwright end-to-end acceptance specs. The local setup uses PostgreSQL directly; it does not require Docker.

## Prerequisites

- Java 21
- Maven 3.9 or newer (`mvn.cmd` on Windows)
- Node.js 22.22.3+ or 24.15.0+, with npm
- PostgreSQL 17 or newer

## Prepare PostgreSQL

Create a database named `reading_list` (in pgAdmin, right-click **Databases** → **Create** → **Database**) and use a PostgreSQL account that can connect to it. The application applies the checked-in `backend/src/main/resources/schema.sql` at startup. The script creates the table if it is missing and leaves an existing table intact.

Set the connection values in the environment before starting the backend. Defaults are `jdbc:postgresql://localhost:5432/reading_list`, username `postgres`, and password `postgres`; override the username/password to match your local PostgreSQL account. In IntelliJ, set `DB_USERNAME` and `DB_PASSWORD` in the Spring Boot run configuration's environment variables. For a PowerShell session:

```powershell
$env:DB_URL = 'jdbc:postgresql://localhost:5432/reading_list'
$env:DB_USERNAME = 'your_postgres_username'
$env:DB_PASSWORD = 'your_postgres_password'
```

Keep credentials local and do not commit them.

## Start the app

In terminal 1, from `implementation/backend`:

```powershell
mvn.cmd spring-boot:run
```

In terminal 2, from `implementation/frontend`:

```powershell
npm install
npm run start -- --host 127.0.0.1
```

Open <http://127.0.0.1:4200>. The Angular development server proxies `/api` requests to the backend on port 8080. Stop each process with Ctrl+C.

## End-to-end acceptance specs

With PostgreSQL prepared, run from `implementation/frontend`:

```powershell
npm install
npx playwright install chromium
npm run e2e
```

Playwright starts the API and Angular development server for the run. The test records use unique titles and do not delete or reset existing database records. `npm run e2e:headed` opens the browser while the specs run.
