const express = require('express');
const router = express.Router();

const groupsController = require('./groups.controller');
const authMiddleware = require('../../middlewares/auth.middleware');

// POST /api/groups
router.post('/', authMiddleware, groupsController.createGroup);

// GET /api/groups/:id
router.get('/:id', authMiddleware, groupsController.getGroupById);

// GET /api/groups
router.get('/', authMiddleware, groupsController.getGroups);

// PUT /api/groups/:id
router.put('/:id', authMiddleware, groupsController.updateGroup);
module.exports = router;