const Product = require('../models/Product')
const ArtisanProfile = require('../models/ArtisanProfile')

// Search Products
const searchProducts = async (req, res) => {
  try {
    const { keyword, category } = req.query

    let filter = { available: true }

    if (keyword) {
      filter.name = { $regex: keyword, $options: 'i' }
    }

    if (category) {
      filter.category = { $regex: category, $options: 'i' }
    }

    const products = await Product.find(filter)
      .populate('artisan', 'name')

    res.status(200).json(products)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// Search Artisans
const searchArtisans = async (req, res) => {
  try {
    const { keyword, location, craftName } = req.query

    let filter = {}

    if (keyword) {
      filter.$or = [
        { craftName: { $regex: keyword, $options: 'i' } },
        { story: { $regex: keyword, $options: 'i' } }
      ]
    }

    if (location) {
      filter.location = { $regex: location, $options: 'i' }
    }

    if (craftName) {
      filter.craftName = { $regex: craftName, $options: 'i' }
    }

    const artisans = await ArtisanProfile.find(filter)
      .populate('user', 'name email')

    res.status(200).json(artisans)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

module.exports = {
  searchProducts,
  searchArtisans
}