const supabase = require("../config/supabase");

const REVIEWS_TABLE = process.env.REVIEWS_TABLE || "reviews";
const LOCATIONS_TABLE = process.env.LOCATIONS_TABLE || "locations";
const LOCATIONS_ID_COLUMN = process.env.LOCATIONS_ID_COLUMN || "location_id";

async function locationExists(locationId) {
  const { count, error } = await supabase
    .from(LOCATIONS_TABLE)
    .select(LOCATIONS_ID_COLUMN, { count: "exact", head: true })
    .eq(LOCATIONS_ID_COLUMN, locationId);
  if (error) throw error;
  return (count || 0) > 0;
}

async function fetchReviewsByLocation(locationId, { page, pageSize }) {
  const offset = (page - 1) * pageSize;

  const { data, count, error } = await supabase
    .from(REVIEWS_TABLE)
    .select(
      "review_id, location_id, user_id, rating, review_text, created_at",
      { count: "exact" },
    )
    .eq("location_id", locationId)
    .order("created_at", { ascending: false })
    .range(offset, offset + pageSize - 1);
  if (error) throw error;

  const reviews = (data || []).map((row) => ({
    reviewId: row.review_id,
    locationId: row.location_id,
    userId: row.user_id,
    rating: row.rating,
    reviewText: row.review_text,
    createdAt: row.created_at,
  }));

  return { reviews, totalCount: count || 0 };
}

module.exports = {
  locationExists,
  fetchReviewsByLocation,
};
