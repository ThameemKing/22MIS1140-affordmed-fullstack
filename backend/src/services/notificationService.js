const { config } = require("../config");

const fetchNotificationsFromEvaluation = async ({
  limit,
  page,
  notificationType
}) => {
  const url = new URL(`${config.evalApiBase}/notifications`);
  const params = new URLSearchParams();
  if (limit) params.set("limit", String(limit));
  if (page) params.set("page", String(page));
  if (notificationType) params.set("notification_type", notificationType);
  url.search = params.toString();

  const headers = { "Content-Type": "application/json" };
  if (process.env.EVAL_API_AUTH) {
    headers.Authorization = process.env.EVAL_API_AUTH;
  }

  const response = await fetch(url.toString(), { headers });

  if (!response.ok) {
    throw new Error(`Evaluation API error: ${response.status}`);
  }

  return response.json();
};

module.exports = { fetchNotificationsFromEvaluation };
