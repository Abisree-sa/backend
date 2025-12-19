const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema({
  customerName: String,
  email: String,
  message: String,
  rating: Number,
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

module.exports = mongoose.model("Feedback", feedbackSchema);