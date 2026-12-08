// The search query, written and run in mongosh first (task 10, steps 1 to 6).
// Open mongosh inside the lab's container:
//   docker exec -it jslab-mongo-1 mongosh railseat
// Then paste the pipeline. Try it with two real station codes, such as NDLS
// and BCT, and a date in the next 60 days.

// TODO(task 10): db.trains.aggregate([
//   1. $match trains whose stops.station has both codes ($all);
//   2. $addFields fromIdx and toIdx with $indexOfArray on "$stops.station";
//   3. $match with $expr: fromIdx less than toIdx;
//   4. $lookup the journeys of that date (localField "number",
//      foreignField "trainNumber", a pipeline that matches the date), then $unwind;
//   5. $project journey_id, train_number, train_name, departs, arrives
//      ($arrayElemAt on the stop times) and free_seats (totalSeats minus the
//      $size of bookedSeats).
// ])
// TODO(task 13): $sort by departs and train_number, then $skip and $limit.
