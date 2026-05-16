const { Queue } = require("bullmq");
const { redisConnection } = require("../cache/redisClient");

const bulkQueue = new Queue("bulk-notifications", {
  connection: redisConnection
});

const enqueueBulkNotifications = async (payload) => {
  await bulkQueue.add("bulk-send", payload, {
    attempts: 3,
    backoff: { type: "exponential", delay: 5000 }
  });
};

module.exports = { bulkQueue, enqueueBulkNotifications };
