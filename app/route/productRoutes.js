const express = require('express');
const router = express.Router();
const ProductController = require('../controller/productController');
const { AuthCheck } = require('../middleware/authMiddleware'); 

// Create product
router.post('/add', AuthCheck, ProductController.addProduct);

// Get all products
router.get('/', ProductController.listProducts);

// Update product
router.post('/:id', AuthCheck, ProductController.updateProduct);

// Delete product
router.delete('/:id', AuthCheck, ProductController.deleteProduct);

// Get out-of-stock products
router.get('/out-of-stock',  ProductController.outOfStock);

// Send product list via email
router.get('/send-email', AuthCheck, ProductController.sendProductListEmail);

module.exports = router;
