const express = require('express');
const cors = require('cors');
const app = express();

// ✅ Глобальні middleware
app.use(cors()); // дозволяє запити з React
app.use(express.json()); // парсить JSON тіла запитів
app.use(require('./middleware/errorHandler')); // обробка помилок

// Далі — маршрути
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/posts', require('./routes/postRoutes'));