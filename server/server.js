import dotenv from 'dotenv';
dotenv.config(); // має бути на самому початку

import express from "express";
import mongoose from "mongoose";
import app from "./App.js"; // якщо ти винесла конфігурацію в App.js

const PORT = process.env.PORT || 5000;

// 👇 тут перевіряємо, що MONGO_URI зчитується
console.log("MONGO_URI:", process.env.MONGO_URI);

// Підключення до MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch(err => console.error("❌ MongoDB connection error:", err));

app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Server running on port ${PORT}`);
});