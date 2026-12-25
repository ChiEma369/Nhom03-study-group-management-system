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

module.exports = {
    getMyProfile,
    createProfile
};