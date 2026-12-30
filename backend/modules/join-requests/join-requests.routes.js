const express = require("express");
const router = express.Router();

const joinRequestController = require(
    "./join-requests.controller"
);

const authMiddleware = require(
    "../../middlewares/auth.middleware"
);

// Gửi yêu cầu tham gia nhóm
router.post(
    "/",
    authMiddleware,
    joinRequestController.sendRequest
);

// Xem yêu cầu đã gửi
router.get(
    "/sent",
    authMiddleware,
    joinRequestController.getSentRequests
);

// Xem yêu cầu nhận được
router.get(
    "/received",
    authMiddleware,
    joinRequestController.getReceivedRequests
);

// Duyệt yêu cầu tham gia
router.patch(
    "/:id/approve",
    authMiddleware,
    joinRequestController.approveRequest
);

// Từ chối yêu cầu tham gia
router.patch(
    "/:id/reject",
    authMiddleware,
    joinRequestController.rejectRequest
);

module.exports = router;