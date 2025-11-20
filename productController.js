const productModel = require('../models/productModel');

// Get all products
exports.getProducts = async (req, res, next) => {
  
  const query =req.query.keyword?{name :{ $regex: req.query.keyword, $options: 'i' }}:{} 
  const products = await productModel.find(query);
      res.json({
        success: true,
        products,
      });
};  


// Get single product by ID
exports.getSingleProducts = async (req, res, next) => {
  try {
    const id = req.params.id;  // FIXED HERE
    const product = await productModel.findById(id); // fetch from DB
    res.json({
      success: true,
      product,
    });
  } catch (err) {
    res.status(404).json({ success: false, message: "Product not found" });
  }
};

// post products

exports.createProduct = async (req, res, next) => {
    try {
        const newProduct = await productModel.create(req.body);

        res.status(201).json({
            success: true,
            product: newProduct
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
 