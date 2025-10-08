const express = require('express');
const cors = require('cors');
const app = express();

// Глобальні middleware
app.use(cors());
app.use(express.json());
app.use(require('./middleware/errorHandler'));

// middleware/validateRequest.js
module.exports = (schema) => (req, res, next) => {
  const { error } = schema.validate(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });
  next();
};