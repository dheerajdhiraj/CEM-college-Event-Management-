const Feedback = require('../models/Feedback');
const Registration = require('../models/Registration');

// @desc    Submit feedback
// @route   POST /api/feedback/:registrationId
// @access  Private (Student)
const submitFeedback = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const registration = await Registration.findById(req.params.registrationId).populate('event');

    if (!registration) {
      return res.status(404).json({ message: 'Registration not found' });
    }

    if (registration.student.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    // Check if event is completed (simulated logic)
    const eventDate = new Date(registration.event.date);
    if (eventDate > new Date()) {
      return res.status(400).json({ message: 'Cannot submit feedback before event completion' });
    }

    // Prevent duplicate feedback
    const existingFeedback = await Feedback.findOne({ registration: req.params.registrationId });
    if (existingFeedback) {
      return res.status(400).json({ message: 'Feedback already submitted' });
    }

    const feedback = await Feedback.create({
      event: registration.event._id,
      student: req.user._id,
      registration: registration._id,
      rating,
      comment
    });

    res.status(201).json(feedback);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get feedback for an event
// @route   GET /api/feedback/event/:eventId
// @access  Public
const getEventFeedback = async (req, res) => {
  try {
    const feedbacks = await Feedback.find({ event: req.params.eventId }).populate('student', 'name');
    res.json(feedbacks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { submitFeedback, getEventFeedback };
