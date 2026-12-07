const ArtisanProfile = require('../models/ArtisanProfile')

// Create Artisan Profile
const createArtisanProfile = async (req, res) => {
  try {
    const { craftName, location, experience, story, skills, profileImage } = req.body

    const existingProfile = await ArtisanProfile.findOne({
      user: req.user.id
    })

    if (existingProfile) {
      return res.status(400).json({
        message: 'Artisan profile already exists'
      })
    }

    const profile = await ArtisanProfile.create({
      user: req.user.id,
      craftName,
      location,
      experience,
      story,
      skills,
      profileImage
    })

    res.status(201).json({
      message: 'Artisan profile created successfully',
      profile
    })

  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// Get Artisan Profile
const getArtisanProfile = async (req, res) => {
  try {
    const profile = await ArtisanProfile.findOne({
      user: req.user.id
    })

    if (!profile) {
      return res.status(404).json({
        message: 'Artisan profile not found'
      })
    }

    res.status(200).json({
      profile
    })

  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
// Get All Artisan Profiles
const getAllArtisanProfiles = async (req, res) => {
  try {
    const profiles = await ArtisanProfile.find()
      .populate('user', 'name email')

    res.status(200).json({
      count: profiles.length,
      profiles
    })

  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
module.exports = {
  createArtisanProfile,
  getArtisanProfile,
  getAllArtisanProfiles
}