import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// простий API
app.get("/api/hello", (req, res) => {
  res.json({ message: "Hello from Express backend!" });
});

app.listen(3001, () => {
  console.log("✅ Server running on http://localhost:3001");
});