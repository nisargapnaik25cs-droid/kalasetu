
const mongoose = require('mongoose')

const artisanProfileSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },

  craftName: {
    type: String,
    required: true
  },

  location: {
    type: String,
    required: true
  },

  experience: {
    type: Number,
    default: 0
  },

  story: {
    type: String
  },

  skills: [{
    type: String
  }],

  profileImage: {
    type: String
  }
}, { timestamps: true })

module.exports = mongoose.model('ArtisanProfile', artisanProfileSchema)
