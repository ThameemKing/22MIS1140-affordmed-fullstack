# Database Schema (PostgreSQL)

## Tables
### notifications
- id (uuid, pk)
- title (text, not null)
- message (text, not null)
- type (varchar, not null)
- is_read (boolean, default false)
- created_at (timestamptz, not null)

### student_notifications
- id (uuid, pk)
- student_id (uuid, indexed)
- notification_id (uuid, indexed)
- is_read (boolean)
- created_at (timestamptz)

## Indexes
- `idx_notifications_type_created` on (type, created_at desc)
- `idx_student_notifications_read` on (student_id, is_read, created_at desc)

## SQL
```sql
CREATE TABLE notifications (
  id UUID PRIMARY KEY,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  type VARCHAR(20) NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE student_notifications (
  id UUID PRIMARY KEY,
  student_id UUID NOT NULL,
  notification_id UUID NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_notifications_type_created
  ON notifications (type, created_at DESC);

CREATE INDEX idx_student_notifications_read
  ON student_notifications (student_id, is_read, created_at DESC);
```

## Scaling Notes
- Composite indexes reduce filter and sort cost
- Avoid excessive indexing to keep write cost manageable
