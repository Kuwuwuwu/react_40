# Використовуємо офіційний Node.js образ
FROM node:20

# Робоча директорія всередині контейнера
WORKDIR /app

# Копіюємо package.json і встановлюємо залежності
COPY package*.json ./
RUN npm install

# Копіюємо увесь код
COPY . .

# Відкриваємо порт
EXPOSE 5000

# Запускаємо сервер
CMD ["node", "server.js"]