
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const studentRoutes = require("./routes/studentRoutes");
const studentdetailRoutes = require("./routes/studentdetailRoutes");
const studentlistRoutes = require("./routes/studentlistRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/students", studentRoutes);
app.use("/studentdetail", studentdetailRoutes);
app.use("/studentlist", studentlistRoutes);

// MongoDB connection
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
