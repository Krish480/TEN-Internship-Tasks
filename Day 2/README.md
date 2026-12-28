# MERN Stack — Day 1: Project Initialization

Baseline MERN workspace with sibling `client/` (React + Vite) and `server/` (Node.js + Express) apps, orchestrated from the root with `concurrently` and an environment-driven Vite proxy for `/api` requests.

## Project Structure

```text
Day 1/
├── client/                # React + Vite frontend
│   ├── src/
│   ├── .env.example
│   └── vite.config.js     # Proxies /api to VITE_API_PROXY_TARGET
├── server/                # Node.js + Express backend (CommonJS)
│   ├── src/
│   │   └── server.js
│   ├── .env.example
│   └── package.json
├── .gitignore
├── package.json           # Root scripts using concurrently
└── README.md
```

## Prerequisites

- Node.js (v18+ recommended)
- npm

## Setup Instructions

1. Install dependencies for root, client, and server:

   ```bash
   npm install
   npm install --prefix client
   npm install --prefix server
   ```

2. Create local `.env` files from the examples:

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

   Default values:
   - `client/.env`: `VITE_API_PROXY_TARGET=http://localhost:8080`
   - `server/.env`: `PORT=8080`

## Running the Project

Run both frontend and backend together from the `Day 1/` root directory:

```bash
npm run dev
```

- Frontend (Vite): `http://localhost:5173`
- Backend (Express): `http://localhost:8080`

To run them separately:

```bash
npm run client
npm run server
```

## Health Check & Proxy Verification

- Backend route: `GET http://localhost:8080/api/health`
- Proxied via Vite: `GET http://localhost:5173/api/health`
- Opening `http://localhost:5173` checks `/api/health` through the Vite proxy and displays the server status.