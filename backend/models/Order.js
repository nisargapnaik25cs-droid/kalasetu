
const mongoose = require('mongoose')

const orderSchema = new mongoose.Schema({
  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },

  items: [{
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product'
    },
    quantity: {
      type: Number,
      required: true
    },
    price: {
      type: Number,
      required: true
    }
  }],

  totalAmount: {
    type: Number,
    required: true
  },

  address: {
    type: String,
    required: true
  },

  orderStatus: {
    type: String,
    enum: ['Placed', 'Confirmed', 'Crafting', 'Shipped', 'Delivered', 'Cancelled'],
    default: 'Placed'
  },

  paymentStatus: {
    type: String,
    enum: ['Pending', 'Paid', 'Failed', 'Refunded'],
    default: 'Pending'
  }
}, { timestamps: true })

module.exports = mongoose.model('Order', orderSchema)
