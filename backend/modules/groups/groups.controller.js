const groupsService = require("./groups.service");

// 1. Đóng nhóm
async function closeGroup(req, res, next) {
    try {
        const { id } = req.params;
        const userId = req.user.id;

        const group = await groupsService.closeGroup(
            id,
            userId
        );

        return res.status(200).json({
            success: true,
            message: "Đóng nhóm thành công",
            data: group
        });
    } catch (error) {
        next(error);
    }
}

// 2. Mở lại nhóm
async function reopenGroup(req, res, next) {
    try {
        const { id } = req.params;
        const userId = req.user.id;

        const group = await groupsService.reopenGroup(
            id,
            userId
        );

        return res.status(200).json({
            success: true,
            message: "Mở lại nhóm thành công",
            data: group
        });
    } catch (error) {
        next(error);
    }
}

// 3. Xóa nhóm
async function deleteGroup(req, res, next) {
    try {
        const { id } = req.params;
        const userId = req.user.id;

        const group = await groupsService.deleteGroup(
            id,
            userId
        );

        return res.status(200).json({
            success: true,
            message: "Xóa nhóm thành công",
            data: group
        });
    } catch (error) {
        next(error);
    }
}

module.exports = {
    closeGroup,
    reopenGroup,
    deleteGroup
};