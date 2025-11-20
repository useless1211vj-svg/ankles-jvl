const orderModel = require("../models/orderModel");
const Product = require("../models/productModel");

exports.createOrder = async (req, res) => {
    try {
        const { cartItems } = req.body;

        // Validate array
        if (!Array.isArray(cartItems)) {
            return res.status(400).json({
                success: false,
                message: "cartItems must be an array",
            });
        }

        // Calculate amount
        const amount = Number(
            cartItems.reduce(
                (acc, item) => acc + item.product.price * item.quantity,
                0
            )
        ).toFixed(2);

        // Create order
        const order = await orderModel.create({
            cartItems,
            amount,
            status: "pending",
        });

        // Update stock
        for (const item of cartItems) {
    const product = await Product.findById(item.product._id);
    if (!product) continue;

    product.stock = product.stock - item.quantity;
    await product.save();
}


        res.json({
            success: true,
            order,
        });

    } catch (err) {
        console.log(err);
        res.status(500).json({ success: false, message: err.message });
    }
};
