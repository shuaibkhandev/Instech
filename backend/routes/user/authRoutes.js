const express = require("express");
const {
  register,
  login,
  getAllUsers,
} = require("../../controllers/user/authController");
const { protect, authorize } = require("../../middlewares/authMiddleware");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/", protect, authorize("admin", "moderator"), getAllUsers);

module.exports = router;
