

require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const studentRoutes = require("./routes/studentRoutes");
const studentlistRoutes = require("./routes/studentlistRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Login and Register
app.use("/students", studentRoutes);

// Student Details
app.use("/studentlist", studentlistRoutes);

// Test API
app.get("/", (req, res) => {
  res.send("Student Management Backend is running");
});

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully");

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.log("MongoDB connection error:", error.message);
  });
