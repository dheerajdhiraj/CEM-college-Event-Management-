const Event = require('../models/Event');

// @desc    Create a new event
// @route   POST /api/events
// @access  Private (Organizer/Admin)
const createEvent = async (req, res) => {
  try {
    const { title, description, date, time, venue, category, capacity, image } = req.body;

    const event = await Event.create({
      title,
      description,
      date,
      time,
      venue,
      category,
      capacity,
      image,
      organizer: req.user._id,
      status: req.user.role === 'admin' ? 'approved' : 'pending'
    });

    const io = req.app.get('io');
    if (io) {
      const totalEvents = await Event.countDocuments();
      const pendingEvents = await Event.countDocuments({ status: 'pending' });
      io.emit('statsUpdate', { totalEvents, pendingEvents });
    }

    res.status(201).json(event);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all approved events (with pagination)
// @route   GET /api/events
// @access  Public
const getEvents = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const events = await Event.find({ status: 'approved' })
      .populate('organizer', 'name clubName')
      .skip(skip)
      .limit(limit)
      .sort({ date: 1 });
      
    const total = await Event.countDocuments({ status: 'approved' });

    res.json({
      events,
      total,
      page,
      pages: Math.ceil(total / limit)
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get event by ID
// @route   GET /api/events/:id
// @access  Public
const getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id).populate('organizer', 'name clubName');
    if (event) {
      res.json(event);
    } else {
      res.status(404).json({ message: 'Event not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get events for organizer
// @route   GET /api/events/my
// @access  Private (Organizer)
const getMyEvents = async (req, res) => {
  try {
    const events = await Event.find({ organizer: req.user._id });
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update / Cancel event
// @route   PUT /api/events/:id
// @access  Private (Organizer/Admin)
const updateEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    // Only organizer or admin
    if (event.organizer.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(401).json({ message: 'Not authorized' });
    }

    const updatedEvent = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedEvent);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Approve/Reject event
// @route   PUT /api/events/:id/status
// @access  Private (Admin)
const updateEventStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const event = await Event.findByIdAndUpdate(req.params.id, { status }, { new: true });
    const io = req.app.get('io');
    if (io) {
      const totalEvents = await Event.countDocuments();
      const pendingEvents = await Event.countDocuments({ status: 'pending' });
      const approvedEvents = await Event.countDocuments({ status: 'approved' });
      io.emit('statsUpdate', { totalEvents, pendingEvents, approvedEvents });
    }

    res.json(event);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get pending events
// @route   GET /api/events/pending
// @access  Private (Admin)
const getPendingEvents = async (req, res) => {
  try {
    const events = await Event.find({ status: 'pending' }).populate('organizer', 'name clubName');
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createEvent,
  getEvents,
  getEventById,
  getMyEvents,
  updateEvent,
  updateEventStatus,
  getPendingEvents
};
