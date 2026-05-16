# Query Optimization

## Why Queries Slow at Scale
- Full table scans for type + unread filters
- Sorting costs when no index covers `created_at`
- Large offsets in pagination

## Better Indexing
Avoid indexing every column. Use composite indexes that match query patterns.

### Recommended Composite Index
- `(student_id, is_read, created_at DESC)`

## Optimized Queries
```sql
SELECT * FROM student_notifications
WHERE student_id = $1 AND is_read = false
ORDER BY created_at DESC
LIMIT 20 OFFSET 0;
```

## Placement Notifications (Last 7 Days)
```sql
SELECT * FROM notifications
WHERE type = 'Placement'
  AND created_at >= now() - interval '7 days'
ORDER BY created_at DESC;
```
