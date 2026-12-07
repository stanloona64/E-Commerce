# E-Commerce API (Spring Boot + PostgreSQL)

This backend replaces the hosted demo API for local development. Signup creates
the account immediately; there is no activation email, pending state, or
activation endpoint. Passwords are stored as BCrypt hashes. Login returns a
signed JWT and the user summary.

## 1. Create the database in pgAdmin

Connect to your local PostgreSQL server in pgAdmin, open its Query Tool, and run:

```sql
CREATE DATABASE ecommerce;
```

The backend creates the `roles`, `users`, and `store_profiles` tables and seeds
the roles when it starts. In pgAdmin, refresh `Databases > ecommerce > Schemas >
public > Tables` after startup to see them.

## 2. Run the API

Install JDK 17 or later and Maven 3.9 or later. In PowerShell, from the project
root, set the PostgreSQL credentials you chose when installing PostgreSQL:

```powershell
$env:DB_USERNAME = "postgres"
$env:DB_PASSWORD = "your-postgresql-password"
$env:JWT_SECRET = "replace-this-with-a-random-secret-at-least-32-characters"
Set-Location backend
mvn spring-boot:run
```

The API listens at `http://localhost:8080`. `JWT_SECRET` is a development
placeholder if omitted; set a unique secret before deploying.

## 3. Deploy the API and database to Render

The local pgAdmin database is only reachable from your computer. For the live
Vercel app, create a managed PostgreSQL database in Render and deploy this
backend as a Render Web Service. Keep the frontend on Vercel.

1. In Render, create a PostgreSQL database. Once it is available, copy its
   **internal host**, database name, username, and password from the connection
   details. Use the internal host for the backend because both services run on
   Render.
2. Create a Web Service from this GitHub repository, select **Docker** as the
   runtime, and set **Root Directory** to `backend`. Render will build
   `backend/Dockerfile`; no separate Maven build or start command is needed.
3. Add these environment variables to the Web Service:

   | Key | Value |
   | --- | --- |
   | `DB_URL` | `jdbc:postgresql://<internal-host>:5432/<database-name>` |
   | `DB_USERNAME` | Render PostgreSQL username |
   | `DB_PASSWORD` | Render PostgreSQL password |
   | `JWT_SECRET` | A new, randomly generated secret of at least 32 bytes |
   | `CARD_ENCRYPTION_KEY` | A Base64-encoded random 32-byte key |
   | `CORS_ALLOWED_ORIGINS` | The exact deployed Vercel origin, e.g. `https://your-app.vercel.app` |

   Keep both secrets in Render's environment settings; do not commit them or
   use the local database password. Keep the encryption key unchanged after
   deployment so encrypted card data remains readable. Render's `PORT` value
   is read automatically by the application.
4. Deploy the Web Service. When deployment succeeds, test
   `https://<service-name>.onrender.com/roles`; it should return HTTP 200.
5. In Vercel, add `VITE_API_BASE_URL` for the **Production** environment and set
   it to `https://<service-name>.onrender.com` (no trailing slash). Redeploy
   the frontend because Vite embeds this value at build time.

To inspect the hosted database in pgAdmin, create a separate server connection
using Render's **external** database host and port, database name, username,
and password. The backend should continue using the internal host.

The Render database starts empty; the local pgAdmin records are not copied
automatically. Export and import data only if you explicitly need to preserve
existing accounts, and never expose database credentials in frontend settings.

## 4. Run the React app

In another terminal, from the project root:

```powershell
npm run dev
```

The Axios client defaults to `http://localhost:8080`. To use another backend,
create a root `.env.local` file containing:

```text
VITE_API_BASE_URL=http://localhost:8080
```

Restart Vite after changing environment variables.

## 5. API endpoints

- `GET /roles` — returns the customer and store roles available for public signup.
- `POST /signup` — registers a customer or store immediately, with no email
  activation. Duplicate email addresses return `409`.
- `POST /login` — checks the BCrypt password and returns `{ "token": "...",
  "user": { "id": 1, "name": "...", "email": "...", "role": { ... } } }`.
- `GET /verify` — accepts the token directly in the `Authorization` header
  (without a `Bearer` prefix), verifies it, and returns a renewed token and user.

Public signup cannot assign the `admin` role. Create admin accounts through a
trusted administrative process rather than exposing administrator access to
anonymous visitors.

Import `../postman/E-Commerce.postman_collection.json` in Postman and use its
`baseUrl` collection variable to test the local API. POST requests create real
database records; use unique test email addresses.
