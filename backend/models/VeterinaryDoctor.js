
const mongoose = require('mongoose');

const veterinaryDoctorSchema = new mongoose.Schema({

  doctorName: {
    type: String,
    required: true
  },

  specialization: {
    type: String,
    required: true
  },

  qualification: {
    type: String,
    required: true
  },

  experience: {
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

  clinicName: {
    type: String,
    required: true
  },

  address: {
    type: String,
    required: true
  },

  image: {
    type: String,
    default: ''
  }

}, { timestamps: true });

module.exports = mongoose.models.VeterinaryDoctor ||
  mongoose.model('VeterinaryDoctor', veterinaryDoctorSchema);
