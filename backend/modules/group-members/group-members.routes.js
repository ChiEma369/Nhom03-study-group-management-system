const express = require('express');
const router = express.Router();

const controller = require('./group-members.controller');
const authMiddleware = require('../../middlewares/auth.middleware');

// Xem danh sach thanh vien
router.get('/:id/members', authMiddleware, controller.getMembers);

// Sinh vien roi khoi nhom
router.delete('/:id/members/me', authMiddleware, controller.leaveGroup);

// Truong nhom xoa thanh vien
router.delete('/:id/members/:userId', authMiddleware, controller.removeMember);

// Chuyen quyen truong nhom
router.patch('/:id/leader', authMiddleware, controller.transferLeader);

module.exports = router;