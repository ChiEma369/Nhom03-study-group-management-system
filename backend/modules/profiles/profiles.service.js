const model = require('./profiles.model');

const searchProfiles = async (keyword) => {
    const { data, error } = await model.searchProfiles(keyword);

    if (error) throw error;

    return data;
};

const getProfileById = async (id) => {
    const { data, error } = await model.getProfileById(id);

    if (error) throw error;

    if (!data) {
        throw new Error('Khong tim thay sinh vien');
    }

    return data;
};

module.exports = {
    searchProfiles,
    getProfileById
};