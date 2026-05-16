# Notifications API Contract

## Base URL
`http://4.224.186.213/evaluation-service`

## GET /notifications
Fetch paginated notifications.

### Query Params
- `limit` (number)
- `page` (number)
- `notification_type` (Event | Result | Placement)

### Headers (if required by evaluation API)
- `Authorization`: provided by the evaluation team

### Response 200
```json
{
  "data": [
    {
      "id": "uuid",
      "title": "Placement Drive",
      "message": "Company X visiting",
      "type": "Placement",
      "isRead": false,
      "createdAt": "2026-05-16T10:12:00Z"
    }
  ],
  "pagination": {
    "limit": 10,
    "page": 1,
    "total": 200
  }
}
```

### Response 400
```json
{ "error": "Invalid query parameters" }
```

## GET /notifications/top
Return top priority notifications.

### Query Params
- `limit` (number)

### Response 200
```json
{ "data": [ { "id": "uuid", "type": "Placement" } ] }
```

## WebSocket Events
- `notification:new` => payload: notification object
