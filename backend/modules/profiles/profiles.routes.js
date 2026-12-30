const express = require('express');
const router = express.Router();

const controller = require('./profiles.controller');
const authMiddleware = require('../../middlewares/auth.middleware');

router.get('/', authMiddleware, controller.searchProfiles);
router.get('/:id', authMiddleware, controller.getProfileById);

module.exports = router;