// The Shortly API starts here: npm run dev (node --watch src/server.ts).
// In the image, CMD ["node", "src/server.ts"] runs this same file.

import { app } from "./app.ts";
import { connectDb } from "./db.ts";

// TODO(task 12): read the port from config.PORT (config.ts) instead of process.env.
const PORT = Number(process.env.PORT ?? 3000);

await connectDb();
app.listen(PORT, () => {
  console.log(`Shortly API on port ${PORT}`);
});
