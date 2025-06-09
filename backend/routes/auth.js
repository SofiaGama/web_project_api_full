const express = require("express");
const { login, register } = require("../controllers/users");
const {
  validateUserLogin,
  validateUserRegistration,
} = require("../middlewares/validations");

const router = express.Router();

router.post("/signin", validateUserLogin, login);
router.post("/signup", validateUserRegistration, register);

module.exports = router;
