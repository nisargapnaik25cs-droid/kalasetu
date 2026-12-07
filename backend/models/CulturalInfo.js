const mongoose = require('mongoose')

const culturalInfoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },

  region: {
    type: String,
    required: true
  },

  craftName: {
    type: String,
    required: true
  },

  description: {
    type: String,
    required: true
  },

  history: {
    type: String
  },

  techniques: [{
    type: String
  }],

  image: {
    type: String
  }
}, { timestamps: true })

module.exports = mongoose.model('CulturalInfo', culturalInfoSchema)