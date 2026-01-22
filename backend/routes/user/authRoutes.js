const express = require("express");
const {
  register,
  login,
  getAllUsers,
  updateUserRole,
} = require("../../controllers/user/authController");
const { protect, authorize } = require("../../middlewares/authMiddleware");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/users", protect, authorize("admin", "moderator"), getAllUsers);
router.put("/users/:userId/role", protect, authorize("admin"), updateUserRole);

module.exports = router;
