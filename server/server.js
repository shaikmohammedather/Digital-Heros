import express from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import urlRoutes from "./routes/urlRoutes.js";
import errorHandler from "./middleware/errorHandler.js";

dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

// ─── Middleware ───────────────────────────────────────────────────────────────
// app.use(cors({
//   origin: process.env.CLIENT_URL || '*',
//   methods: ['GET', 'POST'],
//   allowedHeaders: ['Content-Type'],
// }));

app.use(
  cors({
    origin: ["http://localhost:5173", "https://digital-heros-taupe.vercel.app"],
  }),
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

if (process.env.NODE_ENV !== "production") {
  app.use(morgan("dev"));
}

// ─── Routes ──────────────────────────────────────────────────────────────────
// API routes
app.use("/api", urlRoutes);

// Redirect route — short code at root level
app.get("/:shortCode", async (req, res, next) => {
  try {
    // Re-use the controller by importing dynamically to avoid circular deps
    const { redirectUrl } = await import("./controllers/urlController.js");
    redirectUrl(req, res, next);
  } catch (err) {
    next(err);
  }
});

// Health check
app.get("/", (req, res) => {
  res.json({ success: true, message: "🔗 URL Shortener API is running." });
});

// ─── Error Handler ────────────────────────────────────────────────────────────
app.use(errorHandler);

// ─── Start Server ─────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
