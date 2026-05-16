const { createClient } = require("redis");

global.redisClient = global.redisClient || null;

const redisConnection = { url: process.env.REDIS_URL || "" };

const getRedisClient = async () => {
  if (!global.redisClient) {
    const client = createClient(redisConnection);
    client.on("error", () => {});
    await client.connect();
    global.redisClient = client;
  }
  return global.redisClient;
};

module.exports = { getRedisClient, redisConnection };
