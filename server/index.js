
import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import mongoose from "mongoose";

import authRoutes from "./routes/auth.js";
import recipeRoutes from "./routes/recipes.js";
import bookmarkRoutes from "./routes/bookmarks.js";
import pantryRoutes from "./routes/pantry.js";
import shoppingRoutes from "./routes/shopping.js";
import householdRoutes from "./routes/household.js";

const {
  MONGO_URI,
  JWT_SECRET,
  CLIENT_ORIGIN = "http://localhost:5173",
} = process.env;

const app = express();

app.set("trust proxy", 1);

app.use(helmet());

app.use(
  cors({
    origin: CLIENT_ORIGIN.split(",").map((origin) => origin.trim()),
  })
);

app.use(express.json({ limit: "100kb" }));

let connectionPromise;

async function connectDB() {
  if (mongoose.connection.readyState === 1) {
    return;
  }

  if (!MONGO_URI) {
    throw new Error("MONGO_URI is not configured");
  }

  if (!connectionPromise) {
    connectionPromise = mongoose.connect(MONGO_URI).catch((error) => {
      connectionPromise = null;
      throw error;
    });
  }

  await connectionPromise;
}

app.get("/", (req, res) => {
  res.json({ message: "Recipe Browser API is running!" });
});

app.get("/api/health", async (req, res) => {
  try {
    await connectDB();

    res.json({
      ok: true,
      database: "connected",
    });
  } catch (error) {
    console.error("Health check failed:", error.message);

    res.status(503).json({
      ok: false,
      database: "not connected",
    });
  }
});

app.use("/api", async (req, res, next) => {
  try {
    if (!JWT_SECRET) {
      throw new Error("JWT_SECRET is not configured");
    }

    await connectDB();
    next();
  } catch (error) {
    console.error("Backend connection error:", error.message);

    res.status(500).json({
      error: "Backend configuration or database connection failed.",
    });
  }
});

app.use("/api/auth", authRoutes);
app.use("/api/recipes", recipeRoutes);
app.use("/api/bookmarks", bookmarkRoutes);
app.use("/api/pantry", pantryRoutes);
app.use("/api/shopping", shoppingRoutes);
app.use("/api/household", householdRoutes);

app.use("/api", (req, res) => {
  res.status(404).json({ error: "Not found." });
});

app.use((err, req, res, next) => {
  console.error(err);

  if (err.type === "entity.parse.failed") {
    return res.status(400).json({
      error: "The request body is not valid JSON.",
    });
  }

  res.status(500).json({
    error: "Something went wrong on the server.",
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

console.log("Allowed frontend origins:", CLIENT_ORIGIN);

export default app;
