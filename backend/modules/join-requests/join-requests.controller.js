
const service = require("./join-requests.service");

const Controller = {
    async create(req, res, next) {
        try {
            const { group_id, message } = req.body;

            if (!group_id) {
                return res.status(400).json({
                    success: false,
                    message: "Vui lòng cung cấp group_id."
                });
            }

            const data = await service.create(
                req.user.id,
                group_id,
                message
            );

            return res.status(201).json({
                success: true,
                message: "Gửi yêu cầu tham gia thành công.",
                data
            });
        } catch (error) {
            next(error);
        }
    },

    async getMine(req, res, next) {
        try {
            const data = await service.getMine(req.user.id);

            return res.json({
                success: true,
                data
            });
        } catch (error) {
            next(error);
        }
    },

    async getGroupRequests(req, res, next) {
        try {
            const data = await service.getGroupRequests(
                req.params.groupId,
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
                message: "Đã xử lý yêu cầu tham gia.",
                data
            });
        } catch (error) {
            next(error);
        }
    }
};

module.exports = Controller;
