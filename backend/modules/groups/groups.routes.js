const express = require("express");
const router = express.Router();

const groupsController = require("./groups.controller");

const authMiddleware = require(
    "../../middlewares/auth.middleware"
);

// 1. Đóng nhóm
// PATCH /api/groups/:id/close
router.patch(
    "/:id/close",
    authMiddleware,
    groupsController.closeGroup
);

// 2. Mở lại nhóm
// PATCH /api/groups/:id/reopen
router.patch(
    "/:id/reopen",
    authMiddleware,
    groupsController.reopenGroup
);

// 3. Xóa nhóm
// DELETE /api/groups/:id
router.delete(
    "/:id",
    authMiddleware,
    groupsController.deleteGroup
);

module.exports = router;