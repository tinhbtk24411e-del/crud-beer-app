const mongoose = require('mongoose');

// Định nghĩa cấu trúc Schema cho Product (giống như cấu trúc bảng trong SQL)
const ProductSchema = new mongoose.Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true }
});

// Xuất model ra để file server.js có thể gọi tới và sử dụng
module.exports = mongoose.model('Product', ProductSchema);