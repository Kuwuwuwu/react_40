import Post from '../models/Post.js';

// 📌 Створити новий пост
export const createPost = async (req, res) => {
  try {
    const post = await Post.create(req.body);
    res.status(201).json(post);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// 📌 Отримати всі пости
export const getPosts = async (req, res) => {
  try {
    const posts = await Post.find().populate('author', 'username email');
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 📌 Отримати один пост за ID
export const getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate('author', 'username');
    if (!post) return res.status(404).json({ message: 'Пост не знайдено' });
    res.json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 📌 Оновити пост
export const updatePost = async (req, res) => {
  try {
    const post = await Post.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!post) return res.status(404).json({ message: 'Пост не знайдено' });
    res.json(post);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// 📌 Видалити пост
export const deletePost = async (req, res) => {
  try {
    const post = await Post.findByIdAndDelete(req.params.id);
    if (!post) return res.status(404).json({ message: 'Пост не знайдено' });
    res.status(204).end();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};