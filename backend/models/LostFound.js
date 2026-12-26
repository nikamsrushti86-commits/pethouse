
const mongoose = require('mongoose');

const lostFoundSchema = new mongoose.Schema({

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },

  petName: {
    type: String,
    required: true
  },

  petType: {
    type: String,
    required: true
  },

  breed: {
    type: String
  },

  status: {
    type: String,
    enum: ['Lost', 'Found'],
    required: true
  },

  description: {
    type: String,
    required: true
  },

  location: {
    type: String,
    required: true
  },

  contactName: {
    type: String,
    required: true
  },

  phone: {
    type: String,
    required: true
  },

  image: {
    type: String
  },

  reportStatus: {
    type: String,
    enum: ['Active', 'Resolved'],
    default: 'Active'
  }

}, { timestamps: true });

module.exports = mongoose.model('LostFound', lostFoundSchema);
