const Event = require('../models/Event')

// Create Event (Admin Only)
const createEvent = async (req, res) => {
  try {
    const {
      title,
      description,
      location,
      eventDate,
      image,
      category
    } = req.body

    const event = await Event.create({
      title,
      description,
      organiser: req.user.id,
      location,
      eventDate,
      image,
      category
    })

    res.status(201).json({
      success: true,
      message: 'Event created successfully',
      event
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// Get All Events (Public)
const getEvents = async (req, res) => {
  try {
    const events = await Event.find()
      .populate('organiser', 'name email')
      .sort({ eventDate: 1 })

    res.status(200).json({
      success: true,
      count: events.length,
      events
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// Get Single Event (Public)
const getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id)
      .populate('organiser', 'name email')

    if (!event) {
      return res.status(404).json({ message: 'Event not found' })
    }

    res.status(200).json({
      success: true,
      event
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
// Delete Event (Admin Only)
const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id)

    if (!event) {
      return res.status(404).json({
        message: 'Event not found'
      })
    }

    await Event.findByIdAndDelete(req.params.id)

    res.status(200).json({
      success: true,
      message: 'Event deleted successfully'
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
// Update Event (Admin Only)
const updateEvent = async (req, res) => {
  try {
    const event = await Event.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )

    if (!event) {
      return res.status(404).json({
        message: 'Event not found'
      })
    }

    res.status(200).json({
      success: true,
      message: 'Event updated successfully',
      event
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
module.exports = {
  createEvent,
  getEvents,
  getEventById,
  deleteEvent,
  updateEvent
}