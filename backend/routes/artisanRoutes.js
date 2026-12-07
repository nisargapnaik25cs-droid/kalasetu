const express = require('express')
const router = express.Router()

const {
    createArtisanProfile,
  getArtisanProfile,
  getAllArtisanProfiles
} = require('../controllers/artisanController')
const protect = require('../middleware/authMiddleware')
const authorize = require('../middleware/roleMiddleware')

// Create Artisan Profile
router.post(
  '/profile',
  protect,
  authorize('artisan'),
  createArtisanProfile
)
// Get All Artisan Profiles (Public)
router.get('/all', getAllArtisanProfiles)
// Get Artisan Profile
router.get(
  '/profile',
  protect,
  authorize('artisan'),
  getArtisanProfile
)

module.exports = router