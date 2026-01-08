const express = require('express');
const router = express.Router();
const productModel = require('../data/products');

const {
  validateRequest,
  productValidation,
  sanitizeInput,
  preventNoSQLInjection
} = require('../middleware/validationMiddleware');

// Простий токен-автентифікація (як у auth.js)
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) {
    return res.status(401).json({ success: false, message: 'Токен не надано' });
  }
  const user = productModel.verifyToken(token);
  if (!user) {
    return res.status(401).json({ success: false, message: 'Невірний токен' });
  }
  req.user = user;
  next();
};

// Створення продукту
router.post(
  '/',
  authenticateToken,
  sanitizeInput,
  preventNoSQLInjection,
  validateRequest(productValidation),
  (req, res) => {
    try {
      const { name, description, price, category, quantity } = req.body;
      const newProduct = productModel.create({
        name,
        description,
        price,
        category,
        quantity,
        createdBy: req.user.id
      });
      res.status(201).json({
        success: true,
        message: 'Продукт створено',
        product: newProduct
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Помилка при створенні продукту',
        error: error.message
      });
    }
  }
);

// Отримати всі продукти
router.get('/', sanitizeInput, preventNoSQLInjection, (req, res) => {
  try {
    const products = productModel.getAll();
    res.json({ success: true, count: products.length, products });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Помилка', error: error.message });
  }
});

module.exports = router;
