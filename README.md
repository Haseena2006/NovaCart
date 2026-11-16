# NovaCart Full-Stack Store

NovaCart is an e-commerce application with a React/Vite frontend and a Spring Boot 3 / Java 17 REST API. The backend uses Spring Security, stateless JWT access tokens, Spring JDBC, and MySQL 8.

## Features

- Customer registration, JWT login/logout, profile editing, cart, wishlist, checkout, and order history
- Public product and category browsing with live database data
- Admin product/category CRUD, customer enable/disable, order status management, and live dashboard metrics
- Server-side price calculation, stock validation/locking, and transactional order/inventory updates
- Cash-on-delivery and clearly labeled simulated-online payment choices; both remain `PENDING` until funds are confirmed
- Optional idempotent sample catalog seeding and non-destructive schema initialization (disabled by default)

## Requirements

- Java 17 or later
- Maven 3.8+
- Node.js 18+ and npm
- MySQL 8+

## Quick start (Windows PowerShell)

1. Create the database once:

   ```powershell
   mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS novacart_db;"
   ```

   The application does not initialize tables or seed catalog data by default. Run `database/database.sql` and optionally `database/sample-data.sql` if initialization is needed.

2. Copy `.env.example` to `.env` in the project root and edit the database credentials, admin password, and JWT secret. Spring reads this file when the backend process is started from the `backend` directory; see [SETUP_GUIDE.md](./SETUP_GUIDE.md).

3. Start the API:

   ```powershell
   Set-Location backend
   mvn spring-boot:run
   ```

4. In another terminal, start the UI:

   ```powershell
   Set-Location frontend
   npm install
   npm run dev
   ```

   Open `http://localhost:5173`.

## Configuration and security

- MySQL is the default runtime database. Set `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USERNAME`, and `DB_PASSWORD`.
- SQL initialization defaults to `never`; set `SQL_INIT_MODE=always` only when you explicitly want Spring to run the bundled schema and sample data scripts.
- Spring Boot imports the root `.env` when launched from either the project root or `backend`. Environment variables already defined in the process take precedence.
- Set a unique random `JWT_SECRET` of at least 32 UTF-8 bytes and a strong `ADMIN_PASSWORD` before use outside local development.
- Login returns an expiring HMAC-signed JWT. The browser sends it as `Authorization: Bearer <token>` and keeps it in tab-scoped `sessionStorage` (not persistent `localStorage`). Logout revokes the token in MySQL and clears browser session state. Client-side storage is still JavaScript-accessible; use HTTPS and protect against XSS.
- The admin account is created only when the configured email is absent. Existing accounts and application data are not replaced.
- The application has no built-in JWT signing key or default admin password: set `JWT_SECRET` and `ADMIN_PASSWORD` before the first startup.
- The `test` Spring profile uses an in-memory H2 database only for automated tests; it does not change the MySQL runtime default.

## Main API routes

| Area | Routes | Access |
|---|---|---|
| Auth | `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout` | Public; logout revokes its bearer token |
| Catalog | `GET /api/products`, `GET /api/products/{id}`, `GET /api/categories` | Public |
| Product/category CRUD | `POST/PUT/DELETE /api/products...`, `POST/PUT/DELETE /api/categories...` | ADMIN |
| Cart | `GET/POST /api/cart`, `PUT/DELETE /api/cart/items/{id}`, `DELETE /api/cart` | CUSTOMER or ADMIN |
| Checkout/orders | `POST /api/checkout`, `GET /api/orders`, `GET /api/orders/{id}` | CUSTOMER or ADMIN; order reads are owner-scoped |
| Customer | `GET/PUT /api/users/profile`, `GET/POST /api/wishlist`, `DELETE /api/wishlist/{id}` | CUSTOMER or ADMIN |
| Reviews | `GET /api/products/{id}/reviews`, `POST /api/products/{id}/reviews` | Read public; create authenticated |
| Admin | `GET /api/admin/dashboard`, `GET /api/admin/orders`, `PUT /api/admin/orders/{id}/status`, `PUT /api/admin/orders/{id}/payment-collected`, `GET /api/admin/users`, `PUT /api/admin/users/{id}/enabled` | ADMIN |

Use the Postman collection in `postman/NovaCart.postman_collection.json` or the integration tests to verify bearer authorization and workflows.

## Testing

Run backend integration tests from `backend`:

```powershell
mvn test
```

Run the frontend production build from `frontend`:

```powershell
npm run build
```

The backend integration test exercises registration/login, JWT customer/admin authorization, product CRUD, cart checkout, pending COD payment, persisted order status, logout revocation, and unauthorized access.

## Project layout

- `backend/` — Spring Boot REST API and runtime SQL
- `frontend/` — React application
- `database/` — non-destructive standalone MySQL schema and idempotent sample catalog
- `postman/` — API request collection
