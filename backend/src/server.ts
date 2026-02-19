require("dotenv").config();
import express from "express";
import cors from "cors";
import { Request, Response, NextFunction } from "express";

const app = express();
app.use(cors());
app.use(express.json());

app.use(
  cors({
    origin: [
      "http://localhost:4200",
    ],
    credentials: true,
     methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

import chat_router from "./router/chat_router";
app.use('/api', chat_router)

app.get("/", (req: Request, res: Response) => {
  res.send("Backend is running - testing aws");
});

const server = app.listen(process.env.PORT_NO, function () {
  console.log("Connected to port " + process.env.PORT_NO);
});

server.on("error", function (err) {
  console.error("Cannot start server:", err);
});

