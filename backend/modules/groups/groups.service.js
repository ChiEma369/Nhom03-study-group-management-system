const groupsModel = require("./groups.model");

// Tạo lỗi kèm mã trạng thái HTTP
function createError(message, statusCode) {
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
}

// Kiểm tra lỗi từ database
function checkDatabaseError(error) {
    if (error) {
        throw createError(error.message, 500);
    }
}

// Kiểm tra nhóm tồn tại và quyền quản lý nhóm
async function checkGroupOwner(groupId, userId) {
    if (!groupId) {
        throw createError("Thiếu ID nhóm", 400);
    }

    if (!userId) {
        throw createError("Bạn chưa đăng nhập", 401);
    }

    // Tìm nhóm trong database
    const { data: group, error } =
        await groupsModel.findGroupById(groupId);

    checkDatabaseError(error);

    // Kiểm tra nhóm có tồn tại không
    if (!group) {
        throw createError(
            "Không tìm thấy nhóm học tập",
            404
        );
    }

    // Chỉ người tạo nhóm mới được quản lý trạng thái nhóm
    if (group.created_by !== userId) {
        throw createError(
            "Bạn không có quyền quản lý nhóm này",
            403
        );
    }

    return group;
}

// 1. Đóng nhóm
async function closeGroup(groupId, userId) {
    const group = await checkGroupOwner(
        groupId,
        userId
    );

    // Không cho phép đóng nhóm đã đóng
    if (group.status === "closed") {
        throw createError(
            "Nhóm đã được đóng trước đó",
            400
        );
    }

    // Kiểm tra trạng thái hợp lệ
    if (group.status !== "active") {
        throw createError(
            "Trạng thái nhóm không hợp lệ để đóng",
            400
        );
    }

    // Chuyển trạng thái từ active sang closed
    const { data, error } =
        await groupsModel.updateGroupStatus(
            groupId,
            "closed"
        );

    checkDatabaseError(error);

    return data;
}

// 2. Mở lại nhóm
async function reopenGroup(groupId, userId) {
    const group = await checkGroupOwner(
        groupId,
        userId
    );

    // Không cho phép mở lại nhóm đang hoạt động
    if (group.status === "active") {
        throw createError(
            "Nhóm đang hoạt động",
            400
        );
    }

    // Chỉ cho phép mở lại nhóm đã đóng
    if (group.status !== "closed") {
        throw createError(
            "Chỉ có thể mở lại nhóm đã đóng",
            400
        );
    }

    // Chuyển trạng thái từ closed sang active
    const { data, error } =
        await groupsModel.updateGroupStatus(
            groupId,
            "active"
        );

    checkDatabaseError(error);

    return data;
}

// 3. Xóa nhóm
async function deleteGroup(groupId, userId) {
    // Kiểm tra nhóm tồn tại và quyền xóa
    await checkGroupOwner(
        groupId,
        userId
    );

    // Xóa nhóm khỏi database
    const { data, error } =
        await groupsModel.deleteGroup(groupId);

    checkDatabaseError(error);

    return data;
}

module.exports = {
    closeGroup,
    reopenGroup,
    deleteGroup
};