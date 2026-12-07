
const mongoose = require('mongoose')

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },

  description: {
    type: String,
    required: true
  },

  organiser: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },

  location: {
    type: String,
    required: true
  },

  eventDate: {
    type: Date,
    required: true
  },

  image: {
    type: String
  },

  category: {
    type: String,
    default: 'Cultural Event'
  }
}, { timestamps: true })

module.exports = mongoose.model('Event', eventSchema)
