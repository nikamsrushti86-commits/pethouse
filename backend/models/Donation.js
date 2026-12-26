const mongoose = require('mongoose');

const donationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },

  donorName: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true
  },

  phone: {
    type: String,
    required: true
  },

  amount: {
    type: Number,
    required: true,
    min: 1
  },

  purpose: {
    type: String,
    required: true
  },

  paymentStatus: {
    type: String,
    enum: ['Pending', 'Completed', 'Failed'],
    default: 'Pending'
  }

}, { timestamps: true });

module.exports = mongoose.models.Donation || mongoose.model('Donation', donationSchema);