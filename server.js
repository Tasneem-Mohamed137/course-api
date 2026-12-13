require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const courseRouter = require("./routes/courseRouter");

const app = express();

// Built-in middleware: parse JSON bodies (must come BEFORE the routes)
app.use(express.json());

// Simple logger middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Mount the router
app.use("/courses", courseRouter);

// 404 for any other route
app.use((req, res) => {
  res.status(404).json({ message: "Page not found" });
});

const PORT = process.env.PORT || 5000;
const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/course-api";

const start = async () => {
  try {
    await mongoose.connect(uri);
    console.log("Successful Connection to MongoDB");
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.log(error);
  }
};

start();