import express, { NextFunction, Request, Response } from "express";
import cors from "cors";

import employeeRoutes from "./routes/employee.routes";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (_req: Request, res: Response) => {
  res.json({ status: "ok" });
});

app.use("/employees", employeeRoutes);

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  res.status(500).json({
    message: err.message || "Internal Server Error",
  });
});

export default app;
