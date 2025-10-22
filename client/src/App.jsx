import { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("Loading...");
  const [theme, setTheme] = useState("light");

  // Отримати дані з бекенду при завантаженні
  useEffect(() => {
    fetch("/api/hello")
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch(() => setMessage("⚠️ Помилка з'єднання з бекендом"));
  }, []);

  // Надіслати POST-запит на бекенд
  const toggleTheme = async () => {
    const newTheme = theme === "light" ? "dark" : "light";

    try {
      const res = await fetch("/api/theme", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ theme: newTheme }),
      });
      const data = await res.json();
      setTheme(data.theme);
    } catch (err) {
      console.error("Помилка:", err);
    }
  };

  return (
    <div
      style={{
        fontFamily: "sans-serif",
        padding: "2rem",
        background: theme === "light" ? "#fff" : "#222",
        color: theme === "light" ? "#000" : "#fff",
        minHeight: "100vh",
      }}
    >
      <h1>React + Express Fullstack 🚀</h1>
      <p>Відповідь з бекенду: <strong>{message}</strong></p>
      <p>Поточна тема: <strong>{theme}</strong></p>
      <button
        onClick={toggleTheme}
        style={{
          marginTop: "1rem",
          padding: "0.5rem 1rem",
          background: "#007bff",
          color: "#fff",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Змінити тему
      </button>
    </div>
  );
}

export default App;
