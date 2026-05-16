const express = require("express");
const {
  listNotifications,
  listTopNotifications
} = require("../controllers/notificationsController");

const router = express.Router();

router.get("/", listNotifications);
router.get("/top", listTopNotifications);

module.exports = router;
