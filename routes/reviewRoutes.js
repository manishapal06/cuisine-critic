
const express = require('express');
const router = express.Router();
const {
  createReview,
  getReviewsByRestaurant,
  deleteReview,
} = require('../controllers/reviewController');

// nested review routes for creating and listing by restaurant
router.post('/api/restaurants/:restaurantId/reviews', createReview);
router.get('/api/restaurants/:restaurantId/reviews', getReviewsByRestaurant);

// top-level route for deleting a review
router.delete('/api/reviews/:reviewId', deleteReview);

module.exports = router;