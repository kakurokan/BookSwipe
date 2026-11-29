# BookSwipe

An app for discovering your next read. Instead of searching, you swipe through a deck of books: save the ones that interest you, reject the ones that don't, and mark the ones you've already read. The more you swipe, the better the recommendations get.

> **Status:** in development. The backend foundation, database schema and Open Library importer are built and tested; the swipe, shelf and recommendation endpoints are specified in the OpenAPI contract and are next. The frontend has its routes, API client and mocks in place.

## How it works

| Gesture | Action |
| --- | --- |
| Swipe right | Save to the "to read" list |
| Swipe left | Not interested |
| Swipe up | Already read (with an optional 0.5 to 5 star rating) |
| Back | Undo the last swipe |

The shelf then organizes books into tabs (to read, reading, read, rejected). Book data comes from [Open Library](https://openlibrary.org/).

## Tech stack

| Layer | Technologies |
| --- | --- |
| Backend | Java 21, Spring Boot 4, Spring Data JPA, Spring Security, Bean Validation, springdoc-openapi |
| Database | PostgreSQL 17 (Docker Compose), Flyway migrations |
| Frontend | React 19, TypeScript, Vite, TanStack Query, MSW, Vitest |
| Quality | JUnit 5, Testcontainers, Spotless, Qodana, ESLint, Prettier, GitHub Actions |

## Design decisions

- **Contract-first API.** The REST API (`/api/v1`, 10 endpoints derived from 19 user stories) is defined in [`docs/api/openapi.yaml`](docs/api/openapi.yaml) before any endpoint is written. The frontend generates its TypeScript types from that file (`npm run generate:api`), so the contract is the single source of truth and both sides can be built in parallel.
- **Schema owned by Flyway.** Hibernate runs with `ddl-auto: validate`: it checks the entities against the schema but never changes it.
- **Structured errors.** Every API error goes through one global handler and returns a stable `ErrorCode` (e.g. `ALREADY_SWIPED`, `NOTHING_TO_UNDO`, `VALIDATION_ERROR`) mapped to its HTTP status, as documented in the contract.
- **Tests against real PostgreSQL.** Repository and schema-constraint tests run on a PostgreSQL container via Testcontainers, not an in-memory database.

## What's built

### Open Library importer

A command-line importer (Spring profile `import`) fills the catalogue by genre:

- Searches Open Library by subject, sorted by popularity, and fetches each work's synopsis.
- Waits 400 ms between requests to respect Open Library's rate limit, and identifies itself with a contact email in the User-Agent, as their API asks.
- Filters candidates (missing key, title or authors, low popularity, missing or too-short synopsis) and logs a summary with the reason each book was skipped.
- Is **idempotent**: inserts use `ON CONFLICT DO NOTHING`, so it can be re-run safely; a book already imported under another genre is just linked to the new one.

### Roadmap

- [x] Spring Boot foundation, schema and genre seed
- [x] Open Library import pipeline
- [x] Global exception handling with structured error codes
- [ ] Authentication (register / login with JWT)
- [ ] Deck, swipes and undo
- [ ] Shelf
- [ ] Recommendations based on swipes, ratings, genres, authors and era

## Repository structure

```text
backend/     Spring Boot API and Open Library importer
frontend/    React + TypeScript client
docs/        Wireframes, ER diagram and OpenAPI specification
learning/    Learning log (see CLAUDE.md)
.github/     Pull request template and CI workflows
```

## Documentation

| Document | Contents |
| --- | --- |
| [docs/wireframes/](docs/wireframes/README.md) | Screens and user stories (US-01 to US-19) with acceptance criteria |
| [docs/er-diagram.md](docs/er-diagram.md) | Data model (Mermaid ER diagram) |
| [docs/api/openapi.yaml](docs/api/openapi.yaml) | OpenAPI 3.0 specification of the REST API (`/api/v1`) |

## Running locally

Prerequisites: Docker with the Compose plugin, Java 21 and Node.js 24.

1. Create your environment file and fill in the values:

   ```bash
   cp .env.example .env
   ```

2. Start PostgreSQL (available on `localhost:${POSTGRES_PORT}`, default 5432):

   ```bash
   docker compose up -d
   docker compose ps   # the db service should show "healthy"
   ```

3. Run the backend. Spring doesn't read `.env` by itself, so export it first:

   ```bash
   set -a; source .env; set +a
   cd backend
   ./mvnw spring-boot:run
   ```

   Flyway applies the migrations on startup. Swagger UI: <http://localhost:8080/swagger-ui.html>

4. Import books from Open Library (needs `OPENLIBRARY_CONTACT` set):

   ```bash
   ./mvnw spring-boot:run -Dspring-boot.run.profiles=import
   ```

5. Run the frontend:

   ```bash
   cd frontend
   npm ci
   npm run generate:api
   npm run dev
   ```

### Tests

```bash
cd backend && ./mvnw verify   # needs Docker running (Testcontainers)
cd frontend && npm test
```

## Contributing

- PR titles follow [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `docs:`, `chore:`…).
- If you change an endpoint, update `docs/api/openapi.yaml` first.
- If you change the database, add a new Flyway migration; don't edit one that has already been applied.
- Don't include secrets (`.env`, keys, passwords). Use `.env.example` as a reference.

The PR template is at [.github/pull_request_template.md](.github/pull_request_template.md).

## License

[GNU AGPL v3](LICENSE)
