const Order = require('../models/Order')
const Product = require('../models/Product')

// Create Order
const createOrder = async (req, res) => {
  try {
    const { items, address } = req.body

    if (!items || items.length === 0 || !address) {
      return res.status(400).json({
        message: 'Please provide products and delivery address'
      })
    }

    let totalAmount = 0
    const orderItems = []

    for (const item of items) {
      const product = await Product.findById(item.product)

      if (!product || !product.available) {
        return res.status(404).json({
          message: 'Product not found or unavailable'
        })
      }

      if (!Number.isInteger(item.quantity) || item.quantity < 1) {
        return res.status(400).json({
          message: 'Invalid product quantity'
        })
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({
          message: `Insufficient stock for ${product.name}`
        })
      }

      totalAmount += product.price * item.quantity

      orderItems.push({
        product: product._id,
        quantity: item.quantity,
        price: product.price
      })
    }

    const order = await Order.create({
      customer: req.user.id,
      items: orderItems,
      totalAmount,
      address
    })

    for (const item of orderItems) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: -item.quantity }
      })
    }

    res.status(201).json({
      message: 'Order placed successfully',
      order
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
// Get My Orders
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ customer: req.user.id })
      .populate('items.product', 'name price image')
      .sort({ createdAt: -1 })

    res.status(200).json({
      message: 'Your orders fetched successfully',
      orders
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
// Update Order Status
const updateOrderStatus = async (req, res) => {
  try {
    const { orderStatus } = req.body

    const allowedStatuses = [
      'Confirmed',
      'Crafting',
      'Shipped',
      'Delivered',
      'Cancelled'
    ]

    if (!allowedStatuses.includes(orderStatus)) {
      return res.status(400).json({
        message: 'Invalid order status'
      })
    }

    const order = await Order.findById(req.params.id)

    if (!order) {
      return res.status(404).json({
        message: 'Order not found'
      })
    }
    const artisanProduct = await Product.findOne({
  _id: { $in: order.items.map(item => item.product) },
  artisan: req.user.id
})

if (!artisanProduct) {
  return res.status(403).json({
    message: 'You are not authorized to update this order'
  })
}

    order.orderStatus = orderStatus
    await order.save()

    res.status(200).json({
      message: 'Order status updated successfully',
      order
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
// Get Artisan Orders
const getArtisanOrders = async (req, res) => {
  try {
    const products = await Product.find({ artisan: req.user.id })
    const productIds = products.map(product => product._id)

    const orders = await Order.find({
      'items.product': { $in: productIds }
    })
      .populate('customer', 'name email')
      .populate('items.product', 'name price image')
      .sort({ createdAt: -1 })

    res.status(200).json({
      message: 'Artisan orders fetched successfully',
      orders
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
// Update Payment Status
const updatePaymentStatus = async (req, res) => {
  try {
    const { paymentStatus } = req.body

    const allowedStatuses = ['Pending', 'Paid', 'Failed', 'Refunded']

    if (!allowedStatuses.includes(paymentStatus)) {
      return res.status(400).json({
        message: 'Invalid payment status'
      })
    }

    const order = await Order.findById(req.params.id)

    if (!order) {
      return res.status(404).json({
        message: 'Order not found'
      })
    }

    order.paymentStatus = paymentStatus
    await order.save()

    res.status(200).json({
      message: 'Payment status updated successfully',
      order
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
module.exports = {
  createOrder,
  getMyOrders,
  updateOrderStatus,
  getArtisanOrders,
  updatePaymentStatus
}