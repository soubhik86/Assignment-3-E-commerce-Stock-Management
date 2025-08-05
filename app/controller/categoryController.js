const Category = require('../model/Category');

class CategoryController {
  addCategory = async (req, res) => {
    try {
      const { name } = req.body;
      const category = await Category.create({ name });
      res.status(201).json(category);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  };

  listCategories = async (req, res) => {
    try {
      const categories = await Category.aggregate([
        {
          $lookup: {
            from: 'products',
            localField: '_id',
            foreignField: 'categoryId',
            as: 'products'
          }
        },
        {
          $addFields: {
            productCount: { $size: '$products' }
          }
        }
      ]);
      res.json(categories);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  };
}

module.exports = new CategoryController();
