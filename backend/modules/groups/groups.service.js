const groupsModel = require('./groups.model');

const uuidRegex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

// Tạo lỗi có HTTP status code
const createError = (message, statusCode) => {
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
};

// Tạo nhóm học tập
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

    if (!name || typeof name !== 'string' || !name.trim()) {
        throw createError('Tên nhóm không được để trống', 400);
    }

    if (name.trim().length > 255) {
        throw createError('Tên nhóm không được vượt quá 255 ký tự', 400);
    }

    if (!subject_id || !uuidRegex.test(subject_id)) {
        throw createError('ID môn học không hợp lệ', 400);
    }

    const memberLimit = max_members ?? 10;

    if (!Number.isInteger(memberLimit) || memberLimit < 1) {
        throw createError('Số thành viên tối đa phải lớn hơn 0', 400);
    }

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

// Lấy chi tiết nhóm
const getGroupById = async (supabaseClient, groupId) => {
    if (!uuidRegex.test(groupId)) {
        throw createError('ID nhóm không hợp lệ', 400);
    }

    const group = await groupsModel.getGroupById(
        supabaseClient,
        groupId
    );

    if (!group) {
        throw createError('Không tìm thấy nhóm học tập', 404);
    }

    return group;
};
// Lấy danh sách nhóm
const getGroups = async (supabaseClient, userId, filters = {}) => {
    const { search, subject_id, mine } = filters;

    if (subject_id && !uuidRegex.test(subject_id)) {
        throw createError('ID môn học không hợp lệ', 400);
    }

    if (search !== undefined && typeof search !== 'string') {
        throw createError('Từ khóa tìm kiếm không hợp lệ', 400);
    }

    if (mine) {
        return await groupsModel.getMyGroups(
            supabaseClient,
            userId
        );
    }

    return await groupsModel.getAllGroups(
        supabaseClient,
        {
            search,
            subject_id
        }
    );
};
// Cập nhật thông tin nhóm
const updateGroup = async (
    supabaseClient,
    groupId,
    userId,
    groupData
) => {
    if (!uuidRegex.test(groupId)) {
        throw createError('ID nhóm không hợp lệ', 400);
    }

    if (!groupData || typeof groupData !== 'object' || Array.isArray(groupData)) {
        throw createError('Dữ liệu cập nhật không hợp lệ', 400);
    }

    const allowedFields = [
        'name',
        'description',
        'subject_id',
        'max_members',
        'learning_objectives',
        'learning_content',
        'group_rules',
        'activity_plan',
        'image_url'
    ];

    const updateData = {};

    for (const field of allowedFields) {
        if (Object.prototype.hasOwnProperty.call(groupData, field)) {
            updateData[field] = groupData[field];
        }
    }

    if (Object.keys(updateData).length === 0) {
        throw createError('Không có thông tin hợp lệ để cập nhật', 400);
    }

    // Kiểm tra quyền leader
    const isLeader = await groupsModel.isActiveLeader(
        supabaseClient,
        groupId,
        userId
    );

    if (!isLeader) {
        throw createError(
            'Chỉ trưởng nhóm mới có quyền cập nhật thông tin nhóm',
            403
        );
    }

    // Kiểm tra tên nhóm nếu có cập nhật
    if (Object.prototype.hasOwnProperty.call(updateData, 'name')) {
        if (
            typeof updateData.name !== 'string' ||
            !updateData.name.trim()
        ) {
            throw createError('Tên nhóm không được để trống', 400);
        }

        if (updateData.name.trim().length > 255) {
            throw createError('Tên nhóm không được vượt quá 255 ký tự', 400);
        }

        updateData.name = updateData.name.trim();
    }

    // Kiểm tra subject_id
    if (
        Object.prototype.hasOwnProperty.call(updateData, 'subject_id') &&
        !uuidRegex.test(updateData.subject_id)
    ) {
        throw createError('ID môn học không hợp lệ', 400);
    }

    // Kiểm tra max_members
    if (Object.prototype.hasOwnProperty.call(updateData, 'max_members')) {
        const maxMembers = updateData.max_members;

        if (!Number.isInteger(maxMembers) || maxMembers < 1) {
            throw createError(
                'Số thành viên tối đa phải là số nguyên lớn hơn 0',
                400
            );
        }


    }

    // Chuẩn hóa các trường dạng chuỗi
    const nullableFields = [
        'description',
        'learning_objectives',
        'learning_content',
        'group_rules',
        'activity_plan',
        'image_url'
    ];

    for (const field of nullableFields) {
        if (Object.prototype.hasOwnProperty.call(updateData, field)) {
            if (
                updateData[field] !== null &&
                typeof updateData[field] !== 'string'
            ) {
                throw createError(`${field} phải là chuỗi hoặc null`, 400);
            }

            if (typeof updateData[field] === 'string') {
                updateData[field] = updateData[field].trim() || null;
            }
        }
    }

    const updatedGroup = await groupsModel.updateGroup(
        supabaseClient,
        groupId,
        updateData
    );

    if (!updatedGroup) {
        throw createError('Không tìm thấy nhóm học tập', 404);
    }

    return updatedGroup;
};
module.exports = {
    createGroup,
    getGroupById,
    getGroups,
    updateGroup
};