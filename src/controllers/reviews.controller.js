const reviewsService = require("../services/reviews.service");

const DEFAULT_PAGE = 1;
const DEFAULT_PAGE_SIZE = 20;
const MAX_PAGE_SIZE = 100;

function parsePositiveInt(value, fallback) {
  if (value === undefined) return fallback;
  const n = Number(value);
  if (!Number.isInteger(n) || n < 1) return null;
  return n;
}

// GET /api/reviews?locationId={id}&page={n}&pageSize={n}
async function getReviews(req, res) {
  const { locationId } = req.query;

  if (!locationId) {
    return res
      .status(400)
      .json({ error: "locationId query parameter is required" });
  }

  const page = parsePositiveInt(req.query.page, DEFAULT_PAGE);
  const pageSize = parsePositiveInt(req.query.pageSize, DEFAULT_PAGE_SIZE);

  if (page === null) {
    return res.status(400).json({ error: "page must be a positive integer" });
  }
  if (pageSize === null) {
    return res
      .status(400)
      .json({ error: "pageSize must be a positive integer" });
  }
  if (pageSize > MAX_PAGE_SIZE) {
    return res.status(400).json({
      error: `pageSize exceeds the maximum allowed value of ${MAX_PAGE_SIZE}`,
    });
  }

  console.log(
    `fetching reviews for location ${locationId} (page ${page}, pageSize ${pageSize}) ...`,
  );

  try {
    const exists = await reviewsService.locationExists(locationId);
    if (!exists) {
      return res.status(404).json({ error: "location not found" });
    }

    const { reviews, totalCount } = await reviewsService.fetchReviewsByLocation(
      locationId,
      { page, pageSize },
    );

    return res.json({ reviews, totalCount, page, pageSize });
  } catch (err) {
    console.error("getReviews failed:", err.message);
    return res.status(500).json({ error: "Failed to fetch reviews" });
  }
}

module.exports = {
  getReviews,
};
