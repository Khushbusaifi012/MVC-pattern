const Product = require('../models/productModel');

// GET all products;;
const getProducts = async (req, res) => {
  try {
    const allProducts = await Product.find();

    if (allProducts.length === 0) {
      return res.json({
        message: 'There are no products'
      });
    }

    res.status(200).json({
      success: true,
      products: allProducts
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// CREATE product;;
const createProduct = async (req, res) => {
  try {
    const { name, price, description, category } = req.body;

    const newProduct = new Product({
      name,
      price,
      description,
      category
    });

    await newProduct.save();

    res.status(201).json({
      success: true,
      product: newProduct
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

//update a product


module.exports = {
  getProducts,
  createProduct
};
