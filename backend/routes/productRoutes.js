const express = require('express')
const router = express.Router()

const {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct
} = require('../controllers/productController')
const protect = require('../middleware/authMiddleware')
const authorize = require('../middleware/roleMiddleware')
// Get All Available Products
router.get('/', getProducts)
router.get('/:id', getProductById)
// Update Product
router.put('/:id', protect, authorize('artisan'), updateProduct)
// Delete Product
router.delete('/:id', protect, authorize('artisan'), deleteProduct)
// Create Product
router.post(
  '/',
  protect,
  authorize('artisan'),
  createProduct
)

module.exports = router