const express = require('express');
const authController = require('./auth.controller');
const authMiddleware = require('../../middlewares/auth.middleware');

const router = express.Router();
//API Đăng ký
router.post('/register',authController.register)
// API đăng nhập
router.post('/login', authController.login);
// API lấy thông tin người dùng đang đăng nhập
router.get('/me', authMiddleware, authController.getMe);

module.exports = router;