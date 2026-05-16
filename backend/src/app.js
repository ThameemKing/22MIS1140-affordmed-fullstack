const express = require("express");
const cors = require("cors");
const { requestLogger } = require("./middleware/logger");
const notificationRoutes = require("./routes/notifications");

const app = express();

app.use(cors());
app.use(express.json());
app.use(requestLogger);

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/api/notifications", notificationRoutes);

module.exports = { app };
