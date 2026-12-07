const express = require('express')
const router = express.Router()

const {
  createLearningRequest,
  getMyLearningRequests,
  getArtisanLearningRequests,
  updateLearningRequestStatus
} = require('../controllers/learningController')
const protect = require('../middleware/authMiddleware')
const authorize = require('../middleware/roleMiddleware')

// Create Learning Request
router.post('/', protect, authorize('customer'), createLearningRequest)
// Get My Learning Requests
router.get('/my-requests', protect, authorize('customer'), getMyLearningRequests)
// Get Artisan Learning Requests
router.get('/artisan-requests', protect, authorize('artisan'), getArtisanLearningRequests)
// Accept or Reject Learning Request
router.put('/:id/status', protect, authorize('artisan'), updateLearningRequestStatus)

module.exports = router