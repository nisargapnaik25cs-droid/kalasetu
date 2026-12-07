
const mongoose = require('mongoose')

const learningRequestSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },

  artisan: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },

  craftName: {
    type: String,
    required: true
  },

  message: {
    type: String
  },

  learningMode: {
    type: String,
    enum: ['Online', 'Offline'],
    default: 'Online'
  },

  sessionType: {
    type: String,
    enum: ['Single Session', 'Course'],
    default: 'Single Session'
  },

  proposedDate: {
    type: Date
  },

  price: {
    type: Number,
    default: 0
  },

  status: {
    type: String,
    enum: ['Pending', 'Accepted', 'Rejected'],
    default: 'Pending'
  }
}, { timestamps: true })

module.exports = mongoose.model('LearningRequest', learningRequestSchema)
