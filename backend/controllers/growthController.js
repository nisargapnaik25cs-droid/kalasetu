const GrowthScore = require('../models/GrowthScore')

// Get Artisan Growth Score
const getGrowthScore = async (req, res) => {
  try {
    let growth = await GrowthScore.findOne({
      artisan: req.user.id
    })

    if (!growth) {
      growth = await GrowthScore.create({
        artisan: req.user.id
      })
    }

    res.status(200).json({
      success: true,
      growth
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// Update Artisan Growth Score
const updateGrowthScore = async (req, res) => {
  try {
    const {
      profileCompleteness,
      profileViews,
      conversionRate,
      responseTime,
      portfolioFreshness,
      growthScore,
      tips
    } = req.body

    const growth = await GrowthScore.findOneAndUpdate(
      { artisan: req.user.id },
      {
        profileCompleteness,
        profileViews,
        conversionRate,
        responseTime,
        portfolioFreshness,
        growthScore,
        tips
      },
      { new: true, upsert: true, runValidators: true }
    )

    res.status(200).json({
      success: true,
      message: 'Growth score updated successfully',
      growth
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

module.exports = {
  getGrowthScore,
  updateGrowthScore
}