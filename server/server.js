const path = require('path');
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const productRoutes = require('./routes/productRoutes');

dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();

const allowedOrigin = process.env.CLIENT_URL || 'https://e-commerce-platform-adsm.vercel.app/';
app.use(
  cors({
    origin: allowedOrigin,
  })
);
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Alyan Store API is running.' });
});

app.use('/api/products', productRoutes);

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found.' });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong on the server.' });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
