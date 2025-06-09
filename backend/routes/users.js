const express = require("express");
const {
  getUsers,
  getUserById,
  getCurrentUser,
  updateProfile,
  updateAvatar,
} = require("../controllers/users");

const {
  validateUpdateProfile,
  validateUpdateAvatar,
  validateIdParam,
} = require("../middlewares/validations");

const router = express.Router();

router.get("/", getUsers);
router.get("/me", getCurrentUser);
router.get("/:id", validateIdParam, getUserById);
router.patch("/me", validateUpdateProfile, updateProfile);
router.patch("/me/avatar", validateUpdateAvatar, updateAvatar);

module.exports = router;
