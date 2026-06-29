const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const Product = require('./Product');

const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');
app.use(bodyParser.urlencoded({ extended: true }));

// KẾT NỐI MONGODB ATLAS CLOUD VỚI TK: aaa / aaa
const atlasURI = 'mongodb+srv://aaa:aaa@cluster0.upd9zoo.mongodb.net/crud_beer_db?retryWrites=true&w=majority';

mongoose.connect(atlasURI)
    .then(() => console.log('Ket noi MongoDB Atlas cloud thanh cong'))
    .catch(err => console.error('Loi ket noi database:', err));

// 1. Xem danh sach san pham
app.get('/products', async (req, res) => {
    try {
        const products = await Product.find();
        res.render('products', { products: products, editingProduct: null });
    } catch (err) {
        res.status(500).send(err.message);
    }
});

// 2. Them moi san pham
app.post('/products/add', async (req, res) => {
    try {
        const newProduct = new Product({
            name: req.body.name,
            price: req.body.price
        });
        await newProduct.save();
        console.log('Xac nhan them san pham thanh cong');
        res.redirect('/products');
    } catch (err) {
        res.status(400).send(err.message);
    }
});

// 3. Chon Edit (Lay thong tin cu de sua)
app.get('/products/edit/:id', async (req, res) => {
    try {
        const products = await Product.find();
        const editingProduct = await Product.findById(req.params.id);
        res.render('products', { products: products, editingProduct: editingProduct });
    } catch (err) {
        res.status(500).send(err.message);
    }
});

// 4. Cap nhat san pham sau khi sua
app.post('/products/update/:id', async (req, res) => {
    try {
        await Product.findByIdAndUpdate(req.params.id, {
            name: req.body.name,
            price: req.body.price
        });
        console.log('Xac nhan cap nhat san pham thanh cong');
        res.redirect('/products');
    } catch (err) {
        res.status(400).send(err.message);
    }
});

// 5. Xoa san pham
app.get('/products/delete/:id', async (req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        console.log('Xac nhan xoa san pham thanh cong');
        res.redirect('/products');
    } catch (err) {
        res.status(500).send(err.message);
    }
});

app.listen(PORT, () => {
    console.log(`Server dang chay tai: http://localhost:${PORT}/products`);
});