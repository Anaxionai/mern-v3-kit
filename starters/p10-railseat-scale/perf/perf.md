# RailSeat at scale: performance

<!-- Every number below comes from a run you did. Paste the command output it came from. -->

## Summary

<!-- TODO(task 14): a table of endpoint, change, p95 before, p95 after and speed-up for the
     five slowest endpoints; a second table of report, index, Execution Time before and after;
     /ask p50 and p95 from 10 calls, and its slowest step. Every number must match a section below. -->

## Data

<!-- TODO(task 7): db.bookings.countDocuments(), the count per status ($group) and the run time. -->

## Baseline

<!-- TODO(task 8): endpoint, p50, p95, requests per second for 6 or more GET endpoints; mark the five slowest by p95. -->

## How measured

<!-- TODO(task 8): k6 settings, the data and your laptop. -->

## Fix 1

<!-- TODO(task 8): Before (stage, keys and documents examined, nReturned, time), the index, After,
     one line on what changed and the new p95. Add ## Fix 2 and more the same way. -->

## Index sizes

<!-- TODO(task 8): db.bookings.stats().indexSizes -->

## Pagination

<!-- TODO(task 9): page 5,000 with skip() and with the cursor: totalKeysExamined and time. -->

## N+1

<!-- TODO(task 9): the query count and the time, before and after the fix. -->

## Report timings

<!-- TODO(task 12): the Execution Time of each report. -->

## Report fix

<!-- TODO(task 12): Before and After plans, one line on the change, the index size (\di+),
     why the full-table reports gain little, and npm run load's time with the index. -->

## What it cost

<!-- TODO(task 14): the size of every index you added (MongoDB and PostgreSQL), and what indexes do to writes. -->

## Not fixed

<!-- TODO(task 14): one slow thing you left, and why. -->
