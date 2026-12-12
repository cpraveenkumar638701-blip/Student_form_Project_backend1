const Studentlist = require("../models/Studentlist");

// REGISTER STUDENT
const addStudent = async (req, res) => {
  try {
    const { name, email, phone, gender, course, address } = req.body;

    const student = new Studentlist({
      name,
      email,
      phone,
      gender,
      course,
      address
    });

    const savedStudent = await student.save();

    res.status(201).json({
      message: "Student registered successfully",
      student: savedStudent
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to register student",
      error: error.message
    });
  }
};

// GET ALL STUDENTS
const getStudents = async (req, res) => {
  try {
    const students = await Studentlist.find().sort({ createdAt: -1 });
    res.status(200).json(students);
  } catch (error) {
    res.status(500).json({
      message: "Failed to get students",
      error: error.message
    });
  }
};

// DELETE ONE STUDENT
const deleteStudent = async (req, res) => {
  try {
    const student = await Studentlist.findByIdAndDelete(req.params.id);

    if (!student) {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    res.status(200).json({
      message: "Student deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      message: "Delete failed",
      error: error.message
    });
  }
};

// DELETE ALL STUDENTS
const deleteAllStudents = async (req, res) => {
  try {
    await Studentlist.deleteMany({});

    res.status(200).json({
      message: "All students deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete students",
      error: error.message
    });
  }
};

module.exports = {
  addStudent,
  getStudents,
  deleteStudent,
  deleteAllStudents
};