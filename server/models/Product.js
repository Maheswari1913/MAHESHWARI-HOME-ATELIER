const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  originalPrice: {
    type: Number
  },
  discount: {
    type: Number,
    default: 0
  },
  rating: {
    type: Number,
    default: 0
  },
  reviewCount: {
    type: Number,
    default: 0
  },
  category: {
    type: String,
    required: true,
    enum: ['Lighting', 'Wall Art', 'Furniture', 'Cushions', 'Vases', 'Rugs']
  },
  imageURL: {
    type: String,
    required: true
  },
  images: {
    type: [String],
    default: []
  },
  material: {
    type: String,
    default: 'Premium Quality Materials'
  },
  dimensions: {
    type: String,
    default: 'Standard Dimensions'
  },
  stock: {
    type: Number,
    default: 10
  },
  isDeleted: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Product', productSchema);
