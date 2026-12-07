const CulturalInfo = require('../models/CulturalInfo')

// Add Cultural Information
const createCulturalInfo = async (req, res) => {
  try {
    const {
      title,
      region,
      craftName,
      description,
      history,
      techniques,
      image
    } = req.body

    const culturalInfo = await CulturalInfo.create({
      title,
      region,
      craftName,
      description,
      history,
      techniques,
      image
    })

    res.status(201).json({
      message: 'Cultural information added successfully',
      culturalInfo
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// Get All Cultural Information
const getCulturalInfo = async (req, res) => {
  try {
    const information = await CulturalInfo.find()
      .sort({ createdAt: -1 })

    res.status(200).json(information)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// Get Cultural Information by ID
const getCulturalInfoById = async (req, res) => {
  try {
    const information = await CulturalInfo.findById(req.params.id)

    if (!information) {
      return res.status(404).json({
        message: 'Cultural information not found'
      })
    }

    res.status(200).json(information)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

module.exports = {
  createCulturalInfo,
  getCulturalInfo,
  getCulturalInfoById
}