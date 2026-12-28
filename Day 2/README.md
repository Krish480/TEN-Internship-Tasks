# MERN Stack — Day 2: Mongoose Schemas & React Modular Dashboard

Full-stack Task Control Board inside `Day 2/` extending the Day 1 workspace (`client/` + `server/` + `concurrently` + environment-driven Vite proxy).

## Project Structure

```text
Day 2/
├── client/                       # React + Vite + Tailwind CSS frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx        # Title, task count, and refresh button
│   │   │   ├── StatsCards.jsx    # Summary counts (total, status, overdue)
│   │   │   ├── FilterBar.jsx     # Search, status, and priority filters
│   │   │   ├── TaskForm.jsx      # Controlled form with inline validation
│   │   │   ├── TaskList.jsx      # Loading, empty, and list states
│   │   │   └── TaskCard.jsx      # Task item with status update & delete
│   │   ├── App.jsx               # Central state passed down via props
│   │   ├── index.css             # Tailwind CSS import
│   │   └── main.jsx
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js            # Tailwind plugin + /api proxy config
├── server/                       # Node.js + Express 5 + Mongoose (CommonJS)
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js             # MongoDB connection helper
│   │   ├── middleware/
│   │   │   ├── errorHandler.js   # 404 & Mongoose error formatting
│   │   │   └── validate.js       # Baseline request validators
│   │   ├── models/
│   │   │   ├── users.js          # User schema, validation, fullName virtual
│   │   │   └── task.js           # Task schema, validation, virtuals & index
│   │   ├── routes/
│   │   │   ├── userRoutes.js     # /api/users routes
│   │   │   └── taskRoutes.js     # /api/tasks CRUD & filter routes
│   │   └── server.js
│   ├── .env.example
│   └── package.json
├── .gitignore
├── package.json                  # Root concurrently scripts
└── README.md
```

## Task 1: Schemas Design Mongoose

- **Structured Models (`server/src/models/`):**
  - `users.js`: `firstName`, `lastName`, `email` (unique + format regex), `role` (`member`, `lead`, `admin`), timestamps, and `fullName` virtual (getter + setter).
  - `task.js`: `title` (min/max length + alphanumeric validator), `description`, `status` (`todo`, `in-progress`, `done`), `priority` (`low`, `medium`, `high`), `estimatedHours` (`0–200`), `dueDate`, `assignee` (`ObjectId` ref to `User`), compound index (`status`, `priority`), and virtuals (`isOverdue`, `displayTag`).
- **Clear Error Handling (`server/src/middleware/errorHandler.js`):** Formats Mongoose `ValidationError` (field-wise messages), `CastError` (invalid ID/type), and MongoDB duplicate key (`11000` -> `409 Conflict`) into consistent JSON responses.

## Task 2: React Dashboard Modular Views

- **Component Architecture (`client/src/`):** State (`tasks`, filters, search query, loading, and API error banner) lives in `App.jsx` and flows down through functional components styled with Tailwind CSS (`@tailwindcss/vite`).
- **Input Validation (`TaskForm.jsx`):** Uses `noValidate` with custom inline validation messages and a form-level alert banner for missing/short/symbol-only titles, descriptions over 500 characters, or out-of-range estimated hours, and displays field-level validation errors returned by the backend.
- **Interactive Dashboard:** Supports adding tasks, updating task status (`PATCH`), deleting tasks (`DELETE`), live filtering by status/priority/search text, and displaying the computed `isOverdue` virtual badge and summary count.

## Prerequisites

- Node.js (v18+ recommended)
- npm
- MongoDB Atlas URI or local MongoDB instance

## Setup Instructions

1. From `Day 2/`, install root, client, and server dependencies:

   ```bash
   npm install
   npm install --prefix client
   npm install --prefix server
   ```

2. Create local `.env` files from the templates:

   On Windows CMD:
   ```cmd
   copy client\.env.example client\.env
   copy server\.env.example server\.env
   ```

   On macOS/Linux:
   ```bash
   cp client/.env.example client/.env
   cp server/.env.example server/.env
   ```

3. Set environment variables:

   - `client/.env`:
     ```env
     VITE_API_PROXY_TARGET=http://localhost:8080
     ```
   - `server/.env`:
     ```env
     PORT=8080
     NODE_ENV=development
     MONGO_URI=mongodb://127.0.0.1:27017/ten_day2_tasks
     ```
     *(Replace `MONGO_URI` with your MongoDB Atlas connection string if using Atlas.)*

## Running the Project

From the `Day 2/` directory, start both client and server together:

```bash
npm run dev
```

- Frontend (Vite): `http://localhost:5173`
- Backend (Express): `http://localhost:8080`

Individual scripts:

```bash
npm run client   # Run frontend only
npm run server   # Run backend only
```

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Server health check |
| `GET` | `/api/users` | List all users (`fullName` virtual included) |
| `POST` | `/api/users` | Create a user with schema validation |
| `GET` | `/api/users/:id` | Get a user by ID |
| `GET` | `/api/tasks` | List/filter tasks (`?status=`, `?priority=`, `?search=`) |
| `POST` | `/api/tasks` | Create a task (`isOverdue` and `displayTag` virtuals included) |
| `GET` | `/api/tasks/:id` | Get a single task by ID |
| `PATCH` | `/api/tasks/:id` | Update a task (`runValidators: true`) |
| `DELETE` | `/api/tasks/:id` | Delete a task by ID |

## Testing Validation

- **Backend (Postman):** Send invalid payloads to `POST /api/users` (bad email/role or duplicate email) or `POST /api/tasks` (empty/symbol-only title, negative `estimatedHours`) to see field-level `400`/`409` JSON error messages.
- **Frontend:** Submit `Create New Task` with `Title: "!!"` and `Est. Hours: -5` to verify the red alert banner and inline field error messages.