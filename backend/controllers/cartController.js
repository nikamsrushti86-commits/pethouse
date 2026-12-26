
const Cart = require('../models/Cart');

// ================= ADD TO CART =================

exports.addToCart = async (req, res) => {
  try {
    const {
      userId,
      userName,
      userEmail,
      productId,
      productName,
      category,
      price,
      quantity
    } = req.body;

    if (!userId || !productId || !productName || price == null) {
      return res.status(400).json({
        success: false,
        message: 'Required cart details are missing.'
      });
    }

    let cart = await Cart.findOne({ userId });

    if (!cart) {
      cart = new Cart({
        userId,
        userName,
        userEmail,
        items: [],
        totalAmount: 0
      });
    }

    const existingItem = cart.items.find(
      item => item.productId.toString() === productId
    );

    if (existingItem) {
      existingItem.quantity += Number(quantity || 1);
    } else {
      cart.items.push({
        productId,
        productName,
        category,
        price: Number(price),
        quantity: Number(quantity || 1)
      });
    }

    cart.totalAmount = cart.items.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );

    await cart.save();

    res.status(201).json({
      success: true,
      message: 'Product Added To Cart Successfully! ❤️',
      cart
    });

  } catch (error) {
    console.error('Add To Cart Error:', error);

    res.status(500).json({
      success: false,
      message: 'Failed to add product to cart.',
      error: error.message
    });
  }
};

// ================= GET ALL CARTS (ADMIN REPORT) =================

exports.getAllCarts = async (req, res) => {
  try {
    const carts = await Cart.find()
      .populate('userId', 'name email')
      .populate('items.productId', 'name productName');

    res.status(200).json({
      success: true,
      count: carts.length,
      carts
    });

  } catch (error) {
    console.error('Get All Carts Error:', error);

    res.status(500).json({
      success: false,
      message: 'Failed to fetch cart report.',
      error: error.message
    });
  }
};

// ================= GET USER CART =================

exports.getUserCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({
      userId: req.params.userId
    });

    res.status(200).json({
      success: true,
      cart
    });

  } catch (error) {
    console.error('Get User Cart Error:', error);

    res.status(500).json({
      success: false,
      message: 'Failed to fetch user cart.',
      error: error.message
    });
  }
};
