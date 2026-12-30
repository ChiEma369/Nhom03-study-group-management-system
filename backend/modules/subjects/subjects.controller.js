const subjectsService = require('./subjects.service');

const getAllSubjects = async (req, res) => {
    try {
        const subjects = await subjectsService.getAllSubjects(
            req.supabase
        );

        return res.status(200).json({
            success: true,
            message: 'Lấy danh sách môn học thành công',
            data: subjects
        });

    } catch (error) {
        console.error('Get subjects error:', error);

        return res.status(500).json({
            success: false,
            message: 'Không thể lấy danh sách môn học'
        });
    }
};

module.exports = {
    getAllSubjects
};