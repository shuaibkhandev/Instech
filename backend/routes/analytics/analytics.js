const express = require("express");
const {
  projectStatusStats,
  taskStatusStats,
  resolvedTicketsPerUser,
  moderatorPerformance,
} = require("../../controllers/analytics/analytics");

const { protect, authorize } = require("../../middlewares/authMiddleware");

const router = express.Router();

router.get(
  "/projects-status",
  protect,
  authorize("admin", "moderator"),
  projectStatusStats,
);
router.get(
  "/tasks-status",
  protect,
  authorize("admin", "moderator"),
  taskStatusStats,
);
router.get(
  "/resolved-per-user",
  protect,
  authorize("admin", "moderator"),
  resolvedTicketsPerUser,
);

router.get(
  "/user-verified-tasks",
  protect,
  authorize("admin", "moderator"),
  moderatorPerformance,
);

module.exports = router;
