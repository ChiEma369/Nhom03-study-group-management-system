const service = require('./group-members.service');

// Xem danh sach thanh vien
const getMembers = async (req, res) => {
    try {
        const data = await service.getMembers(
            req.params.id,
            req.user.id
        );

        res.status(200).json({
            message: 'Lay danh sach thanh vien thanh cong',
            data
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// Roi khoi nhom
const leaveGroup = async (req, res) => {
    try {
        const data = await service.leaveGroup(
            req.params.id,
            req.user.id
        );

        res.status(200).json({
            message: 'Roi nhom thanh cong',
            data
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// Xoa thanh vien
const removeMember = async (req, res) => {
    try {
        const data = await service.removeMember(
            req.params.id,
            req.user.id,
            req.params.userId
        );

        res.status(200).json({
            message: 'Xoa thanh vien thanh cong',
            data
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// Chuyen quyen truong nhom
const transferLeader = async (req, res) => {
    try {
        const { userId } = req.body;

        if (!userId) {
            return res.status(400).json({
                message: 'Vui long nhap userId moi'
            });
        }

        const data = await service.transferLeader(
            req.params.id,
            req.user.id,
            userId
        );

        res.status(200).json({
            message: 'Chuyen quyen truong nhom thanh cong',
            data
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

module.exports = {
    getMembers,
    leaveGroup,
    removeMember,
    transferLeader
};