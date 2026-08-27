const express = require("express");
const router = express.Router();
const {
  createAdmin,
  loginAdmin
} = require("../controllers/admin.controller");

router.post("/register", createAdmin);
router.post("/login", loginAdmin);

module.exports = router;
