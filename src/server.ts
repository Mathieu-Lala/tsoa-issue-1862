import express from "express";
import { RegisterRoutes } from "../build/routes/routes.js";

const app = express();
const port = Number(process.env.PORT) || 3000;

RegisterRoutes(app);

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
