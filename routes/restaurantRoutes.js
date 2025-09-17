
const express = require('express');
const router = express.Router();
const {
  createRestaurant,
  getRestaurants,
  getRestaurantById,
  updateRestaurant,
} = require('../controllers/restaurantController');

// /api/restaurants
router.route('/')
  .post(createRestaurant)
  .get(getRestaurants);

router.route('/:restaurantId')
  .get(getRestaurantById)
  .put(updateRestaurant);

module.exports = router;