# Inventory Management System (Backend Only)

A RESTful API for managing inventory items — built with **Node.js + Express**,
using an **in-memory JavaScript array** as the data store. No database, no
files. Restarting the server resets data back to the seed values.

Built as a portfolio/assignment project demonstrating clean REST API design,
middleware-based validation, and centralized error handling.

---

## Tech Stack

| Tool              | Purpose                         |
| ----------------- | ------------------------------- |
| Node.js + Express | Server & routing                |
| In-memory array   | Data storage (no DB)            |
| dotenv            | Environment variables           |
| nodemon           | Auto-restart during development |

---

## Folder Structure

```
inventory-backend/
├── index.js                     # App entry point — wires everything together
├── controllers/
│   └── inventoryController.js   # CRUD logic + filtering/search
├── routes/
│   └── inventoryRoutes.js       # Maps URLs to controller functions
├── middleware/
│   ├── validation.js            # Validates request bodies & :id params
│   └── errorHandler.js          # AppError class + centralized error handler
├── model/
│   └── inventoryData.js         # The in-memory array + id counter
├── .env                         # PORT config
├── .gitignore
├── package.json
└── README.md
```

**Why this structure?** Each folder has one job. Routes only map URLs to
functions. Controllers only contain business logic. Middleware only validates
or handles errors. This separation makes it easy to find and change any one
piece without touching the others — and it's a structure that scales
naturally once a real database gets swapped in later.

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run in development mode (auto-restarts on file changes)
npm run dev

# or run normally
npm start
```

Server starts at `http://localhost:5000` (configurable via `.env` → `PORT`).

---

## Data Model

```json
{
  "id": 1,
  "name": "Wireless Mouse",
  "category": "Electronics",
  "quantity": 50,
  "price": 799
}
```

`id` is auto-generated on creation and never reused, even after deletions.

---

## API Reference

Base URL: `http://localhost:5000/api/inventory`

| Method | Endpoint | Description                                 |
| ------ | -------- | ------------------------------------------- |
| GET    | `/`      | Get all items (supports query params below) |
| GET    | `/:id`   | Get a single item by id                     |
| POST   | `/`      | Create a new item                           |
| PUT    | `/:id`   | Update an existing item (full or partial)   |
| DELETE | `/:id`   | Delete an item                              |

### Query Parameters (`GET /`)

All optional, and combine together (AND logic):

| Param         | Type                                             | Example                 |
| ------------- | ------------------------------------------------ | ----------------------- |
| `category`    | string, case-insensitive exact match             | `?category=Electronics` |
| `minQuantity` | number                                           | `?minQuantity=10`       |
| `maxQuantity` | number                                           | `?maxQuantity=100`      |
| `search`      | string, case-insensitive substring match on name | `?search=mouse`         |

Example: `GET /api/inventory?category=Electronics&minQuantity=10&search=mouse`

### Request Body (POST / PUT)

```json
{
  "name": "Keyboard",
  "category": "Electronics",
  "quantity": 30,
  "price": 1299
}
```

- **POST** requires all four fields.
- **PUT** accepts a partial body — only the fields you send get updated
  (e.g. `{ "quantity": 45 }` updates just the quantity, leaving everything
  else untouched).

---

## Response Format

Every response is JSON with a consistent shape.

**Success:**

```json
{ "success": true, "data": { ... } }
```

**List (GET all):**

```json
{ "success": true, "count": 3, "data": [ ... ] }
```

**Error:**

```json
{ "success": false, "message": "Item with id 99 not found" }
```

---

## Error Handling

| Status | When                                                       |
| ------ | ---------------------------------------------------------- |
| 400    | Invalid or missing fields, bad `:id` param, empty PUT body |
| 404    | Item doesn't exist, or the route itself doesn't exist      |
| 500    | Unexpected server error                                    |

All errors — validation failures, not-found items, unmatched routes, or
anything unexpected — flow through **one** centralized error handler
(`middleware/errorHandler.js`), so the response shape never varies depending
on where the error came from.

---

## Testing with Postman / curl

**Create an item**

```bash
curl -X POST http://localhost:5000/api/inventory \
  -H "Content-Type: application/json" \
  -d '{"name":"USB Cable","category":"Electronics","quantity":100,"price":149}'
```

**Filter + search**

```bash
curl "http://localhost:5000/api/inventory?category=Electronics&minQuantity=10"
curl "http://localhost:5000/api/inventory?search=mouse"
```

**Partial update**

```bash
curl -X PUT http://localhost:5000/api/inventory/1 \
  -H "Content-Type: application/json" \
  -d '{"quantity":45}'
```

**Delete**

```bash
curl -X DELETE http://localhost:5000/api/inventory/1
```

> In Postman, remember to set the **Body** tab to **raw → JSON** for
> POST/PUT requests — otherwise `req.body` will be empty and validation
> will reject the request.

---

## Known Limitations (by design)

- Data resets on every server restart — this is intentional for the
  assignment scope (no DB layer required).
- `minQuantity`/`maxQuantity` values that aren't valid numbers are silently
  ignored rather than rejected (e.g. `?minQuantity=abc` returns unfiltered
  results). A stricter version could reject these with a 400 instead.

---

## Author

Sandeep — built as part of a full-stack developer training portfolio.
