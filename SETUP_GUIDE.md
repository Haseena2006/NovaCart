# NovaCart Setup and API Guide

## Prerequisites

Install Java 17+, Maven, Node.js/npm, and MySQL 8. Confirm MySQL is running before starting Spring Boot.

## MySQL configuration

Create the database one time:

```powershell
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS novacart_db;"
```

Alternatively, execute `database/database.sql`, which creates the database and all tables without dropping data. Catalog seed statements are idempotent and can be run with `database/sample-data.sql`. Spring SQL schema/data initialization defaults to `never`.

Copy and edit the environment example at the project root:

```powershell
Copy-Item .env.example .env
```

Set at least:

```env
DB_HOST=localhost
DB_PORT=3306
DB_NAME=novacart_db
DB_USERNAME=root
DB_PASSWORD=your-mysql-password
ADMIN_EMAIL=admin@novacart.com
ADMIN_PASSWORD=use-a-unique-strong-password
JWT_SECRET=use-a-random-secret-of-at-least-32-characters
JWT_EXPIRATION_MS=1800000
FRONTEND_URL=http://localhost:5173
SQL_INIT_MODE=never
```

The backend imports the project-root `.env` whether Maven/Spring is launched from the project root or the `backend` directory. Process-level environment variables override file values. The frontend defaults to `http://localhost:8080/api`; to change it, create `frontend/.env.local` with `VITE_API_URL=http://localhost:8080/api` before building.

`schema.sql` uses only `CREATE TABLE IF NOT EXISTS` and declares the foreign keys. It does not drop tables or data. Existing older installations are not destructively recreated; because `IF NOT EXISTS` does not retrofit constraints on pre-existing tables, back up and migrate those tables before relying on new foreign-key behavior. Keep the standalone `database/database.sql` and backend `schema.sql` aligned.

The backend runs a non-destructive product-catalog migration on startup. It adds and backfills a required unique SKU (using existing description metadata where available), retains duplicate-SKU rows but marks them hidden from catalog listings, maps available sample SKUs to distinct local product images, clears duplicate or generic/category fallback image assignments, and adds unique indexes for SKUs and non-null image URLs. Products without a unique mapped image are retained with a null image URL and show the storefront's “Image unavailable” placeholder. No products or database contents are deleted or reset.

The configured admin account is inserted only if the email does not exist. Update existing accounts explicitly; the startup process does not overwrite their password or role.
There is no default JWT key or admin password. If no admin exists, the backend requires an `ADMIN_PASSWORD` of at least 12 characters to create one.

## Start the services (PowerShell)

Terminal 1:

```powershell
Set-Location backend
mvn spring-boot:run
```

Terminal 2:

```powershell
Set-Location frontend
npm install
npm run dev
```

Browse to `http://localhost:5173`.

## JWT authentication

1. Register a customer using `POST /api/auth/register`.
2. Login using `POST /api/auth/login` with JSON `{"email":"...","password":"..."}`.
3. Copy `accessToken` from the response and send protected requests with `Authorization: Bearer <accessToken>`.
4. Admin APIs require the ADMIN role; the public registration endpoint can only create CUSTOMER accounts.
5. `POST /api/auth/logout` with the same bearer token records its token ID in the `revoked_tokens` table. The frontend stores access tokens only in tab-scoped `sessionStorage`, calls logout, then removes local session data.

JWT access tokens expire after `JWT_EXPIRATION_MS` (30 minutes by default). Use HTTPS and a strong secret in deployed environments. Session storage is not an XSS defense; do not inject untrusted HTML.

## Checkout and payment behavior

The checkout request contains only delivery information and `paymentMethod`. The server loads current cart contents/prices, checks available stock while holding database locks, computes subtotal/delivery/total, saves order/payment/items, decrements inventory, and clears the cart in one transaction. Client-provided totals are ignored.

- `CASH_ON_DELIVERY`: payment stays `PENDING` until collected and recorded.
- `SIMULATED_ONLINE`: clearly labeled demonstration only; no gateway is contacted and payment stays `PENDING`.

An ADMIN can record COD collection only after setting the order to `DELIVERED`, using `PUT /api/admin/orders/{id}/payment-collected`. This changes the order and payment row to `PAID`, and only then contributes to collected revenue. Simulated online orders cannot be marked paid through this action.

## API testing with Postman

Import `postman/NovaCart.postman_collection.json` and set `baseUrl` to `http://localhost:8080`. Register and log in; use the returned token as a Bearer token for customer requests. Log in with the configured admin credentials and use that token for `/api/admin/**` and product/category CRUD. Test:

- Public catalog: `GET /api/products`, `GET /api/categories`
- Customer access control: `GET /api/users/profile`, `GET /api/cart`
- Cart and checkout: `POST /api/cart?productId=1&quantity=1`, then `POST /api/checkout`
- Admin metrics and management: `GET /api/admin/dashboard`, `GET /api/admin/orders`, `PUT /api/admin/orders/{id}/status?status=PROCESSING`
- COD collection after delivery: `PUT /api/admin/orders/{id}/status?status=DELIVERED`, then `PUT /api/admin/orders/{id}/payment-collected`
- Logout: `POST /api/auth/logout` with the bearer token; reusing that token on a protected route should return `401`

Run `mvn test` from `backend` for automated end-to-end API coverage against a temporary H2 test database. Run `npm run build` from `frontend` to verify the production bundle.

## Troubleshooting

- **MySQL connection failure:** verify service status, database name, user grants, and `.env` values.
- **JWT startup validation error:** `JWT_SECRET` must be at least 32 UTF-8 bytes.
- **CORS error:** set `FRONTEND_URL` to the exact UI origin and restart the API.
- **Foreign-key conflict when deleting catalog data:** orders, carts, or related records reference the item; preserve order history and remove/complete references before deletion.
