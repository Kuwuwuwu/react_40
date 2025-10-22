import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// Змінна для збереження теми (у пам'яті сервера)
let theme = "light";

// GET: отримати поточну тему
app.get("/api/theme", (req, res) => {
  res.json({ theme });
});

// POST: змінити тему
app.post("/api/theme", (req, res) => {
  const newTheme = req.body.theme;
  if (newTheme === "light" || newTheme === "dark") {
    theme = newTheme;
    return res.json({ success: true, theme });
  }
  res.status(400).json({ success: false, message: "Невірне значення теми" });
});

// Додатковий тестовий маршрут
app.get("/api/hello", (req, res) => {
  res.json({ message: "Hello from Express backend!" });
});

app.listen(3001, () => {
  console.log("✅ Server running on http://localhost:3001");
});