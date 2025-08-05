const Product = require('../model/Product');
const {sendEmail} = require('../utils/email');

class ProductController {
  addProduct = async (req, res) => {
    try {
      const data = req.body;
  
      // Check if body is an array (multiple) or single object
      if (Array.isArray(data)) {
        const products = await Product.insertMany(data);
        res.status(201).json({ message: 'Multiple products added', products });
      } else {
        const product = await Product.create(data);
        res.status(201).json({ message: 'Single product added', product });
      }
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  };
  
  

  listProducts = async (req, res) => {
    try {
      const products = await Product.aggregate([
        {
          $lookup: {
            from: 'categories',
            localField: 'categoryId',
            foreignField: '_id',
            as: 'category'
          }
        },
        { $unwind: '$category' },
        {
          $project: {
            name: 1,
            price: 1,
            stock: 1,
            categoryName: '$category.name'
          }
        }
      ]);
      res.json(products);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  };

  updateProduct = async (req, res) => {
    try {
      const { name, price, stock, categoryId } = req.body;
      const product = await Product.findByIdAndUpdate(
        req.params.id,
        { name, price, stock, categoryId },
        { new: true }
      );
      res.json(product);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  };

  deleteProduct = async (req, res) => {
    try {
      const product = await Product.findByIdAndDelete(req.params.id);
      res.json(product);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  };


  outOfStock = async (req, res) => {
    try {
      const products = await Product.aggregate([
        { $match: { stock: { $lt: 1 } } }
      ]);
      res.json(products);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  };

  sendProductListEmail = async (req, res) => {
    try {
      const products = await Product.aggregate([
        {
          $lookup: {
            from: 'categories',
            localField: 'categoryId',
            foreignField: '_id',
            as: 'category'
          }
        },
        { $unwind: '$category' },
        {
          $project: {
            name: 1,
            price: 1,
            stock: 1,
            categoryName: '$category.name'
          }
        }
      ]);

      const html = `
        <h3>Product List</h3>
        <table border="1" cellpadding="5" cellspacing="0">
          <tr><th>Name</th><th>Price</th><th>Stock</th><th>Category</th></tr>
          ${products.map(p => `
            <tr>
              <td>${p.name}</td>
              <td>${p.price}</td>
              <td>${p.stock}</td>
              <td>${p.categoryName}</td>
            </tr>`).join('')}
        </table>
      `;

      await sendEmail(req.user.email, 'Product List', html);
      res.json({ message: 'Email sent successfully' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  };
}

module.exports = new ProductController();
