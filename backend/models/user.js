
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({

    // USER NAME
    name: {
        type: String,
        required: true,
        trim: true
    },

    // EMAIL
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    // PHONE
    phone: {
        type: String,
        required: true,
        trim: true
    },

    // PASSWORD
    password: {
        type: String,
        required: true
    },

    // DATE OF BIRTH
    dob: {
        type: String,
        default: ''
    },

    // GENDER
    gender: {
        type: String,
        enum: ['Female', 'Male', 'Other', ''],
        default: ''
    },

    // CITY
    city: {
        type: String,
        default: '',
        trim: true
    },

    // ADDRESS
    address: {
        type: String,
        default: '',
        trim: true
    },

    // USER ROLE
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
    }

}, { timestamps: true });

module.exports = mongoose.models.User || mongoose.model('User', userSchema);
