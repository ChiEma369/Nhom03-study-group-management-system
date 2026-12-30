const groupsService = require('./groups.service');

const createGroup = async (req, res) => {
    try {
        const group = await groupsService.createGroup(
            req.supabase,
            req.body
        );

        return res.status(201).json({
            success: true,
            message: 'Tạo nhóm học tập thành công',
            data: group
        });

    } catch (error) {
        console.error('Create group error:', error);

        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.statusCode
                ? error.message
                : 'Không thể tạo nhóm học tập'
        });
    }
};

// GET /api/groups/:id
const getGroupById = async (req, res) => {
    console.log('🔥 CONTROLLER GET GROUP CALLED');
    console.log('PARAM ID:', req.params.id);
    try {
        const group = await groupsService.getGroupById(
            req.supabase,
            req.params.id
        );

        return res.status(200).json({
            success: true,
            message: 'Lấy thông tin nhóm thành công',
            data: group
        });

    } catch (error) {
        console.error('Get group detail error:', error);

        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.statusCode
                ? error.message
                : 'Không thể lấy thông tin nhóm'
        });
    }
};
// GET /api/groups
const getGroups = async (req, res) => {
    try {
        const groups = await groupsService.getGroups(
            req.supabase,
            req.user.id,
            {
                search: req.query.search,
                subject_id: req.query.subject_id,
                mine: req.query.mine === 'true'
            }
        );

        return res.status(200).json({
            success: true,
            message: 'Lấy danh sách nhóm thành công',
            data: groups
        });

    } catch (error) {
        console.error('Get groups error:', error);

        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.statusCode
                ? error.message
                : 'Không thể lấy danh sách nhóm'
        });
    }
};
// PUT /api/groups/:id
const updateGroup = async (req, res) => {
    try {
        const group = await groupsService.updateGroup(
            req.supabase,
            req.params.id,
            req.user.id,
            req.body
        );

        return res.status(200).json({
            success: true,
            message: 'Cập nhật thông tin nhóm thành công',
            data: group
        });

    } catch (error) {
        console.error('Update group error:', error);

        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.statusCode
                ? error.message
                : 'Không thể cập nhật thông tin nhóm'
        });
    }
};
module.exports = {
    createGroup,
    getGroupById,
    getGroups,
    updateGroup
};