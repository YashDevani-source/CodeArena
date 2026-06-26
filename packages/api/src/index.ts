import express, { Application, Request, Response } from "express";

const app: Application = express();
const PORT: number = parseInt("5000", 10);

app.use(express.json());

app.get("/", (req: Request, res: Response): void => {
  res.json({
    message: "CodeArena API running 🚀",
    status: "ok",
  });
});

app.listen(PORT, () => {
  console.log(`✅ API running → http://localhost:${PORT}`);
});
