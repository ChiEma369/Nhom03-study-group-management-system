const groupsModel = require('./groups.model');
console.log('GROUPS SERVICE FILE IS LOADED');
const createGroup = async (supabaseClient, groupData) => {
    const {
        name,
        description,
        subject_id,
        max_members,
        learning_objectives,
        learning_content,
        group_rules,
        activity_plan,
        image_url
    } = groupData;

    // Kiểm tra tên nhóm
    if (!name || typeof name !== 'string' || !name.trim()) {
        const error = new Error('Tên nhóm không được để trống');
        error.statusCode = 400;
        throw error;
    }

    if (name.trim().length > 255) {
        const error = new Error('Tên nhóm không được vượt quá 255 ký tự');
        error.statusCode = 400;
        throw error;
    }

    // Kiểm tra môn học
    const uuidRegex =
        /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

    if (!subject_id || !uuidRegex.test(subject_id)) {
        const error = new Error('ID môn học không hợp lệ');
        error.statusCode = 400;
        throw error;
    }

    // Kiểm tra số lượng thành viên tối đa
    const memberLimit = max_members ?? 10;

    if (!Number.isInteger(memberLimit) || memberLimit < 1) {
        const error = new Error('Số thành viên tối đa phải là số nguyên lớn hơn 0');
        error.statusCode = 400;
        throw error;
    }

    // Chuẩn hóa dữ liệu trước khi lưu
    const data = {
        name: name.trim(),
        description: description || null,
        subject_id,
        max_members: memberLimit,
        learning_objectives: learning_objectives || null,
        learning_content: learning_content || null,
        group_rules: group_rules || null,
        activity_plan: activity_plan || null,
        image_url: image_url || null
    };

    return await groupsModel.createGroup(supabaseClient, data);
};

module.exports = {
    createGroup
};
