const reviewsService = require("../services/reviews.service");

// GET /reviews/location/:locationId
async function getReviewsByLocation(req, res) {
  console.log(`fetching reviews for location ${req.params.locationId} ...`);
  try {
    const reviews = await reviewsService.fetchReviewsByLocation(
      req.params.locationId
    );
    res.json(reviews);
  } catch (err) {
    console.error("getReviewsByLocation failed:", err.message);
    res.status(500).json({ error: "Failed to fetch reviews" });
  }
}

module.exports = {
  getReviewsByLocation,
};
