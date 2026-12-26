const groupsService = require('./groups.service');

console.log('SERVICE PATH:', require.resolve('./groups.service'));
console.log('SERVICE OBJECT:', groupsService);
console.log('CREATE GROUP TYPE:', typeof groupsService.createGroup);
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

exports.createGroup = createGroup;