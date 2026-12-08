-- RailSeat's finance reports on the PostgreSQL copy (task 11). Run them with:
--   docker exec -i jslab-postgres-1 psql -U railseat railseat < reports/reports.sql

-- Report A: busiest trains of the last full month
-- TODO(task 11): WITH monthly AS (...) counting confirmed bookings per train_number
--   and date_trunc('month', travel_date) AS month; keep the last full month, the
--   latest one before date_trunc('month', current_date) (bookings for future dates
--   would make max(month) a month still to come); join trains, top 5.

-- Report B: top three trains by revenue in each month
-- TODO(task 11): monthly revenue_paise, then ranked AS (... RANK() OVER (PARTITION BY
--   month ORDER BY revenue_paise DESC) AS rk); filter rk <= 3 after the CTE.

-- Report C: running total of one train's confirmed bookings
-- TODO(task 11): WITH daily AS (...) for one busy train over the last 90 days, then
--   SUM(n) OVER (ORDER BY day) AS running_total.
