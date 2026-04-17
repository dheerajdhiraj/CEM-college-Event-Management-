const Registration = require('../models/Registration');
const Event = require('../models/Event');
const { v4: uuidv4 } = require('uuid');

// @desc    Register for an event
// @route   POST /api/registrations/:eventId
// @access  Private (Student)
const registerForEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.eventId);

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    if (event.status !== 'approved') {
      return res.status(400).json({ message: 'Cannot register for an event that is not approved' });
    }

    // Check if already registered
    const existingRegistration = await Registration.findOne({
      event: req.params.eventId,
      student: req.user._id,
      status: { $ne: 'cancelled' }
    });

    if (existingRegistration) {
      return res.status(400).json({ message: 'Already registered for this event' });
    }

    let status = 'registered';
    
    // Check capacity
    if (event.registeredCount >= event.capacity) {
      status = 'waitlisted';
    }

    const registration = await Registration.create({
      event: req.params.eventId,
      student: req.user._id,
      status,
      registrationId: `REG-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
    });

    if (status === 'registered') {
      event.registeredCount += 1;
      await event.save();
    } else {
      event.waitlist.push(req.user._id);
      await event.save();
    }

    const io = req.app.get('io');
    if (io) {
      const totalRegistrations = await Registration.countDocuments({ status: 'registered' });
      io.emit('statsUpdate', { totalRegistrations });
    }

    res.status(201).json({
      message: status === 'registered' ? 'Registration successful' : 'Added to waitlist',
      registration
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get my registrations
// @route   GET /api/registrations/my
// @access  Private (Student)
const getMyRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find({ student: req.user._id })
      .populate('event', 'title date venue time category image status')
      .sort('-registeredAt');
    res.json(registrations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Cancel registration
// @route   PUT /api/registrations/:id/cancel
// @access  Private (Student)
const cancelRegistration = async (req, res) => {
  try {
    const registration = await Registration.findById(registrationId);
    if (!registration) return res.status(404).json({ message: 'Registration not found' });

    if (registration.student.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    const event = await Event.findById(registration.event);
    
    // Check if cancellation is within 24 hours (simulated logic)
    const eventDate = new Date(event.date);
    const now = new Date();
    const diff = (eventDate - now) / (1000 * 60 * 60);
    if (diff < 24) {
      return res.status(400).json({ message: 'Cannot cancel within 24 hours of event' });
    }

    const oldStatus = registration.status;
    registration.status = 'cancelled';
    await registration.save();

    if (oldStatus === 'registered') {
      // If there's someone on waitlist, move them to registered
      if (event.waitlist.length > 0) {
        const nextStudentId = event.waitlist.shift();
        const nextRegistration = await Registration.findOne({
          event: event._id,
          student: nextStudentId,
          status: 'waitlisted'
        });

        if (nextRegistration) {
          nextRegistration.status = 'registered';
          await nextRegistration.save();
          // In a real app, send "You are promoted from waitlist" email here
        }
      } else {
        event.registeredCount -= 1;
      }
      await event.save();
    } else if (oldStatus === 'waitlisted') {
      event.waitlist = event.waitlist.filter(id => id.toString() !== req.user._id.toString());
      await event.save();
    }

    const io = req.app.get('io');
    if (io) {
      const totalRegistrations = await Registration.countDocuments({ status: 'registered' });
      io.emit('statsUpdate', { totalRegistrations });
    }

    res.json({ message: 'Registration cancelled' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Mark attendance
// @route   PUT /api/registrations/:id/attendance
// @access  Private (Organizer)
const markAttendance = async (req, res) => {
  try {
    const registration = await Registration.findById(req.params.id);
    if (!registration) return res.status(404).json({ message: 'Registration not found' });

    const event = await Event.findById(registration.event);
    if (event.organizer.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    registration.attendance = true;
    await registration.save();

    res.json({ message: 'Attendance marked successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get registrations for an event
// @route   GET /api/registrations/event/:eventId
// @access  Private (Organizer/Admin)
const getEventRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find({ event: req.params.eventId })
      .populate('student', 'name email department batch');
    res.json(registrations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  registerForEvent,
  getMyRegistrations,
  cancelRegistration,
  markAttendance,
  getEventRegistrations
};
