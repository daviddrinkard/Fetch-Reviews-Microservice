const express = require("express");
const reviewsController = require("../controllers/reviews.controller");

const router = express.Router();

// GET /reviews/location/:locationId -> all reviews for that location
router.get("/location/:locationId", reviewsController.getReviewsByLocation);

module.exports = router;
