const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },

  password: {
    type: String,
    required: true,
  },

  profilePic: {
    type: String,
    default: '', // optional, empty by default
  },

  is_verified: {
    type: Boolean,
    default: false,
  }

}, {
  timestamps: true // adds createdAt and updatedAt automatically
});

module.exports = mongoose.model('User', userSchema);
