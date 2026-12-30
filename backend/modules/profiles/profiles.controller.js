const service = require('./profiles.service');

const searchProfiles = async (req, res) => {
    try {
        const keyword = req.query.keyword || '';

        const data = await service.searchProfiles(keyword);

        res.status(200).json({
            message: 'Tim kiem sinh vien thanh cong',
            data
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const getProfileById = async (req, res) => {
    try {
        const data = await service.getProfileById(req.params.id);

        res.status(200).json({
            message: 'Lay ho so sinh vien thanh cong',
            data
        });

    } catch (error) {
        res.status(404).json({
            message: error.message
        });
    }
};

module.exports = {
    searchProfiles,
    getProfileById
};