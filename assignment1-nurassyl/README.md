# Assignment 1 — Products JSON API (Pure Node.js)

- **Student:** Adilbek Nurassyl
- **Group:** SE-2532
- **Student ID last digit:** 4 (from 252924)
- **Variant:** 4 — Products (`/api/products`), filter by `category`
- **github** https://github.com/Nurassyl04-AA/assignment1-Nurassyl
## Install and Run

```bash
npm install
npm start
# Development mode (auto-reload):
npm run dev
```

The server listens on `process.env.PORT` or `3000`.

## Endpoints

| Method | Path | Description | curl Example |
| --- | --- | --- | --- |
| GET | `/` | API info | `curl http://localhost:3000/` |
| GET | `/api/products` | List all products (optional `?category=<value>`) | `curl http://localhost:3000/api/products?category=electronics` |
| GET | `/api/products/:id` | Get one product by ID | `curl http://localhost:3000/api/products/a1b2c3d4-1111-4000-8000-000000000001` |
| POST | `/api/products` | Create a new product | `curl -X POST http://localhost:3000/api/products -H "Content-Type: application/json" -d "{\"name\":\"Webcam\",\"category\":\"Electronics\",\"price\":55,\"inStock\":true}"` |
| PUT | `/api/products/:id` | Replace a product completely | `curl -X PUT http://localhost:3000/api/products/a1b2c3d4-1111-4000-8000-000000000001 -H "Content-Type: application/json" -d "{\"name\":\"Webcam Pro\",\"category\":\"Electronics\",\"price\":80,\"inStock\":true}"` |
| PATCH | `/api/products/:id` | Partially update a product | `curl -X PATCH http://localhost:3000/api/products/a1b2c3d4-1111-4000-8000-000000000001 -H "Content-Type: application/json" -d "{\"price\":75}"` |
| DELETE | `/api/products/:id` | Delete a product | `curl -X DELETE http://localhost:3000/api/products/a1b2c3d4-5555-4000-8000-000000000005` |

## AI Usage Statement

AI tools were used to assist with structuring the boilerplate modules, validation logic, and documentation. All code was reviewed and tested locally.
