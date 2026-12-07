const Product = require('../models/Product')

// Create Product
const createProduct = async (req, res) => {
  try {
    const { name, description, category, price, image, stock } = req.body

    const product = await Product.create({
      artisan: req.user.id,
      name,
      description,
      category,
      price,
      image,
      stock
    })

    res.status(201).json({
      message: 'Product created successfully',
      product
    })

  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
// Get All Available Products
const getProducts = async (req, res) => {
  try {
    const products = await Product.find({ available: true })
      .populate('artisan', 'name')

    res.status(200).json({
      message: 'Products fetched successfully',
      products
    })

  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
// Get Single Product
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('artisan', 'name')

    if (!product) {
      return res.status(404).json({
        message: 'Product not found'
      })
    }

    res.status(200).json({
      message: 'Product fetched successfully',
      product
    })

  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
// Update Product
const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)

    if (!product) {
      return res.status(404).json({ message: 'Product not found' })
    }

    if (product.artisan.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to update this product' })
    }

    const { name, description, category, price, image, stock } = req.body

    if (name !== undefined) product.name = name
    if (description !== undefined) product.description = description
    if (category !== undefined) product.category = category
    if (price !== undefined) product.price = price
    if (image !== undefined) product.image = image
    if (stock !== undefined) product.stock = stock

    const updatedProduct = await product.save()

    res.status(200).json({
      message: 'Product updated successfully',
      product: updatedProduct
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
// Delete Product
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)

    if (!product) {
      return res.status(404).json({ message: 'Product not found' })
    }

    if (product.artisan.toString() !== req.user.id) {
      return res.status(403).json({
        message: 'Not authorized to delete this product'
      })
    }

    await product.deleteOne()

    res.status(200).json({
      message: 'Product deleted successfully'
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
module.exports = {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct
}