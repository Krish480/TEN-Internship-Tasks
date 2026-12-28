# TEN Internship Tasks — MERN Stack Development

Central repository containing all daily tasks and mini-projects completed during the MERN Stack Development track.

## Task Index

| Day | Folder | Tasks Covered |
| --- | --- | --- |
| Day 1 | [`Day 1/`](./Day%201) | Task 1: Full MERN Project Init · Task 2: Express Server Architecture |
| Day 2 | [`Day 2/`](./Day%202) | Task 1: Schemas Design Mongoose · Task 2: React Dashboard Modular Views |

## How to Run Any Day

1. Move into the specific day's folder (for example, `cd "Day 1"`).
2. Follow the `README.md` inside that folder for `.env` setup, dependency installation, and run commands.

## Express Server Architecture (Task 2)

Modular Express 5 (`CommonJS`) setup inside `server/src/` with dedicated routes, request validation middleware, and global error handling.

### API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/` | Root API status message |
| `GET` | `/api/health` | Server health check (proxied via Vite at `/api/health`) |
| `GET` | `/api/items` | List all items |
| `GET` | `/api/items/:id` | Get a single item by positive integer ID |
| `POST` | `/api/items` | Create an item (`{ "title": "string", "completed": false }`) |
| `PUT` | `/api/items/:id` | Update an existing item |
| `DELETE` | `/api/items/:id` | Delete an item by ID |

### Middleware & Error Handling

- **Validation (`server/src/middleware/validate.js`):** Checks that `title` is a non-empty string, optional `completed` is a boolean, and `:id` is a positive integer; forwards `400` errors via `next(err)`.
- **Global Error Handlers (`server/src/middleware/errorHandler.js`):** Mounts a `notFound` (`404`) middleware after all routes and a 4-argument `errorHandler` returning `{ success: false, message }` (includes `stack` only when `NODE_ENV=development`).