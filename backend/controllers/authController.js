
const User = require('../models/user');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// ================= REGISTER =================

exports.registerUser = async (req, res) => {
    try {
        const { name, email, phone, password } = req.body;

        if (!name || !email || !phone || !password) {
            return res.status(400).json({
                message: 'All fields are required'
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                message: 'Password must be at least 6 characters'
            });
        }

        const normalizedEmail = email.toLowerCase().trim();

        const existingUser = await User.findOne({
            email: normalizedEmail
        });

        if (existingUser) {
            return res.status(409).json({
                message: 'Email already registered'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            name: name.trim(),
            email: normalizedEmail,
            phone: phone.trim(),
            password: hashedPassword,
            role: 'user'
        });

        await newUser.save();

        return res.status(201).json({
            message: 'Registration Successful!',
            user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email,
                phone: newUser.phone,
                role: newUser.role
            }
        });

    } catch (error) {
        console.error('Registration Error:', error);

        return res.status(500).json({
            message: 'Registration Failed',
            error: error.message
        });
    }
};


// ================= LOGIN =================

exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: 'Email and password are required'
            });
        }

        const normalizedEmail = email.toLowerCase().trim();

        // DATABASE DEBUGGING
        console.log('================================');
        console.log('Database:', User.db.name);
        console.log('Collection:', User.collection.name);
        console.log('Login Email:', normalizedEmail);

        // CHECK USERS IN CONNECTED COLLECTION
        const allUsers = await User.find({}, 'email');

        console.log('Users in Backend:', allUsers);

        // FIND USER
        const user = await User.findOne({
            email: normalizedEmail
        });

        console.log('User Found:', !!user);

        if (!user) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        // PASSWORD CHECK
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        console.log('Password Match:', isMatch);
        console.log('================================');

        if (!isMatch) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        if (!process.env.JWT_SECRET) {
            throw new Error('JWT_SECRET is missing in .env file');
        }

        // GENERATE TOKEN
        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '1d'
            }
        );

        return res.status(200).json({
            message: 'Login Successful!',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                role: user.role
            }
        });

    } catch (error) {
        console.error('Login Error:', error);

        return res.status(500).json({
            message: 'Login Failed',
            error: error.message
        });
    }
};
