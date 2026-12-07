const express = require('express')
const router = express.Router()

const {
  createCulturalInfo,
  getCulturalInfo,
  getCulturalInfoById
} = require('../controllers/culturalController')

const protect = require('../middleware/authMiddleware')
const authorize = require('../middleware/roleMiddleware')

// Add Cultural Information (Admin only)
router.post('/', protect, authorize('admin'), createCulturalInfo)

// Get All Cultural Information
router.get('/', getCulturalInfo)

// Get Cultural Information by ID
router.get('/:id', getCulturalInfoById)

module.exports = router