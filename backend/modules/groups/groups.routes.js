const express = require('express');
const router = express.Router();

const groupsController = require('./groups.controller');
const authMiddleware = require('../../middlewares/auth.middleware');

// POST /api/groups
console.log('authMiddleware:', typeof authMiddleware);
console.log('createGroup:', typeof groupsController.createGroup);
router.post('/', authMiddleware, groupsController.createGroup);

module.exports = router;