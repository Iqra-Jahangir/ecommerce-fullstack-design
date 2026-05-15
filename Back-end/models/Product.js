const BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name:          { type: String, required: true },
  price:         { type: Number, required: true },
  originalPrice: { type: Number, default: null }, // null = no sale; set = was this, now discounted
  category:      { type: String, required: true },
  stock:         { type: Number, default: 0 },
  image:         { type: String, default: '' },
  description:   { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);