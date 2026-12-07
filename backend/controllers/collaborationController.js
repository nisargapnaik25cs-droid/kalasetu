const Collaboration = require('../models/Collaboration')

// Create Collaboration Request
const createCollaboration = async (req, res) => {
  try {
    const {
      artisan,
      title,
      description,
      budget,
      timeline,
      deliverables
    } = req.body

    if (!artisan || !title || !description) {
      return res.status(400).json({
        message: 'Please provide artisan, title and description'
      })
    }

    const collaboration = await Collaboration.create({
      proposer: req.user.id,
      artisan,
      title,
      description,
      budget,
      timeline,
      deliverables
    })

    res.status(201).json({
      message: 'Collaboration request created successfully',
      collaboration
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// Get My Collaboration Requests
const getMyCollaborations = async (req, res) => {
  try {
    const collaborations = await Collaboration.find({
      proposer: req.user.id
    }).populate('artisan', 'name email')

    res.status(200).json(collaborations)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// Get Collaboration Requests Received by Artisan
const getArtisanCollaborations = async (req, res) => {
  try {
    const collaborations = await Collaboration.find({
      artisan: req.user.id
    }).populate('proposer', 'name email')

    res.status(200).json(collaborations)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// Accept or Reject Collaboration
const updateCollaborationStatus = async (req, res) => {
  try {
    const { status } = req.body

    if (!['Accepted', 'Rejected'].includes(status)) {
      return res.status(400).json({
        message: 'Invalid collaboration status'
      })
    }

    const collaboration = await Collaboration.findOne({
      _id: req.params.id,
      artisan: req.user.id
    })

    if (!collaboration) {
      return res.status(404).json({
        message: 'Collaboration request not found'
      })
    }

    collaboration.status = status
    await collaboration.save()

    res.status(200).json({
      message: 'Collaboration status updated successfully',
      collaboration
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

module.exports = {
  createCollaboration,
  getMyCollaborations,
  getArtisanCollaborations,
  updateCollaborationStatus
}