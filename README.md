# Fetch-Reviews-Microservice

A tiny standalone Express API. The Arcadia app sends it a request, it pulls the
related reviews from Supabase and sends them back. That's it.

## Structure

```
server.js                            # starts the HTTP server
src/
  app.js                             # express app + routes wiring
  config/supabase.js                 # shared Supabase client
  routes/reviews.routes.js           # URL -> controller mapping
  controllers/reviews.controller.js  # handles req/res
  services/reviews.service.js        # talks to Supabase
```

## Setup

```bash
npm install
cp .env.example .env   # then fill in your Supabase URL + key
npm run dev            # or: npm start
```

## Endpoints

| Method | Path                            | Description                       |
| ------ | ------------------------------- | --------------------------------- |
| GET    | `/health`                       | Health check                      |
| GET    | `/reviews/location/:locationId` | All reviews for a given location  |

## Schema

Reads the Arcadia Postgres schema: reviews live in `public.reviews`, linked to a
location via the `location_id` column. The client targets the `public` schema
(configurable via `SUPABASE_SCHEMA`), and the table name is set with
`REVIEWS_TABLE`.

DB columns are snake_case (`review_id`, `location_id`, `user_id`, `rating`,
`review_text`); the service maps them to camelCase in its JSON response:
`reviewId`, `locationId`, `userId`, `rating`, `reviewText`.
