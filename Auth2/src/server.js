import { connectdb } from "./config/db.js";

import app from "./app/app.js";
connectdb();

app.listen(3000, () => {
  console.log("server is connected ");
});
