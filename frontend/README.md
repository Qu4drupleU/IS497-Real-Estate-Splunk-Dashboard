# Real Estate Market Analysis Dashboard

Full-stack web application built for IS 497 (Spring 2024, UIUC) that enables interactive querying and visualization of real estate market data stored in a Splunk instance.

## Architecture

```
┌─────────────────────┐        ┌──────────────────────┐        ┌─────────────┐
│  React Frontend     │  HTTP  │  Express Backend      │  API   │  Splunk     │
│  (port 3000)        │ ──────▶│  (port 5001)          │ ──────▶│  Instance   │
│                     │        │  Basic Auth middleware │        │  (port 8089)│
└─────────────────────┘        └──────────────────────┘        └─────────────┘
```

- **Frontend:** React 18, Axios — query form, paginated JSON results display
- **Backend:** Express.js — proxies Splunk REST API calls, handles auth, polls job status
- **Data store:** Splunk — ingests and indexes real estate market data

## Features

- Run arbitrary Splunk SPL queries from the browser
- Paginated result display (10 results per page)
- Basic authentication layer between frontend and backend
- Async job polling — waits for Splunk search jobs to complete before returning results

## Setup

### Prerequisites
- Node.js 18+
- Access to a running Splunk instance

### Backend

```bash
cd backend
npm install
cp .env.example .env        # fill in your Splunk credentials
node server.js              # runs on port 5001
```

### Frontend

```bash
cd frontend
npm install
cp .env.local.example .env.local   # fill in auth credentials
npm start                          # runs on port 3000
```

## Environment Variables

**Backend (`backend/.env`):**

| Variable | Description |
|----------|-------------|
| `SPLUNK_USERNAME` | Splunk account username |
| `SPLUNK_PASSWORD` | Splunk account password |
| `SPLUNK_API_URL` | Splunk REST API base URL (e.g. `https://host:8089`) |
| `AUTH_USERNAME` | Username for frontend → backend Basic Auth |
| `AUTH_PASSWORD` | Password for frontend → backend Basic Auth |
| `PORT` | Backend port (default: 5001) |

**Frontend (`frontend/.env.local`):**

| Variable | Description |
|----------|-------------|
| `REACT_APP_BACKEND_URL` | Backend base URL (default: `http://localhost:5001/splunk-data`) |
| `REACT_APP_AUTH_USERNAME` | Must match backend `AUTH_USERNAME` |
| `REACT_APP_AUTH_PASSWORD` | Must match backend `AUTH_PASSWORD` |

## Project Structure

```
├── frontend/                       # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Headers.js          # Page header
│   │   │   ├── DataDisplay.js      # Result display with pagination
│   │   │   ├── RunQuery.js         # SPL query input form
│   │   │   └── Pagination.js       # Page controls
│   │   ├── services/
│   │   │   └── backendService.js   # Axios wrapper for backend API
│   │   └── App.js
│   └── .env.local.example
├── backend/
│   ├── server.js                   # Express app entry point
│   ├── splunkRouter.js             # /splunk-data/query route
│   ├── splunkClient.js             # Splunk REST API client (job submit + poll)
│   ├── authMiddleware.js           # Basic Auth validation
│   └── .env.example
└── README.md
```
