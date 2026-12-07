const LearningRequest = require('../models/LearningRequest')

// Create Learning Request
const createLearningRequest = async (req, res) => {
  try {
    const {
      artisan,
      craftName,
      message,
      learningMode,
      sessionType,
      proposedDate
    } = req.body

    if (!artisan || !craftName) {
      return res.status(400).json({
        message: 'Please provide artisan and craft name'
      })
    }

    const request = await LearningRequest.create({
      student: req.user.id,
      artisan,
      craftName,
      message,
      learningMode,
      sessionType,
      proposedDate
    })

    res.status(201).json({
      message: 'Learning request created successfully',
      request
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
// Get My Learning Requests
const getMyLearningRequests = async (req, res) => {
  try {
    const requests = await LearningRequest.find({
      student: req.user.id
    })
      .populate('artisan', 'name email')
      .sort({ createdAt: -1 })

    res.status(200).json({
      message: 'Learning requests fetched successfully',
      requests
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
// Get Artisan Learning Requests
const getArtisanLearningRequests = async (req, res) => {
  try {
    const requests = await LearningRequest.find({
      artisan: req.user.id
    })
      .populate('student', 'name email')
      .sort({ createdAt: -1 })

    res.status(200).json({
      message: 'Artisan learning requests fetched successfully',
      requests
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
// Update Learning Request Status
const updateLearningRequestStatus = async (req, res) => {
  try {
    const { status } = req.body

    if (!['Accepted', 'Rejected'].includes(status)) {
      return res.status(400).json({
        message: 'Invalid status'
      })
    }

    const request = await LearningRequest.findOne({
      _id: req.params.id,
      artisan: req.user.id
    })

    if (!request) {
      return res.status(404).json({
        message: 'Learning request not found'
      })
    }

    request.status = status
    await request.save()

    res.status(200).json({
      message: `Learning request ${status.toLowerCase()} successfully`,
      request
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
module.exports = {
  createLearningRequest,
  getMyLearningRequests,
  getArtisanLearningRequests,
  updateLearningRequestStatus
}