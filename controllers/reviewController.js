
const Review = require('../models/reviewModel');
const Restaurant = require('../models/restaurantModel');

exports.createReview = async (req, res, next) => {
  try {
    const { restaurantId } = req.params;

    // ensure parent restaurant exists
    const restaurant = await Restaurant.findById(restaurantId);
    if (!restaurant) return res.status(404).json({ success: false, message: 'Restaurant not found' });

    const reviewData = {
      text: req.body.text,
      rating: req.body.rating,
      restaurant: restaurantId,
    };

    const review = await Review.create(reviewData);

    // recalculate avg rating
    await Review.calcAverageRating(restaurantId);

    res.status(201).json({ success: true, data: review });
  } catch (err) {
    next(err);
  }
};

exports.getReviewsByRestaurant = async (req, res, next) => {
  try {
    const { restaurantId } = req.params;
    const reviews = await Review.find({ restaurant: restaurantId });
    res.json({ success: true, count: reviews.length, data: reviews });
  } catch (err) {
    next(err);
  }
};

exports.deleteReview = async (req, res, next) => {
  try {
    const { reviewId } = req.params;
    const deleted = await Review.findByIdAndDelete(reviewId);
    if (!deleted) return res.status(404).json({ success: false, message: 'Review not found' });

    // recalculate avg rating for parent restaurant
    await Review.calcAverageRating(deleted.restaurant);

    res.json({ success: true, message: 'Review deleted' });
  } catch (err) {
    next(err);
  }
};