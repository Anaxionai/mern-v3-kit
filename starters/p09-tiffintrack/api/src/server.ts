// The API starts here: npm run api.

import { app } from "./app.ts";

const PORT = Number(process.env.PORT ?? 3000);

// TODO(task 11): connect first (connectDb from ./db.ts), then start the change
//   stream: watchOrders((channel, text) => redis.publish(channel, text)).
// TODO(task 16): after connecting, await Point.init() and Rider.init(), so the time
//   series collection (and from task 17 the 2dsphere index) exist before the first
//   point arrives: an insert into a missing collection makes an ordinary one.

app.listen(PORT, () => {
  console.log(`TiffinTrack API on http://localhost:${PORT}`);
});
