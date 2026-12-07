const express = require('express')
const router = express.Router()

const {
  getGrowthScore,
  updateGrowthScore
} = require('../controllers/growthController')

const protect = require('../middleware/authMiddleware')
const authorize = require('../middleware/roleMiddleware')

// Get Artisan Growth Score
router.get('/', protect, authorize('artisan'), getGrowthScore)

// Update Artisan Growth Score
router.put('/', protect, authorize('artisan'), updateGrowthScore)

module.exports = router