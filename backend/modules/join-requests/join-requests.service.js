const joinRequestModel = require("./join-requests.model");

function createError(message, statusCode) {
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
}

function checkDatabaseError(error) {
    if (error) {
        throw createError(error.message, 500);
    }
}

// Kiểm tra nhóm tồn tại
async function checkGroup(groupId) {
    if (!groupId) {
        throw createError("Thiếu ID nhóm", 400);
    }

    const { data, error } =
        await joinRequestModel.findGroupById(groupId);

    checkDatabaseError(error);

    if (!data) {
        throw createError("Không tìm thấy nhóm", 404);
    }

    return data;
}

// Kiểm tra quyền quản lý yêu cầu
async function checkRequestOwner(requestId, userId) {
    const { data: request, error } =
        await joinRequestModel.findRequestById(requestId);

    checkDatabaseError(error);

    if (!request) {
        throw createError(
            "Không tìm thấy yêu cầu tham gia",
            404
        );
    }

    const group = await checkGroup(request.group_id);

    if (group.created_by !== userId) {
        throw createError(
            "Bạn không có quyền duyệt yêu cầu này",
            403
        );
    }

    if (request.status !== "pending") {
        throw createError(
            "Yêu cầu này đã được xử lý",
            400
        );
    }

    return { request, group };
}

// 1. Gửi yêu cầu tham gia nhóm
async function sendRequest(groupId, userId, message) {
    const group = await checkGroup(groupId);

    if (group.status !== "active") {
        throw createError(
            "Nhóm hiện không mở để tham gia",
            400
        );
    }

    if (group.created_by === userId) {
        throw createError(
            "Bạn là người tạo nhóm này",
            400
        );
    }

    // Kiểm tra đã là thành viên chưa
    const { data: member, error: memberError } =
        await joinRequestModel.findMember(
            groupId,
            userId
        );

    checkDatabaseError(memberError);

    if (member && member.status === "active") {
        throw createError(
            "Bạn đã là thành viên của nhóm",
            400
        );
    }

    // Kiểm tra yêu cầu đang chờ
    const { data: pendingRequest, error: requestError } =
        await joinRequestModel.findPendingRequest(
            groupId,
            userId
        );

    checkDatabaseError(requestError);

    if (pendingRequest) {
        throw createError(
            "Bạn đã gửi yêu cầu và đang chờ duyệt",
            400
        );
    }

    // Kiểm tra nhóm còn chỗ không
    const { count, error: countError } =
        await joinRequestModel.countActiveMembers(groupId);

    checkDatabaseError(countError);

    if (count >= group.max_members) {
        throw createError("Nhóm đã đủ thành viên", 400);
    }

    // Tạo yêu cầu
    const { data, error } =
        await joinRequestModel.createRequest(
            groupId,
            userId,
            message
        );

    checkDatabaseError(error);

    return data;
}

// 2. Xem yêu cầu đã gửi
async function getSentRequests(userId) {
    const { data, error } =
        await joinRequestModel.getSentRequests(userId);

    checkDatabaseError(error);

    return data;
}

// 3. Xem yêu cầu nhận được
async function getReceivedRequests(userId) {
    const { data: groups, error: groupError } =
        await joinRequestModel.getOwnedGroups(userId);

    checkDatabaseError(groupError);

    if (!groups || groups.length === 0) {
        return [];
    }

    const groupIds = groups.map(group => group.id);

    const { data, error } =
        await joinRequestModel.getReceivedRequests(
            groupIds
        );

    checkDatabaseError(error);

    return data;
}

// 4. Duyệt yêu cầu tham gia
async function approveRequest(requestId, userId) {
    const { request, group } =
        await checkRequestOwner(requestId, userId);

    if (group.status !== "active") {
        throw createError(
            "Nhóm không đang hoạt động",
            400
        );
    }

    // Kiểm tra thành viên
    const { data: member, error: memberError } =
        await joinRequestModel.findMember(
            request.group_id,
            request.user_id
        );

    checkDatabaseError(memberError);

    if (member && member.status === "active") {
        throw createError(
            "Người dùng đã là thành viên nhóm",
            400
        );
    }

    // Kiểm tra số lượng thành viên
    const { count, error: countError } =
        await joinRequestModel.countActiveMembers(
            request.group_id
        );

    checkDatabaseError(countError);

    if (count >= group.max_members) {
        throw createError(
            "Nhóm đã đủ thành viên",
            400
        );
    }

    // Thêm mới hoặc kích hoạt lại thành viên
    let memberResult;

    if (member) {
        memberResult =
            await joinRequestModel.reactivateMember(
                member.id
            );
    } else {
        memberResult =
            await joinRequestModel.addMember(
                request.group_id,
                request.user_id
            );
    }

    checkDatabaseError(memberResult.error);

    // Cập nhật yêu cầu đã duyệt
    const { data, error } =
        await joinRequestModel.updateRequestStatus(
            requestId,
            "approved",
            userId
        );

    checkDatabaseError(error);

    if (!data) {
        throw createError(
            "Yêu cầu đã được xử lý trước đó",
            409
        );
    }

    return {
        request: data,
        member: memberResult.data
    };
}

// 5. Từ chối yêu cầu tham gia
async function rejectRequest(requestId, userId) {
    await checkRequestOwner(requestId, userId);

    const { data, error } =
        await joinRequestModel.updateRequestStatus(
            requestId,
            "rejected",
            userId
        );

    checkDatabaseError(error);

    if (!data) {
        throw createError(
            "Yêu cầu đã được xử lý trước đó",
            409
        );
    }

    return data;
}

module.exports = {
    sendRequest,
    getSentRequests,
    getReceivedRequests,
    approveRequest,
    rejectRequest
};