# Performance Optimization

## Redis Caching
- Cache unread counts per student
- Cache latest notification list
- Invalidate cache on new notification insert

## Pagination
- `limit` and `page` for REST API
- Cursor pagination for large scale lists

## Lazy Loading
- Frontend loads next page on demand

## WebSocket Optimization
- Emit only newest notification payload
- Clients fetch full list via REST

## Tradeoffs
- Caching improves read latency but needs invalidation
- Cursor pagination reduces offset cost but adds client complexity
