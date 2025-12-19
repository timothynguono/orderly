# Orderly — Admin Dashboard (Frontend-only)

This repository contains a production-style admin dashboard for a fictional dropshipping store called **Orderly**. It's a frontend-only React+Vite project that uses JSON seed files and localStorage to simulate backend CRUD workflows.

## Features
- Dashboard with KPI cards and charts (to be implemented)
- Orders management (search, filter, status updates)
- Products & Inventory management (CRUD, stock updates)
- Customer management
- Dropshipping simulation with supplier and fulfillment statuses
- Charts using Chart.js
- LocalStorage-based persistence and seed data
- Dark/light theme toggle
- Responsive layout and accessibility considerations

## Tech
- React (functional components + hooks)
- TypeScript
- Vite
- Tailwind CSS
- Chart.js

## Local development
- Install: `npm install`
- Run dev server: `npm run dev`
- Build: `npm run build`

## How it would work with a real backend
This project centralizes data access through `src/services/mockApi.ts`. To connect to a real backend, replace the mock service with API calls to REST endpoints or GraphQL, add auth, and move persistence to the server.

---

(Work in progress — more features and pages coming soon.)
