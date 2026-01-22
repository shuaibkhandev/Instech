const express = require("express");
const {
  createTask,
  getMyTasks,
  resolveTask,
  verifyTask,
  getAllTasks,
  updateTaskStatus,
} = require("../../controllers/task/task");

const { protect, authorize } = require("../../middlewares/authMiddleware");

const router = express.Router();

router.post("/", protect, authorize("admin", "moderator"), createTask);
router.get("/", protect, authorize("admin", "moderator"), getAllTasks);
router.get("/my", protect, authorize("user", "admin", "moderator"), getMyTasks);
router.put(
  "/resolve/:id",
  protect,
  authorize("user", "admin", "moderator"),
  resolveTask,
);
router.put("/verify/:id", protect, authorize("moderator", "admin"), verifyTask);
router.put(
  "/status/:id",
  protect,
  authorize("admin", "moderator"),
  updateTaskStatus,
);

module.exports = router;
