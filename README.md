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

| Method | Path                       | Description                      |
| ------ | -------------------------- | -------------------------------- |
| GET    | `/health`                  | Health check                     |
| GET    | `/api/reviews?locationId=` | Paginated reviews for a location |

### `GET /api/reviews`

Query parameters:

| Param        | Required | Default | Notes                           |
| ------------ | -------- | ------- | ------------------------------- |
| `locationId` | yes      | —       | Location whose reviews to fetch |
| `page`       | no       | `1`     | 1-based page number             |
| `pageSize`   | no       | `20`    | Page size; max `100`            |

Success (`200`):

```json
{
  "reviews": [
    {
      "reviewId": "...",
      "locationId": "...",
      "userId": "...",
      "rating": 5,
      "reviewText": "...",
      "createdAt": "2026-05-29T12:00:00.000Z"
    }
  ],
  "totalCount": 50,
  "page": 1,
  "pageSize": 20
}
```

Reviews are ordered by `created_at` descending. A valid location with no
reviews returns `200` with `"reviews": []`.

Error responses:

| Status | When                                                                    |
| ------ | ----------------------------------------------------------------------- |
| `400`  | Missing `locationId`, invalid `page`/`pageSize`, or `pageSize` > 100    |
| `404`  | `{ "error": "location not found" }` — `locationId` has no locations row |
| `500`  | Unexpected upstream/database failure                                    |

## Schema

Reads the Arcadia Postgres schema: reviews live in `public.reviews`, linked to a
location via the `location_id` column. The client targets the `public` schema
(configurable via `SUPABASE_SCHEMA`), and the table name is set with
`REVIEWS_TABLE`. The 404 existence check reads the locations table named by
`LOCATIONS_TABLE` (default `locations`), matching on `LOCATIONS_ID_COLUMN`
(default `location_id`).

DB columns are snake_case (`review_id`, `location_id`, `user_id`, `rating`,
`review_text`, `created_at`); the service maps them to camelCase in its JSON
response: `reviewId`, `locationId`, `userId`, `rating`, `reviewText`,
`createdAt`.
