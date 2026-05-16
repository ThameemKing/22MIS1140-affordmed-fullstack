# Notification System Design

## Goals
- Scalable notification delivery for a campus population
- Fast read paths for unread and recent notifications
- Real-time updates without overloading clients

## Core Components
- API Layer: Express REST APIs for listing, filtering, and marking read
- Database: PostgreSQL for persistent notifications and read state
- Cache: Redis for unread count and recent notifications
- Realtime: Socket.IO for new notification events
- Queue: BullMQ for bulk notification processing

## Data Flow
1. Admin or system triggers notification creation
2. API enqueues bulk job to Redis queue
3. Workers persist notifications to PostgreSQL
4. Cache is updated for unread counts and recent items
5. Socket.IO emits `notification:new` to clients

## Notification Types
- Event
- Result
- Placement

## Pagination and Filtering
- Offset pagination using `limit` and `page`
- Filter by `notification_type`

## WebSocket Strategy
- Emit only new notification payloads
- Clients request full list via REST
- Reduce client sync overhead and avoid full list pushes
