const supabase = require("../config/supabase");

// Matches the Arcadia schema: "Arcadia"."Reviews", linked to locations by "locationId".
const TABLE = process.env.REVIEWS_TABLE || "Reviews";

// Grab all reviews for a given location.
async function fetchReviewsByLocation(locationId) {
  const { data, error } = await supabase
    .from(TABLE)
    .select("*")
    .eq("locationId", locationId);
  if (error) throw error;
  return data;
}

module.exports = {
  fetchReviewsByLocation,
};
