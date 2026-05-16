# Backend सेवा

## Overview
Express API for notifications, logging middleware, Socket.IO realtime events, and BullMQ queue processing.

## Run
1. Copy `.env.example` to `.env`
2. `npm install`
3. `npm run dev`

## Key Folders
- `src/middleware`: logging middleware
- `src/routes`: REST APIs
- `src/sockets`: Socket.IO setup
- `src/queue`: BullMQ queue + worker stubs
- `src/cache`: Redis client
