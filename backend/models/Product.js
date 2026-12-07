
const mongoose = require('mongoose')

const productSchema = new mongoose.Schema({
  artisan: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },

  name: {
    type: String,
    required: true
  },

  description: {
    type: String,
    required: true
  },

  category: {
    type: String,
    required: true
  },

  price: {
    type: Number,
    required: true
  },

  image: {
    type: String
  },

  stock: {
    type: Number,
    default: 1
  },

  available: {
    type: Boolean,
    default: true
  }
}, { timestamps: true })

module.exports = mongoose.model('Product', productSchema)
