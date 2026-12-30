const subjectsModel = require('./subjects.model');

const getAllSubjects = async (supabaseClient) => {
    return await subjectsModel.getAllSubjects(supabaseClient);
};

module.exports = {
    getAllSubjects
};