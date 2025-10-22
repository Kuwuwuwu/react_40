React + Express Fullstack App 🚀
📌 Overview
This project is a fullstack web application built with React (Vite) on the frontend and Express on the backend.
It demonstrates how to integrate a REST API with a modern React client, including theme switching, user management, and posts.

🛠️ Tech Stack
- Frontend: React 18, Vite
- Backend: Node.js, Express 5, CORS
- Other: REST API, Fetch API

⚙️ Installation & Setup
1. Clone the repository
git clone https://github.com/Kuwuwuwu/react_40.git
cd react_40


2. Start the backend
cd server
npm install
npm start


Backend runs on: http://localhost:3001
3. Start the frontend
cd client   # or project root if client/ doesn’t exist
npm install
npm run dev


Frontend runs on: http://localhost:5173

🔗 API Endpoints
- GET /api/hello → test message
- GET /api/theme → get current theme
- POST /api/theme → update theme ({ theme: "light" | "dark" })
- GET /api/users → list all users
- GET /api/users/:id → get single user
- POST /api/users → create new user
- GET /api/posts → list all posts
- POST /api/posts → create new post

📦 Production Build
- Build the frontend:
cd client
npm run build
- → generates a dist/ folder
- Express serves the build automatically:
- /api/... → API routes
- / → React app
📸 Screenshots (optional)(Add screenshots of your app here for recruiters and reviewers)

✨ Author- Marharyta 👩‍💻
- GitHub: Kuwuwuwu

