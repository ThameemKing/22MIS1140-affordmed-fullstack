const { PriorityQueue } = require("../utils/priorityQueue");

const typeWeight = {
  Placement: 1,
  Result: 2,
  Event: 3
};

const compareNotifications = (a, b) => {
  if (typeWeight[a.type] !== typeWeight[b.type]) {
    return typeWeight[a.type] - typeWeight[b.type];
  }
  return new Date(b.createdAt) - new Date(a.createdAt);
};

const queue = new PriorityQueue(compareNotifications);

const addNotification = (notification) => {
  queue.push(notification);
};

const getTopNotifications = (limit) => {
  const results = [];
  const temp = [];
  for (let i = 0; i < limit; i += 1) {
    const item = queue.pop();
    if (!item) break;
    results.push(item);
    temp.push(item);
  }
  temp.forEach((item) => queue.push(item));
  return results;
};

module.exports = { addNotification, getTopNotifications };
