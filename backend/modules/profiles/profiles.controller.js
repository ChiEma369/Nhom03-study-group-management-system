const profilesService = require('./profiles.service');

// Lấy hồ sơ cá nhân
const getMyProfile = async (req, res) => {
    try {
        const userId = req.user.id;

        const profile = await profilesService.getMyProfile(userId);

        return res.status(200).json({
            success: true,
            message: 'Lấy hồ sơ cá nhân thành công',
            data: profile
        });

    } catch (error) {
        console.error('Get profile error:', error.message);

        return res.status(404).json({
            success: false,
            message: error.message
        });
    }
};
// Cập nhật hồ sơ cá nhân
const updateMyProfile = async (req, res) => {
    try {
        const userId = req.user.id;
        const profileData = req.body;

        const updatedProfile = await profilesService.updateMyProfile(
            userId,
            profileData
        );

        return res.status(200).json({
            success: true,
            message: 'Cập nhật hồ sơ cá nhân thành công',
            data: updatedProfile
        });

    } catch (error) {
        console.error('Update profile error:', error.message);

        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
};
module.exports = {
    getMyProfile,
    updateMyProfile,
};