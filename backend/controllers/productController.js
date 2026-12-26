
const Product = require('../models/Product');

// ADD PRODUCT
exports.addProduct = async (req, res) => {
  try {
    const {
      name,
      category,
      price,
      image,
      description,
      rating
    } = req.body;

    const product = await Product.create({
      name,
      category,
      price,
      image,
      description,
      rating
    });

    res.status(201).json({
      success: true,
      message: 'Product Added Successfully! ❤️',
      product
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Product Add Failed',
      error: error.message
    });
  }
};

// GET ALL PRODUCTS
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({
      createdAt: -1
    });

    res.status(200).json({
      success: true,
      products
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Unable to Fetch Products',
      error: error.message
    });
  }
};

// UPDATE PRODUCT
exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product Not Found!'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Product Updated Successfully! ❤️',
      product
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Product Update Failed',
      error: error.message
    });
  }
};

// DELETE PRODUCT
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(
      req.params.id
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product Not Found!'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Product Deleted Successfully! ❤️'
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Product Delete Failed',
      error: error.message
    });
  }
};
