// Seed data for the load test (task 23): 1,000 links t000001 to t001000.
// mongosh runs it inside the stack's MongoDB, from shortly/:
//   docker compose exec -T mongo mongosh shortly --quiet --eval "$(cat k6/seed.mongodb.js)"
// `db` is the shortly database.

// TODO(task 23): delete the links whose code matches /^t\d{6}$/, so the seed can run again.
// TODO(task 23): insertMany 1,000 links: code "t" + String(i).padStart(6, "0"), a url,
//   clicks: 0 and createdAt. Print how many were inserted.
