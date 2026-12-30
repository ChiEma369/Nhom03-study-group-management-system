const supabase = require("../../config/supabase");

// 1. Tìm nhóm theo ID
async function findGroupById(groupId) {
    return await supabase
        .from("study_groups")
        .select("*")
        .eq("id", groupId)
        .maybeSingle();
}

// 2. Cập nhật trạng thái nhóm
async function updateGroupStatus(groupId, status) {
    return await supabase
        .from("study_groups")
        .update({
            status: status
        })
        .eq("id", groupId)
        .select()
        .single();
}

// 3. Xóa nhóm
async function deleteGroup(groupId) {
    return await supabase
        .from("study_groups")
        .delete()
        .eq("id", groupId)
        .select()
        .single();
}

module.exports = {
    findGroupById,
    updateGroupStatus,
    deleteGroup
};