
const service = require("./invitations.service");

const Controller = {
    // Gửi lời mời
    async send(req, res, next) {
        try {
            const { group_id, invitee_id, message } = req.body;

            if (!group_id || !invitee_id) {
                return res.status(400).json({
                    success: false,
                    message: "Vui lòng nhập group_id và invitee_id."
                });
            }

            const data = await service.send(
                req.user.id,
                group_id,
                invitee_id,
                message
            );

            return res.status(201).json({
                success: true,
                message: "Gửi lời mời thành công.",
                data
            });
        } catch (error) {
            next(error);
        }
    },

    // Xem lời mời đã nhận
    async getIncoming(req, res, next) {
        try {
            const data = await service.getIncoming(req.user.id);

            return res.json({
                success: true,
                data
            });
        } catch (error) {
            next(error);
        }
    },

    // Xem lời mời đã gửi
    async getSent(req, res, next) {
        try {
            const data = await service.getSent(req.user.id);

            return res.json({
                success: true,
                data
            });
        } catch (error) {
            next(error);
        }
    },

    // Xem chi tiết lời mời
    async getDetail(req, res, next) {
        try {
            const data = await service.getDetail(
                req.params.id,
                req.user.id
            );

            return res.json({
                success: true,
                data
            });
        } catch (error) {
            next(error);
        }
    },

    // Chấp nhận hoặc từ chối lời mời
    async respond(req, res, next) {
        try {
            const { decision } = req.body;

            const data = await service.respond(
                req.params.id,
                req.user.id,
                decision
            );

            return res.json({
                success: true,
                message: "Đã xử lý lời mời.",
                data
            });
        } catch (error) {
            next(error);
        }
    }
};

module.exports = Controller;
