const express = require('express');
const subjectsController = require('./subjects.controller');
const authMiddleware = require('../../middlewares/auth.middleware');

const router = express.Router();

// GET /api/subjects
router.get('/', authMiddleware, subjectsController.getAllSubjects);

module.exports = router;