
const express = require("express");
const router = express.Router();

const {
  addStudent,
  loginStudent
} = require("../controllers/studentController");

// Register API
router.post("/register", addStudent);

// Login API
router.post("/login", loginStudent);

module.exports = router;


