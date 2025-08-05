const express = require('express');
const router = express.Router();
const CategoryController = require('../controller/categoryController');
const { AuthCheck } = require('../middleware/authMiddleware'); 


router.post('/add', AuthCheck, CategoryController.addCategory);

// List categories with product count
router.get('/', CategoryController.listCategories);

module.exports = router;
