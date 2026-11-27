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

Install JDK 21 or later and Maven 3.9 or later. In PowerShell, from the project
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

## 3. Run the React app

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

## API endpoints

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
