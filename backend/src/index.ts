import "dotenv/config";

import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import { PORT } from "./env";
import api from "./controllers/api.controller";

const app = express();

app.use(
  cors({
    credentials: true,
    origin: "http://localhost:3000",
  })
);
app.use(cookieParser());
app.use(express.json());

app.use("/api", api);

app.get("/health", (req, res) => {
  res.send("OK");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app;
