const express = require('express')
const router = express.Router()

const {
  searchProducts,
  searchArtisans
} = require('../controllers/searchController')

// Search Products
router.get('/products', searchProducts)

// Search Artisans
router.get('/artisans', searchArtisans)

module.exports = router