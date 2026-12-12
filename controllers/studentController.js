
const Student = require("../models/Student");
const bcrypt = require("bcryptjs");

// REGISTER STUDENT
exports.addStudent = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Please enter email and password"
      });
    }

    // Check existing email
    const existingStudent = await Student.findOne({
      email: email.toLowerCase().trim()
    });

    if (existingStudent) {
      return res.status(409).json({
        message: "Email already registered. Please login."
      });
    }

    // Encrypt password
    const hashedPassword = await bcrypt.hash(password, 10);

    const student = await Student.create({
      email,
      password: hashedPassword
    });

    res.status(201).json({
      message: "Register successfully",
      student: {
        id: student._id,
        email: student.email
      }
    });

  } catch (error) {
    console.log("Register Error:", error);

    res.status(500).json({
      message: "Failed to Register"
    });
  }
};


// LOGIN STUDENT
exports.loginStudent = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Please enter email and password"
      });
    }

    // Find email in MongoDB
    const student = await Student.findOne({
      email: email.toLowerCase().trim()
    });

    if (!student) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    // Check password
    const isMatch = await bcrypt.compare(
      password,
      student.password
    );

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    res.status(200).json({
      message: "Login successfully",
      student: {
        id: student._id,
        email: student.email
      }
    });

  } catch (error) {
    console.log("Login Error:", error);

    res.status(500).json({
      message: "Login failed"
    });
  }
};

