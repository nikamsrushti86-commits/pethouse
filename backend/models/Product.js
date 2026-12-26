
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    category: {
      type: String,
      required: true,
      enum: ['Food', 'Grooming', 'Toys', 'Accessories']
    },

    price: {
      type: Number,
      required: true,
      min: 1
    },

    image: {
      type: String,
      required: true
    },

    description: {
      type: String,
      required: true,
      trim: true
    },

    rating: {
      type: Number,
      default: 4.5,
      min: 1,
      max: 5
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Product', productSchema);
