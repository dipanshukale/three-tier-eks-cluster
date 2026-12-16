import { Router } from "express";
import mongoose from "mongoose";

export const healthRouter = Router();

healthRouter.get("/live", (_request, response) => {
  response.status(200).json({ status: "ok", service: "dairyflow-api" });
});

healthRouter.get("/ready", (_request, response) => {
  const ready = mongoose.connection.readyState === 1;
  response.status(ready ? 200 : 503).json({
    status: ready ? "ready" : "degraded",
    database: ready ? "connected" : "disconnected",
  });
});
