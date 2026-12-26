
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

// ================= GET ALL USERS =================

exports.getAllUsers = async (req, res) => {
    try {

        const users = await User.find()
            .select('-password')
            .sort({ createdAt: -1 })
            .lean();

        return res.status(200).json({
            success: true,
            users
        });

    } catch (error) {

        console.error('Get All Users Error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to fetch users',
            error: error.message
        });
    }
};


// ================= GET USER BY ID =================

exports.getUserById = async (req, res) => {
    try {

        const id = req.params.id;

        // VALIDATE USER ID
        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid User ID'
            });
        }

        // FIND USER
        const user = await User.findById(id)
            .select('-password')
            .lean();

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        return res.status(200).json({
            success: true,
            user
        });

    } catch (error) {

        console.error('Get User By ID Error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to fetch user',
            error: error.message
        });
    }
};


// ================= UPDATE USER PROFILE =================

exports.updateUser = async (req, res) => {
    try {

        const id = req.params.id;

        // VALIDATE USER ID
        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid User ID'
            });
        }

        const {
            name,
            email,
            phone,
            role,
            dob,
            gender,
            city,
            address,
            password
        } = req.body;

        // PREPARE UPDATE DATA
        const updateData = {};

        // UPDATE NAME
        if (name !== undefined) {
            updateData.name = String(name).trim();
        }

        // UPDATE EMAIL
        if (email !== undefined) {
            updateData.email = String(email).trim().toLowerCase();
        }

        // UPDATE PHONE
        if (phone !== undefined) {
            updateData.phone = String(phone).trim();
        }

        // UPDATE ROLE
        if (role !== undefined) {
            updateData.role = role;
        }

        // UPDATE DOB
        if (dob !== undefined) {
            updateData.dob = String(dob);
        }

        // UPDATE GENDER
        if (gender !== undefined) {
            updateData.gender = gender;
        }

        // UPDATE CITY
        if (city !== undefined) {
            updateData.city = String(city).trim();
        }

        // UPDATE ADDRESS
        if (address !== undefined) {
            updateData.address = String(address).trim();
        }

        // ================= PASSWORD UPDATE =================

        if (password && String(password).trim() !== '') {

            if (String(password).length < 6) {
                return res.status(400).json({
                    success: false,
                    message: 'Password must be at least 6 characters long'
                });
            }

            updateData.password = await bcrypt.hash(
                String(password),
                10
            );
        }

        // ================= MONGODB UPDATE =================

        const updatedUser = await User.findByIdAndUpdate(
            id,
            {
                $set: updateData
            },
            {
                new: true,
                runValidators: true
            }
        )
        .select('-password')
        .lean();

        // CHECK USER
        if (!updatedUser) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        // SUCCESS RESPONSE
        return res.status(200).json({
            success: true,
            message: 'Profile Updated Successfully! ❤️',
            user: updatedUser
        });

    } catch (error) {

        console.error('Update User Error:', error);

        // DUPLICATE EMAIL ERROR
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: 'Email already exists!'
            });
        }

        return res.status(400).json({
            success: false,
            message: error.message || 'Profile Update Failed!'
        });
    }
};


// ================= DELETE USER =================

exports.deleteUser = async (req, res) => {
    try {

        const id = req.params.id;

        // VALIDATE USER ID
        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid User ID'
            });
        }

        // DELETE USER
        const user = await User.findByIdAndDelete(id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'User deleted successfully'
        });

    } catch (error) {

        console.error('Delete User Error:', error);

        return res.status(500).json({
            success: false,
            message: 'User deletion failed',
            error: error.message
        });
    }
};
