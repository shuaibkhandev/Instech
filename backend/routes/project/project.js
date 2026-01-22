const express = require("express");
const {
  createProject,
  getProjects,
  deleteProject,
  updateProjectStatus,
} = require("../../controllers/project/project");
const { protect, authorize } = require("../../middlewares/authMiddleware");

const router = express.Router();

router.post("/", protect, authorize("admin", "moderator"), createProject);
router.get("/", protect, getProjects);
router.put(
  "/:id/status",
  protect,
  authorize("admin", "moderator"),
  updateProjectStatus,
);
router.delete("/:id", protect, authorize("admin", "moderator"), deleteProject);

module.exports = router;
