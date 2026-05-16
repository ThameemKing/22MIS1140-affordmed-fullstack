# Bulk Notification System

## Goal
Send notifications to 50,000 students reliably.

## Architecture
HR Action -> Queue -> Workers -> Email + DB Save + Push

## Queue Strategy
- BullMQ with Redis
- Retries and exponential backoff
- Dead letter queue for failures

## Worker Pseudocode
```js
const worker = new Worker("bulk-notifications", async (job) => {
  const { studentIds, payload } = job.data;
  for (const id of studentIds) {
    await saveNotification(id, payload);
    await sendEmail(id, payload);
    await pushRealtime(id, payload);
  }
});
```

## Reliability Improvements
- Async processing avoids API timeouts
- Retries handle transient email failures
- DLQ supports manual recovery
