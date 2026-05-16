const config = {
  port: process.env.PORT || 5000,
  socketPort: process.env.SOCKET_PORT || 5001,
  databaseUrl: process.env.DATABASE_URL || "",
  redisUrl: process.env.REDIS_URL || "",
  evalApiBase:
    process.env.EVAL_API_BASE || "http://4.224.186.213/evaluation-service"
};

module.exports = { config };
