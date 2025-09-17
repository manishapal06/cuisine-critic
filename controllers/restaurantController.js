
const Restaurant = require('../models/restaurantModel');

exports.createRestaurant = async (req, res, next) => {
  try {
    const restaurant = await Restaurant.create(req.body);
    res.status(201).json({ success: true, data: restaurant });
  } catch (err) {
    next(err);
  }
};

exports.getRestaurants = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.cuisine) filter.cuisine = req.query.cuisine;
    const restaurants = await Restaurant.find(filter);
    res.json({ success: true, count: restaurants.length, data: restaurants });
  } catch (err) {
    next(err);
  }
};

exports.getRestaurantById = async (req, res, next) => {
  try {
    const restaurant = await Restaurant.findById(req.params.restaurantId);
    if (!restaurant) return res.status(404).json({ success: false, message: 'Restaurant not found' });
    res.json({ success: true, data: restaurant });
  } catch (err) {
    next(err);
  }
};

exports.updateRestaurant = async (req, res, next) => {
  try {
    const updated = await Restaurant.findByIdAndUpdate(
      req.params.restaurantId,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ success: false, message: 'Restaurant not found' });
    res.json({ success: true, data: updated });
  } catch (err) {
    next(err);
  }
};