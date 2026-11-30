const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use(cors({
  origin: 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  credentials: true
}));


// Basic Route for Testing
app.get('/', (req, res) => {
  res.json({ message: "Welcome to GobalShop.com API Engine" });
});
app.use('/api/products', require('./routes/productRoutes'));
app.use('/api/payments', require('./routes/paymentRoutes'));

// Import Routes (We will create these next)
const userRoutes = require('./routes/userRoutes');
app.use('/api/users', userRoutes);

const path = require('path');

// Security Middlewares for Production
const helmet = require('helmet');
app.use(helmet({ contentSecurityPolicy: false })); // Basic XSS Protection
app.use('/api/analytics', require('./routes/analyticsRoutes'));

// Serve static assets if in production
if (process.env.NODE_ENV === 'production') {
  // Set static folder
  app.use(express.static(path.join(__dirname, '../client/dist')));

  app.get('*', (req, res) => {
    res.sendFile(path.resolve(__dirname, '../client', 'dist', 'index.html'));
  });
}


// Database Connection
const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB Connected Successfully to GobalShop cluster.');
    app.listen(PORT, () => console.log(`Server running smoothly on port ${PORT}`));
  })
  .catch(err => {
    console.error('Database connection error:', err.message);
  });
