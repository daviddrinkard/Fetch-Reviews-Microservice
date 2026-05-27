const supabase = require("../config/supabase");

// The Arcadia app stores reviews in public.reviews with snake_case columns
// (review_id, location_id, user_id, rating, review_text).
const TABLE = process.env.REVIEWS_TABLE || "reviews";

// Grab all reviews for a given location and expose them in the camelCase shape
// the API contract advertises (reviewId, locationId, ...).
async function fetchReviewsByLocation(locationId) {
  const { data, error } = await supabase
    .from(TABLE)
    .select("review_id, location_id, user_id, rating, review_text")
    .eq("location_id", locationId);
  if (error) throw error;

  return (data || []).map((row) => ({
    reviewId: row.review_id,
    locationId: row.location_id,
    userId: row.user_id,
    rating: row.rating,
    reviewText: row.review_text,
  }));
}

module.exports = {
  fetchReviewsByLocation,
};
