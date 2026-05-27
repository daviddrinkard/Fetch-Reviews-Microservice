const { createClient } = require("@supabase/supabase-js");

const { SUPABASE_URL, SUPABASE_KEY } = process.env;

if (!SUPABASE_URL || !SUPABASE_KEY) {
  throw new Error("Missing SUPABASE_URL or SUPABASE_KEY in environment.");
}

// The Arcadia tables live in the "Arcadia" schema, not "public".
const SCHEMA = process.env.SUPABASE_SCHEMA || "Arcadia";

// Single shared client for the whole service.
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
  db: { schema: SCHEMA },
});

module.exports = supabase;
