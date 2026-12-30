const express = require('express');
const profilesController = require('./profiles.controller');
const authMiddleware = require('../../middlewares/auth.middleware');

const router = express.Router();

// API lấy hồ sơ cá nhân
router.get('/me', authMiddleware, profilesController.getMyProfile);
// API cập nhật hồ sơ cá nhân
router.put('/me', authMiddleware, profilesController.updateMyProfile);

module.exports = router;