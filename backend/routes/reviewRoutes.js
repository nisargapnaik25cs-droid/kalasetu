const express = require('express')
const router = express.Router()

const {
  createReview,
  getArtisanReviews
} = require('../controllers/reviewController')

const protect = require('../middleware/authMiddleware')
const authorize = require('../middleware/roleMiddleware')

// Create Review
router.post('/', protect, authorize('customer'), createReview)

// Get Artisan Reviews
router.get('/:artisanId', getArtisanReviews)

module.exports = router