const profilesModel = require('./profiles.model');

// Lấy hồ sơ cá nhân
const getMyProfile = async (userId) => {
    const profile = await profilesModel.getProfileById(userId);

    if (!profile) {
        throw new Error('Không tìm thấy hồ sơ người dùng');
    }

    return profile;
};

// Tạo hồ sơ người dùng
const createProfile = async (profileData) => {
    return await profilesModel.createProfile(profileData);
};
// Cập nhật hồ sơ cá nhân
const updateMyProfile = async (userId, profileData) => {
    // Danh sách các trường được phép cập nhật
    const allowedFields = [
        'full_name',
        'phone',
        'major',
        'year_of_study',
        'bio',
        'skills',
        'interests',
        'subjects',
        'looking_for_group',
        'group_goal',
        'avatar_url'
    ];

    // Chỉ lấy những trường được phép cập nhật
    const updateData = {};

    for (const field of allowedFields) {
        if (profileData[field] !== undefined) {
            updateData[field] = profileData[field];
        }
    }

    // Kiểm tra dữ liệu cập nhật
    if (Object.keys(updateData).length === 0) {
        throw new Error('Không có thông tin hợp lệ để cập nhật');
    }

    // Gọi Model cập nhật hồ sơ
    const updatedProfile = await profilesModel.updateProfile(
        userId,
        updateData
    );

    if (!updatedProfile) {
        throw new Error('Không tìm thấy hồ sơ người dùng');
    }

    return updatedProfile;
};
module.exports = {
    getMyProfile,
    createProfile,
    updateMyProfile
};