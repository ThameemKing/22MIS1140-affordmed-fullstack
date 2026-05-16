const config = {
  port: process.env.PORT || 5000,
  socketPort: process.env.SOCKET_PORT || 5001,
  databaseUrl: process.env.DATABASE_URL || "",
  redisUrl: process.env.REDIS_URL || ""
};

module.exports = { config };
