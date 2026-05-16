const { getTopNotifications } = require("../services/priorityService");
const {
  fetchNotificationsFromEvaluation
} = require("../services/notificationService");

const listNotifications = async (req, res) => {
  const { limit = 10, page = 1, notification_type } = req.query;
  try {
    const payload = await fetchNotificationsFromEvaluation({
      limit: Number(limit),
      page: Number(page),
      notificationType: notification_type || null
    });
    res.status(200).json(payload);
  } catch (error) {
    res.status(502).json({ error: "Upstream service error" });
  }
};

const listTopNotifications = async (req, res) => {
  const { limit = 10 } = req.query;
  const items = getTopNotifications(Number(limit));
  res.status(200).json({ data: items });
};

module.exports = { listNotifications, listTopNotifications };
