const Studentdetail = require("../models/Studentdetail");

exports.handleSubmit = async (req, res) => {
  try {
    const newStudent = await Studentdetail.create(req.body);

    res.status(201).json({
      message: "Student registered successfully",
      student: newStudent
    });

  } catch (error) {
    console.error("Student save error:", error);

    res.status(500).json({
      message: "Failed to register student",
      error: error.message
    });
  }
};
