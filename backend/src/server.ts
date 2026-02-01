import express, { type Request, type Response } from "express";
import mongoose from "mongoose";
import cors from "cors";
import "dotenv/config";

// Routes
import skillsRouter from "./routes/skills.js";
import projectsRouter from "./routes/projects.js";
import experiencesRouter from "./routes/experiences.js";
import certificationsRouter from "./routes/certifications.js";
import contactRouter from "./routes/contact.js";
import portfolioRouter from "./routes/portfolio.js";

const app = express();

// Middleware
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json());

// Health check endpoint
app.get("/health", (req: Request, res: Response) => {
  res.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// API Routes
app.use("/api/skills", skillsRouter);
app.use("/api/projects", projectsRouter);
app.use("/api/experiences", experiencesRouter);
app.use("/api/certifications", certificationsRouter);
app.use("/api/contact", contactRouter);
app.use("/api/portfolio", portfolioRouter);

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({ error: "Route not found" });
});

// Database connection
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/portfolio";

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log("✓ Connected to MongoDB");
  })
  .catch((err) => {
    console.error("✗ MongoDB connection error:", err);
    process.exit(1);
  });

const PORT = process.env.PORT || 5500;

app.listen(PORT, () => {
  console.log(`✓ Server is running on port ${PORT}`);
  console.log(
    `✓ Frontend URL: ${process.env.FRONTEND_URL || "http://localhost:5173"}`,
  );
  console.log(`✓ Health check: http://localhost:${PORT}/health`);
});
