const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    lowercase: true,
    trim: true,
    unique: true
  },
  amazonPrice: { type: Number, default: null },
  flipkartPrice: { type: Number, default: null },
  cromaPrice: { type: Number, default: null },
  category: { type: String, default: 'Electronics' }
}, { timestamps: true });

module.exports = mongoose.model('Product', ProductSchema);
