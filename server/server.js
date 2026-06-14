require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

// Route imports
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const orderRoutes = require('./routes/orders');
const ticketRoutes = require('./routes/tickets');
const messageRoutes = require('./routes/messages');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Database Connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/maheswari';
mongoose
  .connect(MONGO_URI)
  .then(() => console.log('✓ Connected to MongoDB database successfully.'))
  .catch((err) => {
    console.error('✗ MongoDB database connection error:', err.message);
    process.exit(1);
  });

// Root route
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to Maheswari Home Atelier API'
  });
});

// Support specification endpoint /api/admin/create
app.use((req, res, next) => {
  if (req.url === '/api/admin/create' || req.url === '/api/admin/create/') {
    req.url = '/api/auth/admin/create';
  }
  next();
});

// Routing bindings
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/tickets', ticketRoutes);
app.use('/api/messages', messageRoutes);

// Global Error Handler Middleware (Global Exception Handling)
app.use((err, req, res, next) => {
  console.error('Unhandled Exception:', err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
    error: process.env.NODE_ENV === 'development' ? err.stack : {}
  });
});

// 404 Route handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'API route not found'
  });
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✓ Server running in development mode on port ${PORT}`);
});
