# Top Priority Notifications

## Priority Rules
- Placement > Result > Event
- Recent items win when types match

## Strategy
- In-memory priority queue with custom comparator
- Pop top N without full list sort

## Example
```js
const typeWeight = { Placement: 1, Result: 2, Event: 3 };
const compare = (a, b) => {
  if (typeWeight[a.type] !== typeWeight[b.type]) {
    return typeWeight[a.type] - typeWeight[b.type];
  }
  return new Date(b.createdAt) - new Date(a.createdAt);
};
```

## Screenshot Instructions
- Show top 10 list on Priority Notifications page
- Capture desktop and mobile views
