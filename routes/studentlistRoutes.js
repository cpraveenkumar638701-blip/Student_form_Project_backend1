const express = require("express");
const router = express.Router();

const {
  addStudent,
  getStudents,
  deleteStudent,
  deleteAllStudents
} = require("../controllers/studentlistController");

// Register student
router.post("/", addStudent);

// Get all students
router.get("/", getStudents);

// Delete all students
router.delete("/", deleteAllStudents);

// Delete one student
router.delete("/:id", deleteStudent);

module.exports = router;