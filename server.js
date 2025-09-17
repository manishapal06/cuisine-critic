// server.js
require('dotenv').config();
const express = require('express');
const morgan = require('morgan');

const connectDB = require('./config/db');
const restaurantRoutes = require('./routes/restaurantRoutes');
const reviewRoutes = require('./routes/reviewRoutes');
const { notFound, errorHandler } = require('./middleware/errorHandlers');

const app = express();

// middleware
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}
app.use(express.json());

// routes
app.use('/api/restaurants', restaurantRoutes); // note: restaurantRoutes defines / and /:restaurantId
app.use('/', reviewRoutes); // reviewRoutes contains nested and top-level review endpoints

// 404 + global error handler
app.use(notFound);
app.use(errorHandler);

// start server
const PORT = process.env.PORT || 5000;
connectDB(process.env.MONGO_URI).then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});