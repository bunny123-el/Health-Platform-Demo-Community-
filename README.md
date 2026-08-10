
# Health Platform Demo (Community)

A polished React + Vite health platform demo built for school, patient, and clinic workflows. This repo includes a frontend dashboard with student health tools, appointment management, analytics, and an optional Express backend for server-side data handling.

## Project Overview

- **Frontend**: React, Vite, Tailwind-style utilities, Radix UI building blocks, and interactive UI patterns.
- **Backend**: Optional Express server in `server/` for API routes, MongoDB integration, file uploads, and email features.
- **Domain**: School health management, patient portal, clinic appointments, telemedicine, and health analytics.

## Features

- School and patient dashboards
- Appointment and teleconsultation workflows
- Health assistant and AI bot demos
- Nearby hospitals map and location search
- Prescription management and patient record views
- Data-driven charts and analytics screens
- Optional backend server for data persistence and email support

## Tech Stack

- React 18
- Vite
- React Router / custom navigation flows
- Lucide icons
- React Leaflet / Leaflet
- Recharts
- Express + Mongoose (backend)
- dotenv
- Tailwind-inspired utility styling

## Getting Started

### Frontend

1. Install dependencies:

```bash
npm install
```

2. Start the frontend development server:

```bash
npm run dev
```

3. Open the local Vite URL shown in the terminal.

### Backend (Optional)

If you want to run the server alongside the frontend:

```bash
cd server
npm install
npm run dev
```

Then return to the root project and start the frontend too.

### Run both together

```bash
npm run dev:all
```

> This runs the frontend and the server at the same time using `concurrently`.

## Google Maps Integration

The nearby hospitals feature supports Google Maps. To enable it:

1. Create a Google Cloud project.
2. Enable the Maps JavaScript API.
3. Copy `.env.example` to `.env` at the project root.
4. Add your API key:

```env
VITE_GOOGLE_MAPS_API_KEY=your_actual_api_key_here
```

If there is no API key, the app will fall back to mock location data and a placeholder map interface.

## Project Structure

- `src/` — main React application code
- `src/components/` — page and UI components
- `src/context/` — app context and auth helpers
- `src/utils/` — API helpers and demo utilities
- `server/` — optional Express backend and API routes

## Scripts

- `npm run dev` — start frontend dev server
- `npm run build` — build the frontend for production
- `npm run dev:all` — run frontend and server together
- `npm --prefix server run dev` — run server in development mode

## Notes

- This project is intended as a demo and design showcase.
- Backend persistence requires MongoDB and any additional environment configuration used by `server/server.js`.
- The app currently uses mocked or demo data in many screens.

## License

MIT
