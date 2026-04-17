const express = require('express');
const router = express.Router();
const {
  createEvent,
  getEvents,
  getEventById,
  getMyEvents,
  updateEvent,
  updateEventStatus,
  getPendingEvents
} = require('../controllers/eventController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.route('/')
  .get(getEvents)
  .post(protect, authorize('organizer', 'admin'), createEvent);

router.get('/my', protect, authorize('organizer'), getMyEvents);
router.get('/pending', protect, authorize('admin'), getPendingEvents);

router.route('/:id')
  .get(getEventById)
  .put(protect, authorize('organizer', 'admin'), updateEvent);

router.put('/:id/status', protect, authorize('admin'), updateEventStatus);

module.exports = router;
