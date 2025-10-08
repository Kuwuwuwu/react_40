React + Vite + Express + Mongoose
Цей проєкт складається з двох частин:
- Frontend (client/) – React + Vite
- Backend (server/) – Express + Mongoose (MongoDB)

🚀 Запуск проєкту
1. Клонування репозиторію
git clone <repo-url>
cd react_40


2. Запуск бекенду
cd server
npm install
npm run dev


Бекенд запускається на http://localhost:5000
Маршрути API:
- GET /api/users – отримати список користувачів
- POST /api/users – створити нового користувача
3. Запуск фронтенду
cd client
npm install
npm run dev


Фронтенд запускається на http://localhost:5173 (або іншому вільному порту).

⚙️ Налаштування середовища
У папці server/ створи файл .env:
PORT=5000
MONGO_URI=mongodb://localhost:27017/mydb


Якщо використовуєш Docker, заміни localhost на mongo.


📂 Структура проєкту
react_40/
 ├── client/          # React + Vite фронтенд
 │    ├── src/
 │    │    ├── main.jsx
 │    │    ├── App.jsx
 │    │    └── context/UserContext.jsx
 │    └── package.json
 │
 └── server/          # Express + Mongoose бекенд
      ├── app.js
      ├── server.js
      ├── models/User.js
      ├── routes/userRoutes.js
      ├── package.json
      └── .env



🧪 Тестування інтеграції
- Запусти MongoDB локально або через Docker:
docker run -d -p 27017:27017 mongo
- Запусти бекенд і фронтенд.
- У браузері відкрий фронтенд → додай користувача → перевір, що він з’явився у списку та зберігся у MongoDB.

📦 Використані технології
- Frontend: React, Vite, Axios, Context API
- Backend: Node.js, Express, Mongoose, dotenv, cors
- Database: MongoDB

