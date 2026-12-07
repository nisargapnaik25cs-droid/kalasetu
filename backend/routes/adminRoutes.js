const express = require('express')
const router = express.Router()

const {
  getAllUsers,
  deleteUser,
  getAllProducts,
  deleteProduct,
  getDashboardStats,
  getAllOrders
} = require('../controllers/adminController')
const protect = require('../middleware/authMiddleware')
const authorize = require('../middleware/roleMiddleware')

// Get All Users (Admin Only)
router.get('/users', protect, authorize('admin'), getAllUsers)
// Get All Products (Admin Only)
router.get('/products', protect, authorize('admin'), getAllProducts)
router.get('/dashboard', protect, authorize('admin'), getDashboardStats)
// Get All Orders (Admin Only)
router.get('/orders', protect, authorize('admin'), getAllOrders)
// Delete User (Admin Only)
router.delete('/users/:id', protect, authorize('admin'), deleteUser)
// Delete Product (Admin Only)
router.delete('/products/:id', protect, authorize('admin'), deleteProduct)


module.exports = router