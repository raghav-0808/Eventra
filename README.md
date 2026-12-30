# Eventra

Eventra is a full-stack MERN public event discovery and ticket booking platform supporting college events, hackathons, concerts, workshops, sports events, and other public events.

> **Status:** Initial project foundation (scaffold only). Feature modules will be built incrementally on top of this structure.

## Tech Stack

- **Frontend (`client/`):** React.js, Vite, Tailwind CSS, React Router
- **Backend (`server/`):** Node.js, Express.js, Mongoose
- **Database:** MongoDB

## Project Structure

```text
Eventra/
├── client/                     # React + Vite + Tailwind CSS frontend
│   ├── public/                 # Static assets
│   ├── src/
│   │   ├── assets/             # Images, media, icons
│   │   ├── components/
│   │   │   ├── common/         # Reusable UI primitives
│   │   │   └── layout/         # Navbar, Footer, layout shells
│   │   ├── config/             # Frontend environment config
│   │   ├── context/            # React context providers
│   │   ├── hooks/              # Custom hooks
│   │   ├── pages/              # Route-level pages
│   │   ├── routes/             # Application routing
│   │   ├── services/           # API client helpers
│   │   ├── utils/              # Shared frontend utilities
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/                     # Node.js + Express + MongoDB backend
│   ├── src/
│   │   ├── config/             # Environment and database config
│   │   ├── constants/          # Shared enums and constants
│   │   ├── controllers/        # Route handlers
│   │   ├── middlewares/        # Error, 404, and future auth middlewares
│   │   ├── models/             # Mongoose schemas and models
│   │   ├── routes/             # API route modules
│   │   ├── services/           # Business logic layer
│   │   ├── utils/              # ApiError, ApiResponse, asyncHandler
│   │   ├── validators/         # Request validation schemas
│   │   ├── app.js              # Express app configuration
│   │   └── server.js           # Entry point, DB connect, graceful shutdown
│   ├── .env.example
│   └── package.json
├── .gitattributes
├── .gitignore
└── README.md
```

## Prerequisites

- **Node.js** >= 20 LTS
- **npm** >= 10
- **MongoDB** (local MongoDB Community Server or MongoDB Atlas cluster)

## Getting Started

Both `client/` and `server/` are completely independent packages and can be installed and started separately.

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd Eventra
```

### 2. Configure and run the Backend (`server/`)

```bash
cd server
npm install
```

Create your local environment file from the template:

- **Windows (PowerShell):**
  ```powershell
  Copy-Item .env.example .env
  ```
- **macOS / Linux:**
  ```bash
  cp .env.example .env
  ```

Update `server/.env` with your MongoDB connection string (never commit `.env` to Git):

```env
NODE_ENV=development
PORT=5000
CLIENT_ORIGIN=http://localhost:5173
MONGODB_URI=mongodb://127.0.0.1:27017/eventra
```

Start the backend in development mode (uses Node's built-in file watcher):

```bash
npm run dev
```

Verify the backend health endpoint:

```text
GET http://localhost:5000/api/v1/health
```

> **Note:** In development, if `MONGODB_URI` is left blank, the server will still start and log a warning while reporting the database status as `not_configured` on the health endpoint. In production, `MONGODB_URI` is strictly required.

### 3. Configure and run the Frontend (`client/`)

Open a new terminal window:

```bash
cd client
npm install
```

Create your local environment file from the template:

- **Windows (PowerShell):**
  ```powershell
  Copy-Item .env.example .env
  ```
- **macOS / Linux:**
  ```bash
  cp .env.example .env
  ```

Default values in `client/.env`:

```env
VITE_API_BASE_URL=http://localhost:5000/api/v1
VITE_APP_NAME=Eventra
```

Start the frontend dev server:

```bash
npm run dev
```

Open the URL printed by Vite (default: `http://localhost:5173`).

## Available Scripts

### Backend (`server/`)
| Script | Description |
| :--- | :--- |
| `npm run dev` | Start Express server with Node `--watch` reload |
| `npm start` | Start Express server in standard mode |

### Frontend (`client/`)
| Script | Description |
| :--- | :--- |
| `npm run dev` | Start Vite development server |
| `npm run build` | Build production bundle into `client/dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the client codebase |

## Environment & Security Notes

- Never commit `.env` files, database credentials, API keys, or secrets to version control.
- Only `.env.example` placeholder files are tracked by Git.
- Do not put server-side secrets inside `VITE_*` variables — all `VITE_*` variables are bundled into client-side code.

## Planned Modules (Next Steps)

- User authentication & role-based access (attendees, organizers, admins)
- Event creation, discovery, search, and category filtering
- Ticket tiers, booking flow, and order confirmation
- Organizer dashboard & check-in management
- Payment gateway integration & notifications
