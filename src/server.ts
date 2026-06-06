import express, { Request, Response } from "express";

const app = express();
const port = Number(process.env.PORT) || 3000;

app.get("/ping", (_req: Request, res: Response) => {
  res.status(200).send("pong");
});

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
