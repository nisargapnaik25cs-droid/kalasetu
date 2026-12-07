const express = require('express')
const router = express.Router()

const {
  createEvent,
  getEvents,
  getEventById,
  deleteEvent,
  updateEvent
} = require('../controllers/eventController')

const protect = require('../middleware/authMiddleware')
const authorize = require('../middleware/roleMiddleware')

// Create Event (Admin Only)
router.post('/', protect, authorize('admin'), createEvent)

// Get All Events
router.get('/', getEvents)
// Delete Event (Admin Only)
router.delete('/:id', protect, authorize('admin'), deleteEvent)
// Update Event (Admin Only)
router.put('/:id', protect, authorize('admin'), updateEvent)
// Get Single Event
router.get('/:id', getEventById)

module.exports = router