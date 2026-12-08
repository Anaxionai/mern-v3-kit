-- RailSeat's nightly copy for reports (task 10). Apply it with:
--   docker exec -i jslab-postgres-1 psql -U railseat railseat < reports/schema.sql
-- It must be safe to apply again: CREATE ... IF NOT EXISTS.

-- TODO(task 10): CREATE TABLE IF NOT EXISTS stations, trains, journeys and bookings,
--   with primary keys, NOT NULL, foreign keys, UNIQUE (pnr) and a CHECK on status.
--   bookings columns: id (the MongoDB _id as text), pnr, status, journey_id,
--   train_number, travel_date, coach, seat_number, travel_class, fare_paise,
--   user_id, created_at. Create parents before the tables that refer to them.

-- TODO(task 12): the index your slowest report needs, as CREATE INDEX IF NOT EXISTS ...,
--   with the columns tested with = first.
