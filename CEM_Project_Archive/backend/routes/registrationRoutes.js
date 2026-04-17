const express = require('express');
const router = express.Router();
const {
  registerForEvent,
  getMyRegistrations,
  cancelRegistration,
  markAttendance,
  getEventRegistrations
} = require('../controllers/registrationController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/:eventId', protect, authorize('student'), registerForEvent);
router.get('/my', protect, authorize('student'), getMyRegistrations);
router.put('/:id/cancel', protect, authorize('student'), cancelRegistration);
router.put('/:id/attendance', protect, authorize('organizer'), markAttendance);
router.get('/event/:eventId', protect, authorize('organizer', 'admin'), getEventRegistrations);

module.exports = router;
