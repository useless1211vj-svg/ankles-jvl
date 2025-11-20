const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    ratings: {
        type: Number,
        default: 0
    },

    image: [
        { image: { type: String } },
        { image: { type: String } }
    ],

    category: {
        type: String,
        required: true
    },

    seller: {
        type: String,
        required: true
    },

    NumOfReviews: {
        type: Number,
        default: 0
    },

    stock: {            // <-- ADD THIS
        type: Number,
        required: true,
        default: 0
    },

    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('product', productSchema);
