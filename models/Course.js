const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    instructor: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    category: { type: String, required: true, trim: true },
    enrolledStudents: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true }
);

// Export the Model (NOT the schema)
module.exports = mongoose.model("Course", courseSchema);