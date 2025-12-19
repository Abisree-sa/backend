const Feedback = require('../models/Feedback');

exports.createFeedback = async (req, res) => {
  try {
    console.log('User from token:', req.user);
    const feedback = await Feedback.create({ ...req.body, user: req.user.id });
    res.json(feedback);
  } catch (error) {
    console.log('Create feedback error:', error.message);
    res.status(500).json({ msg: error.message });
  }
};

exports.getAllFeedbacks = async (req, res) => {
  const feedbacks = await Feedback.find();
  res.json(feedbacks);
};

exports.getFeedbackById = async (req, res) => {
  const feedback = await Feedback.findById(req.params.id);
  res.json(feedback);
};

exports.updateFeedback = async (req, res) => {
  const feedback = await Feedback.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(feedback);
};

exports.deleteFeedback = async (req, res) => {
  await Feedback.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
};