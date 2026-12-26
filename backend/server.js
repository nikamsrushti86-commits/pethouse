
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const connectDB = require('./config/db');

const app = express();

// ================= MIDDLEWARE =================

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ================= STATIC IMAGE FILES =================

// Serve images from backend/public folder
app.use(express.static(path.join(__dirname, 'public')));

// ================= ROUTES =================

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/pets', require('./routes/petRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/adoptions', require('./routes/adoptionRoutes'));
app.use('/api/feedback', require('./routes/feedbackRoutes'));
app.use('/api/veterinary', require('./routes/veterinaryRoutes'));
app.use('/api/grooming', require('./routes/groomingRoutes'));
app.use('/api/enquiries', require('./routes/enquiryRoutes'));
app.use('/api/volunteers', require('./routes/volunteerRoutes'));

// ================= VOLUNTEER TEST =================

app.get('/api/volunteers/test', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Volunteer API Working!'
  });
});

// ================= LOST & FOUND =================

app.use('/api/lost-found', require('./routes/lostFoundRoutes'));

// ================= DONATIONS =================

app.use('/api/donations', require('./routes/donationRoutes'));

// ================= SERVICES ROUTE =================

const serviceRoutes = require('./routes/serviceRoutes');
app.use('/api/services', serviceRoutes);

// ================= PRODUCTS ROUTE =================

const productRoutes = require('./routes/productRoutes');
app.use('/api/products', productRoutes);

// ================= CART ROUTE =================

const cartRoutes = require('./routes/cartRoutes');
app.use('/api/cart', cartRoutes);

// ================= HOME =================

app.get('/', (req, res) => {
  res.status(200).send('Welcome to Pet House Backend API');
});

// ================= 404 =================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'API Route Not Found',
    requestedURL: req.originalUrl
  });
});

// ================= ERROR HANDLER =================

app.use((err, req, res, next) => {
  console.error('Server Error:', err);

  res.status(500).json({
    success: false,
    message: 'Internal Server Error',
    error: err.message
  });
});

// ================= START SERVER =================

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log('=================================');
      console.log('PET HOUSE BACKEND STARTED ❤️');
      console.log(`Server running on port ${PORT}`);
      console.log('Lost & Found API: /api/lost-found');
      console.log('Products API: /api/products');
      console.log('Cart API: /api/cart');
      console.log('Static Images: /');
      console.log('=================================');
    });

  } catch (error) {
    console.error('Server Startup Failed:', error.message);
    process.exit(1);
  }
};

startServer();
