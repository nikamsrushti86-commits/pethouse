const mongoose = require('mongoose');

const veterinarySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },

  ownerName: {
    type: String,
    required: true
  },

  phone: {
    type: String,
    required: true
  },

  email: {
    type: String,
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

  doctorName: {
    type: String,
    required: true
  },

  appointmentDate: {
    type: Date,
    required: true
  },

  appointmentTime: {
    type: String,
    required: true
  },

  problem: {
    type: String,
    required: true
  },

  status: {
    type: String,
    enum: ['Pending', 'Approved', 'Rejected'],
    default: 'Pending'
  }

}, { timestamps: true });

module.exports = mongoose.models.Veterinary || mongoose.model('Veterinary', veterinarySchema);