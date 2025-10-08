import express from 'express';
import User from '../models/User.js';

const router = express.Router();

// Отримати всіх користувачів
router.get('/', async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Додати нового користувача
router.post('/', async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ error: 'Invalid data' });
  }
});

export default router;