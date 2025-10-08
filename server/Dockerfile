# Використовуємо офіційний Node.js образ
FROM node:20

# Встановлюємо робочу директорію всередині контейнера
WORKDIR /app

# Копіюємо package.json та package-lock.json
COPY package*.json ./

# Встановлюємо залежності
RUN npm install

# Копіюємо увесь код у контейнер
COPY . .

# Відкриваємо порт 5000
EXPOSE 5000

# Запускаємо сервер
CMD ["node", "server.js"]