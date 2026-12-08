// The ReelPipe API starts here: npm run dev.

import { app } from "./app.ts";

const PORT = Number(process.env.PORT ?? 3000);

app.listen(PORT, () => {
  console.log(`ReelPipe API on http://localhost:${PORT}`);
});
