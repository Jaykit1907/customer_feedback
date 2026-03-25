const mongoose = require("mongoose");

const feedbackSchema = new mongoose.Schema({
  userId: String,
  feedback: String,
  date: { type: Date, default: Date.now }
});

// 🔥 FIX HERE
module.exports = mongoose.models.Feedback || mongoose.model("Feedback", feedbackSchema);