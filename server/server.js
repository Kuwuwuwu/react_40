import express from "express";
import mongoose from "mongoose";

const app = express();

// ...твої middleware та маршрути...

const PORT = process.env.PORT || 5000;

// 👇 важливо: слухати на 0.0.0.0, а не на localhost
app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

// Підключення до MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch(err => console.error("❌ MongoDB connection error:", err));