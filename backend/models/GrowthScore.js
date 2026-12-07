
const mongoose = require('mongoose')

const growthScoreSchema = new mongoose.Schema({
  artisan: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },

  profileCompleteness: {
    type: Number,
    default: 0
  },

  profileViews: {
    type: Number,
    default: 0
  },

  conversionRate: {
    type: Number,
    default: 0
  },

  responseTime: {
    type: Number,
    default: 0
  },

  portfolioFreshness: {
    type: Number,
    default: 0
  },

  growthScore: {
    type: Number,
    default: 0
  },

  tips: [{
    type: String
  }]
}, { timestamps: true })

module.exports = mongoose.model('GrowthScore', growthScoreSchema)
