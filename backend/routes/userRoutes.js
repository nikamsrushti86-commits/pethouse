const express = require('express');
const router = express.Router();

const {
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
} = require('../controllers/userController');

// GET ALL USERS
router.get('/', getAllUsers);

// GET USER BY ID
router.get('/:id', getUserById);

// UPDATE USER
router.put('/:id', updateUser);

// DELETE USER
router.delete('/:id', deleteUser);

module.exports = router;