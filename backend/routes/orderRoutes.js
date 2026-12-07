const express = require('express')
const router = express.Router()

const {
  createOrder,
  getMyOrders,
  updateOrderStatus,
  getArtisanOrders,
  updatePaymentStatus
} = require('../controllers/orderController')
const protect = require('../middleware/authMiddleware')
const authorize = require('../middleware/roleMiddleware')
// Get My Orders
router.get('/my-orders', protect, authorize('customer'), getMyOrders)
// Get Artisan Orders
router.get('/artisan-orders', protect, authorize('artisan'), getArtisanOrders)
// Update Order Status
router.put('/:id/status', protect, authorize('artisan'), updateOrderStatus)
// Update Payment Status
router.put('/:id/payment', protect, authorize('admin'), updatePaymentStatus)
// Create Order
router.post('/', protect, authorize('customer'), createOrder)

module.exports = router