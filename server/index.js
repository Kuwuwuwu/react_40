import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express(); // ✅ створюємо app одразу

app.use(cors());
app.use(express.json());

// 🔹 API маршрути
let theme = "light";

app.get("/api/theme", (req, res) => {
  res.json({ theme });
});

app.post("/api/theme", (req, res) => {
  const newTheme = req.body.theme;
  if (newTheme === "light" || newTheme === "dark") {
    theme = newTheme;
    return res.json({ success: true, theme });
  }
  res.status(400).json({ success: false, message: "Невірне значення теми" });
});

let users = [
  { id: 1, name: "Margarita", email: "margo@example.com" },
  { id: 2, name: "Alex", email: "alex@example.com" },
];

app.get("/api/users", (req, res) => res.json(users));

app.get("/api/users/:id", (req, res) => {
  const user = users.find(u => u.id === Number(req.params.id));
  if (user) return res.json(user);
  res.status(404).json({ message: "Користувача не знайдено" });
});

app.post("/api/users", (req, res) => {
  const { name, email } = req.body;
  const newUser = { id: Date.now(), name, email };
  users.push(newUser);
  res.status(201).json(newUser);
});

let posts = [
  { id: 1, title: "Мій перший пост", content: "Привіт, це демо API!" },
];

app.get("/api/posts", (req, res) => res.json(posts));

app.post("/api/posts", (req, res) => {
  const { title, content } = req.body;
  const newPost = { id: Date.now(), title, content };
  posts.push(newPost);
  res.status(201).json(newPost);
});

// 🔹 Віддача React-білду (для продакшну)
app.use(express.static(path.join(__dirname, "../client/dist")));
app.get(/.*/, (req, res) => {
  res.sendFile(path.join(__dirname, "../client/dist/index.html"));
});

app.get(/.*/, (req, res) => {
  res.sendFile(path.join(__dirname, "../dist/index.html"));
});
// 🔹 Кореневий маршрут (опціонально)
app.get("/", (req, res) => {
  res.send("Backend працює! Використовуй /api/... маршрути.");
});

app.listen(3001, () => console.log("✅ Server running on http://localhost:3001"));