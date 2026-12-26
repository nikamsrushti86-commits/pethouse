
const express = require('express');
const router = express.Router();

const cartController = require('../controllers/cartController');

// ADD PRODUCT TO CART
router.post('/add', cartController.addToCart);

// GET ALL CARTS - ADMIN REPORT
router.get('/all', cartController.getAllCarts);

// GET USER CART
router.get('/user/:userId', cartController.getUserCart);

module.exports = router;
