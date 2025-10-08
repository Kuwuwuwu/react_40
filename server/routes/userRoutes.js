// server/routes/userRoutes.js
import express from 'express';
import { createUser, getUsers } from '../controllers/userController.js';

const router = express.Router();

// Створення користувача
router.post('/', createUser);

// Отримання списку користувачів
router.get('/', getUsers);

export default router;