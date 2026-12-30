const joinRequestService = require(
    "./join-requests.service"
);

// 1. Gửi yêu cầu tham gia nhóm
async function sendRequest(req, res, next) {
    try {
        const { groupId, message } = req.body;
        const userId = req.user.id;

        const request =
            await joinRequestService.sendRequest(
                groupId,
                userId,
                message
            );

        return res.status(201).json({
            success: true,
            message: "Gửi yêu cầu tham gia thành công",
            data: request
        });
    } catch (error) {
        next(error);
    }
}

// 2. Xem yêu cầu đã gửi
async function getSentRequests(req, res, next) {
    try {
        const userId = req.user.id;

        const requests =
            await joinRequestService.getSentRequests(
                userId
            );

        return res.status(200).json({
            success: true,
            message: "Lấy danh sách yêu cầu đã gửi thành công",
            data: requests
        });
    } catch (error) {
        next(error);
    }
}

// 3. Xem yêu cầu nhận được
async function getReceivedRequests(req, res, next) {
    try {
        const userId = req.user.id;

        const requests =
            await joinRequestService.getReceivedRequests(
                userId
            );

        return res.status(200).json({
            success: true,
            message: "Lấy danh sách yêu cầu nhận được thành công",
            data: requests
        });
    } catch (error) {
        next(error);
    }
}

// 4. Duyệt yêu cầu
async function approveRequest(req, res, next) {
    try {
        const { id } = req.params;
        const userId = req.user.id;

        const result =
            await joinRequestService.approveRequest(
                id,
                userId
            );

        return res.status(200).json({
            success: true,
            message: "Duyệt yêu cầu tham gia thành công",
            data: result
        });
    } catch (error) {
        next(error);
    }
}

// 5. Từ chối yêu cầu
async function rejectRequest(req, res, next) {
    try {
        const { id } = req.params;
        const userId = req.user.id;

        const request =
            await joinRequestService.rejectRequest(
                id,
                userId
            );

        return res.status(200).json({
            success: true,
            message: "Từ chối yêu cầu tham gia thành công",
            data: request
        });
    } catch (error) {
        next(error);
    }
}

module.exports = {
    sendRequest,
    getSentRequests,
    getReceivedRequests,
    approveRequest,
    rejectRequest
};