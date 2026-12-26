const mongoose = require('mongoose');

const petSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },

    category: {
        type: String,
        required: true
    },

    breed: {
        type: String,
        required: true
    },

    age: {
        type: String,
        required: true
    },

    gender: {
        type: String,
        enum: ['Male', 'Female'],
        required: true
    },

    description: {
        type: String,
        required: true
    },

    image: {
        type: String,
        default: ''
    },

    location: {
        type: String,
        required: true
    },

    adoptionStatus: {
        type: String,
        enum: ['Available', 'Adopted'],
        default: 'Available'
    }

}, { timestamps: true });

module.exports = mongoose.model('Pet', petSchema);