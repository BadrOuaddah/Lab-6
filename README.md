# Product API — Node.js, Express and MySQL

A beginner-friendly REST API demonstrating CRUD, MySQL integration with `mysql2/promise`,
and asynchronous programming with `async` / `await`.

## 1. Requirements

- Node.js 18 or newer
- MySQL 8 (or a compatible MySQL server)
- npm

## 2. Create the database

Run these scripts in order using MySQL Workbench or the MySQL command line:

1. `sql/create_database.sql`
2. `sql/seed_data.sql`

Example command line:

```bash
mysql -u root -p < sql/create_database.sql
mysql -u root -p < sql/seed_data.sql
```

The `.env` file contains the connection values supplied for this lab. Make sure the MySQL
user `lab_user` exists and has privileges on `lab_product`. For example, run as a MySQL
administrator (change the host/password if your setup differs):

```sql
CREATE USER IF NOT EXISTS 'lab_user'@'localhost' IDENTIFIED BY 'LabPass123!';
GRANT ALL PRIVILEGES ON lab_product.* TO 'lab_user'@'localhost';
FLUSH PRIVILEGES;
```

## 3. Install and start

```bash
npm install
npm start
```

For development with automatic restart:

```bash
npm run dev
```

The API listens at `http://localhost:3000`. Copy `.env.example` to `.env` and edit the
database settings if your local credentials differ. Do not commit `.env` to Git.

## 4. API endpoints

All endpoints are prefixed with `/api`.

### Products

| Method | URL | Description |
|---|---|---|
| GET | `/products` | Get all products |
| GET | `/products/:id` | Get one product |
| POST | `/products` | Create a product |
| PUT | `/products/:id` | Replace/update a product |
| DELETE | `/products/:id` | Delete a product |
| GET | `/products/search` | Search/filter products |
| POST | `/products/with-category` | Create product and find/create its category transactionally |

Example create body:

```json
{
  "name": "Wireless Mouse",
  "price": 25.50,
  "category_id": 1
}
```

Example search:

```text
GET /api/products/search?name=phone&minPrice=100&maxPrice=900&categoryId=1&limit=10&offset=0&sort=price
```

Allowed `sort` values are `name`, `price`, and `id`. They are whitelisted to prevent SQL
injection through a dynamic SQL identifier. `limit` is capped at 100.

Example create-with-category body:

```json
{
  "name": "Mechanical Keyboard",
  "price": 89.99,
  "categoryName": "Électronique"
}
```

If `categoryName` already exists, its ID is reused. Otherwise the category is inserted.
The category and product writes are handled in one transaction.

### Categories

| Method | URL | Description |
|---|---|---|
| GET | `/categories` | Get all categories |
| GET | `/categories/:id` | Get one category |
| POST | `/categories` | Create a category |
| PUT | `/categories/:id` | Update a category |
| DELETE | `/categories/:id` | Delete a category |

Example category body:

```json
{
  "name": "Maison"
}
```

Deleting a category sets the `category_id` of its products to `NULL`, due to the foreign key
rule `ON DELETE SET NULL`.

## 5. Project structure

```text
product-api/
├── .env
├── .env.example
├── .gitignore
├── package.json
├── index.js
├── README.md
├── sql/
│   ├── create_database.sql
│   └── seed_data.sql
└── src/
    ├── config/
    │   └── db.js
    ├── routes/
    │   ├── productRoutes.js
    │   └── categoryRoutes.js
    ├── controllers/
    │   ├── productController.js
    │   └── categoryController.js
    ├── services/
    │   ├── productService.js
    │   └── categoryService.js
    ├── repositories/
    │   ├── productRepository.js
    │   └── categoryRepository.js
    └── middlewares/
        ├── asyncHandler.js
        ├── validation.js
        └── errorHandler.js
```

## 6. Where asynchronous programming is used

- `mysql2/promise` exposes promise-based database methods.
- Repository functions use `async` / `await` for database queries.
- Controllers await service functions.
- `asyncHandler` catches rejected promises and forwards errors to Express error middleware.
- `createWithCategory` uses a transaction (`beginTransaction`, `commit`, `rollback`) to keep
  the category/product operation consistent.

## 7. Useful notes

- Use `express.json()` to read JSON request bodies.
- Use `?` placeholders for SQL values; never concatenate user-provided values into SQL.
- SQL column names cannot be bound with `?`, so the search endpoint uses an allowlist for sort.
- `express-validator` checks request bodies, route parameters, and query parameters.
