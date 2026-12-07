const User = require('../models/User')
const Product = require('../models/Product')
const Order = require('../models/Order')
const LearningRequest = require('../models/LearningRequest')
const Collaboration = require('../models/Collaboration')
// Get All Users (Admin Only)
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      count: users.length,
      users
    })

  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  }
}
// Get All Products (Admin Only)
const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find()
      .populate('artisan', 'name email')
      .sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      count: products.length,
      products
    })

  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  }
}
// Delete Product (Admin Only)
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)

    if (!product) {
      return res.status(404).json({
        message: 'Product not found'
      })
    }

    await Product.findByIdAndDelete(req.params.id)

    res.status(200).json({
      success: true,
      message: 'Product deleted successfully'
    })

  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  }
}
// Delete User (Admin Only)
const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id)

    if (!user) {
      return res.status(404).json({
        message: 'User not found'
      })
    }

    if (user.role === 'admin') {
      return res.status(403).json({
        message: 'Cannot delete an admin account'
      })
    }

    await User.findByIdAndDelete(req.params.id)

    res.status(200).json({
      success: true,
      message: 'User deleted successfully'
    })

  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  }
}
// Get Admin Dashboard Statistics
const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments()
    const totalArtisans = await User.countDocuments({ role: 'artisan' })
    const totalCustomers = await User.countDocuments({ role: 'customer' })
    const totalProducts = await Product.countDocuments()
    const totalOrders = await Order.countDocuments()
    const totalLearningRequests = await LearningRequest.countDocuments()
    const totalCollaborations = await Collaboration.countDocuments()

    res.status(200).json({
      success: true,
      stats: {
        totalUsers,
        totalArtisans,
        totalCustomers,
        totalProducts,
        totalOrders,
        totalLearningRequests,
        totalCollaborations
      }
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
// Get All Orders (Admin Only)
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('customer', 'name email')
      .sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      count: orders.length,
      orders
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
module.exports = {
  getAllUsers,
  deleteUser,
  getAllProducts,
  deleteProduct,
  getDashboardStats,
  getAllOrders
}