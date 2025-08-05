const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./app/config/db');
const session = require("express-session");
const flash = require("connect-flash");

dotenv.config();
connectDB();

const app = express();

// Parse JSON and urlencoded data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Enable CORS
app.use(cors());

// Setup session and flash messages
app.use(session({
  secret: 'yourSecretKey',  // consider moving to env variables for security
  resave: false,
  saveUninitialized: true,
}));
app.use(flash());

// Static folders
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Set EJS as view engine
app.set('view engine', 'ejs');

// Routes
const authRoutes = require('./app/route/authRoutes');
const userRoutes = require('./app/route/userRoutes');
const categoryRoutes = require('./app/route/categoryRoutes');
const productRoutes = require('./app/route/productRoutes');

app.use('/auth', authRoutes); 
app.use('/user', userRoutes);
app.use('/category', categoryRoutes);
app.use('/product', productRoutes);





const port = process.env.PORT || 8001;
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
