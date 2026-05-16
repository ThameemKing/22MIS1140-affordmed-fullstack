# AffordMed Full Stack Notification Platform

## Project Overview
This project is a production-style campus notification platform built for the AffordMed hiring evaluation. It focuses on scalable architecture, clean engineering practices, and a responsive UI for desktop and mobile.

## Architecture
- Frontend: Next.js + Material UI
- Backend: Node.js + Express
- Database: PostgreSQL
- Realtime: Socket.IO
- Queue: BullMQ with Redis
- Logging: Winston-based middleware

## Tech Stack
- Frontend: Next.js, React, Material UI, Axios, TypeScript
- Backend: Express, Socket.IO, PostgreSQL, Redis, BullMQ, Winston

## Setup Instructions
### Prerequisites
- Node.js 18+
- PostgreSQL
- Redis

### Backend
1. Copy env example: `backend/.env.example` to `backend/.env`
2. Install deps: `npm install` (in backend)
3. Run dev server: `npm run dev`

### Frontend
1. Copy env example: `frontend/.env.example` to `frontend/.env`
2. Install deps: `npm install` (in frontend)
3. Run dev server: `npm run dev`

Frontend runs on `http://localhost:3000`.

## API Explanation
See [docs/api-contracts/notifications.md](docs/api-contracts/notifications.md) for endpoint contracts, pagination, filtering, and WebSocket events.

## Evaluation API Auth Note
If the evaluation API requires an Authorization header at runtime, set `EVAL_API_AUTH` in `backend/.env` and call the backend proxy at `http://localhost:5000/api` from the frontend.

## Scalability Explanation
- Database indexing and composite indexes for frequent filters
- Redis caching for unread counts and recent notifications
- Queue-based bulk notification delivery using BullMQ
- WebSocket only for latest notifications to reduce churn

## Screenshots
Place desktop images in `screenshots/desktop/` and mobile images in `screenshots/mobile/`.

## Frontend Preview
Include screenshots and a short video walkthrough in `recordings/`.

## Assumptions
- Authentication is not required.
- The provided evaluation API is used for frontend data.

## Optimization Techniques
- Pagination and filtering at the API level
- Composite indexes for common filters
- Redis caching for unread notifications
- Lazy loading on frontend lists
