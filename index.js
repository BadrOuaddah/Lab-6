require('dotenv').config();

const express = require('express');
const productRoutes = require('./src/routes/productRoutes');
const categoryRoutes = require('./src/routes/categoryRoutes');
const errorHandler = require('./src/middlewares/errorHandler');
const pool = require('./src/config/db');

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Product API is running' });
});

app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);

// Centralized error handler must be registered after routes.
app.use(errorHandler);

const PORT = Number(process.env.PORT) || 3000;

async function startServer() {
  try {
    // Check the MySQL connection before accepting requests.
    const connection = await pool.getConnection();
    console.log('Connected to MySQL');
    connection.release();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Unable to connect to MySQL:', error.message);
    process.exit(1);
  }
}

startServer();
