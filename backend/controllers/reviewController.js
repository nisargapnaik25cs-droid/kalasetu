const Review = require('../models/Review')

// Create Review
const createReview = async (req, res) => {
  try {
    const { artisan, product, rating, comment } = req.body

    if (!artisan || !rating || !comment) {
      return res.status(400).json({
        message: 'Please provide artisan, rating and comment'
      })
    }

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return res.status(400).json({
        message: 'Rating must be between 1 and 5'
      })
    }

    const review = await Review.create({
      customer: req.user.id,
      artisan,
      product,
      rating,
      comment
    })

    res.status(201).json({
      message: 'Review created successfully',
      review
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// Get Artisan Reviews
const getArtisanReviews = async (req, res) => {
  try {
    const reviews = await Review.find({
      artisan: req.params.artisanId
    })
      .populate('customer', 'name')
      .populate('product', 'name')
      .sort({ createdAt: -1 })

    res.status(200).json(reviews)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

module.exports = {
  createReview,
  getArtisanReviews
}