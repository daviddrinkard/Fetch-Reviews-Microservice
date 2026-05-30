const express = require("express");
const reviewsController = require("../controllers/reviews.controller");

const router = express.Router();

// GET /api/reviews?locationId={id}&page={n}&pageSize={n}
router.get("/", reviewsController.getReviews);

module.exports = router;
