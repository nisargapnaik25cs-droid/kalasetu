const express = require('express')
const router = express.Router()

const {
  createCollaboration,
  getMyCollaborations,
  getArtisanCollaborations,
  updateCollaborationStatus
} = require('../controllers/collaborationController')

const protect = require('../middleware/authMiddleware')
const authorize = require('../middleware/roleMiddleware')

// Create Collaboration Request
router.post('/', protect, authorize('customer'), createCollaboration)

// Get My Collaboration Requests
router.get('/my-collaborations', protect, authorize('customer'), getMyCollaborations)

// Get Requests Received by Artisan
router.get('/artisan-collaborations', protect, authorize('artisan'), getArtisanCollaborations)

// Accept or Reject Collaboration
router.put('/:id/status', protect, authorize('artisan'), updateCollaborationStatus)

module.exports = router