const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
  name: { type: String, required: true },
 
});

// Removed slugify pre-save middleware

module.exports = mongoose.model('Category', categorySchema);
