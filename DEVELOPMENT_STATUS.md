# NovaCart Development Status

## Implemented

- Spring Security stateless bearer JWT authentication, short-lived access tokens, server-side token revocation on logout, BCrypt password hashing, and role-based API authorization
- CUSTOMER-only public registration; token principal identity is resolved to the database user for customer operations
- MySQL-first runtime configuration with environment variables, non-destructive schema creation, foreign keys, and idempotent catalog seeds
- Live admin metrics for product/customer/order counts and collected (PAID) revenue
- Admin product and category CRUD, customer enable/disable, and persisted order status management
- Database-backed customer profile, cart, wishlist, checkout, and order history
- Transactional checkout with current-price calculation, product row locks, stock checks/decrement, order/payment creation, and cart clearing
- COD and simulated-online payment records start as `PENDING`; online payment is explicitly a demo with no gateway or actual charge
- Admin can mark a delivered COD payment as collected; both order/payment rows and collected-revenue metrics are updated
- React pages use backend data and expose loading, empty, and error states for core catalog/account/management workflows
- Integration coverage for registration, customer/admin authorization, product CRUD, reviews, checkout price/ownership validation, stock handling, COD collection, order persistence, token logout, and protected routes

## Verification

Latest verification in this environment:

- `mvn test` from `backend` - passed (1 integration test; 0 failures/errors). This test uses H2 in MySQL compatibility mode and is not MySQL verification.
- `npm run build` from `frontend` - passed.
- Runtime and standalone schema definitions match; no DROP or TRUNCATE statements are present.
- MySQL Connector/J is declared as a runtime dependency, and the default datasource URL targets MySQL.
- Reviewed all JDBC repository SQL. Inserts now retrieve generated IDs with JDBC generated keys on the same connection instead of a separate `SELECT LAST_INSERT_ID()` call.
- Live MySQL integration was not run: the MySQL80 Windows service is running and port 3306 is reachable, but no MySQL client, `.env`, or database credential environment variables are available in this environment.

The available H2 integration test covers registration/login, JWT and role authorization, product CRUD, cart/wishlist/reviews, checkout, stock, and order/payment persistence. These results do not verify MySQL-specific connectivity, schema initialization, or behavior.

### To complete real MySQL integration verification

1. In MySQL Workbench or another trusted local MySQL client, create/select `novacart_db` and configure a database user with privileges on that database. The running MySQL service alone is not sufficient.
2. Copy `.env.example` to `.env` in the project root and set `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USERNAME`, and `DB_PASSWORD` to the actual local MySQL values. Also set a real `JWT_SECRET` (at least 32 UTF-8 bytes) and `ADMIN_PASSWORD`; do not use the example placeholders.
3. From `backend`, run `mvn spring-boot:run`. The app imports `../.env`; schema and idempotent seed initialization run on startup. Use a disposable test database or back up any existing database before testing.
4. With the app connected, use `postman/NovaCart.postman_collection.json` to exercise registration/login, customer/admin authorization, product CRUD, cart, checkout, stock decrement, and persisted order status. Confirm resulting rows and stock in MySQL Workbench.
5. Re-run `mvn test` and `npm run build` for the regular automated test/build checks. They do not replace the live MySQL API test above.

## Operational notes

- Configure a strong `JWT_SECRET` (at least 32 UTF-8 bytes), a strong `ADMIN_PASSWORD`, and MySQL credentials before first startup/deployment; no built-in signing key or admin password is enabled.
- The default admin user is inserted only when its configured email does not exist. Schema initialization does not drop tables.
- On older databases, `CREATE TABLE IF NOT EXISTS` does not add constraints to tables that already exist. Back up and apply a reviewed migration before relying on new foreign keys.
- Simulated online payments are not connected to a payment provider; all payments remain pending until independently confirmed.
