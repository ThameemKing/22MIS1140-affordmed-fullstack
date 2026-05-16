const { getTopNotifications } = require("../services/priorityService");

const listNotifications = async (req, res) => {
  const { limit = 10, page = 1, notification_type } = req.query;
  res.status(200).json({
    data: [],
    pagination: {
      limit: Number(limit),
      page: Number(page),
      total: 0
    },
    filter: notification_type || null
  });
};

const listTopNotifications = async (req, res) => {
  const { limit = 10 } = req.query;
  const items = getTopNotifications(Number(limit));
  res.status(200).json({ data: items });
};

module.exports = { listNotifications, listTopNotifications };
