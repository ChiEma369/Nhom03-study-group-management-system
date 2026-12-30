const supabase = require("../../config/supabase");

// Tìm nhóm theo ID
async function findGroupById(groupId) {
    return await supabase
        .from("study_groups")
        .select("id, name, created_by, status, max_members")
        .eq("id", groupId)
        .maybeSingle();
}

// Tìm yêu cầu theo ID
async function findRequestById(requestId) {
    return await supabase
        .from("join_requests")
        .select("*")
        .eq("id", requestId)
        .maybeSingle();
}

// Tìm yêu cầu đang chờ của một người trong nhóm
async function findPendingRequest(groupId, userId) {
    return await supabase
        .from("join_requests")
        .select("*")
        .eq("group_id", groupId)
        .eq("user_id", userId)
        .eq("status", "pending")
        .maybeSingle();
}

// Tạo yêu cầu tham gia nhóm
async function createRequest(groupId, userId, message) {
    return await supabase
        .from("join_requests")
        .insert({
            group_id: groupId,
            user_id: userId,
            message: message || null,
            status: "pending"
        })
        .select()
        .single();
}

// Lấy danh sách yêu cầu đã gửi
async function getSentRequests(userId) {
    return await supabase
        .from("join_requests")
        .select(`
            *,
            study_groups (
                id,
                name,
                status
            )
        `)
        .eq("user_id", userId)
        .order("created_at", { ascending: false });
}

// Lấy các nhóm do người dùng tạo
async function getOwnedGroups(userId) {
    return await supabase
        .from("study_groups")
        .select("id")
        .eq("created_by", userId);
}

// Lấy danh sách yêu cầu của các nhóm
async function getReceivedRequests(groupIds) {
    return await supabase
        .from("join_requests")
        .select("*")
        .in("group_id", groupIds)
        .order("created_at", { ascending: false });
}

// Tìm thành viên trong nhóm
async function findMember(groupId, userId) {
    return await supabase
        .from("group_members")
        .select("*")
        .eq("group_id", groupId)
        .eq("user_id", userId)
        .maybeSingle();
}

// Đếm số thành viên đang hoạt động
async function countActiveMembers(groupId) {
    return await supabase
        .from("group_members")
        .select("id", {
            count: "exact",
            head: true
        })
        .eq("group_id", groupId)
        .eq("status", "active");
}

// Thêm thành viên mới
async function addMember(groupId, userId) {
    return await supabase
        .from("group_members")
        .insert({
            group_id: groupId,
            user_id: userId,
            role: "member",
            status: "active"
        })
        .select()
        .single();
}

// Kích hoạt lại thành viên đã rời nhóm
async function reactivateMember(memberId) {
    return await supabase
        .from("group_members")
        .update({
            status: "active",
            role: "member",
            joined_at: new Date().toISOString(),
            left_at: null
        })
        .eq("id", memberId)
        .select()
        .single();
}

// Cập nhật trạng thái yêu cầu
async function updateRequestStatus(
    requestId,
    status,
    reviewerId
) {
    return await supabase
        .from("join_requests")
        .update({
            status,
            reviewed_by: reviewerId,
            reviewed_at: new Date().toISOString()
        })
        .eq("id", requestId)
        .eq("status", "pending")
        .select()
        .maybeSingle();
}

module.exports = {
    findGroupById,
    findRequestById,
    findPendingRequest,
    createRequest,
    getSentRequests,
    getOwnedGroups,
    getReceivedRequests,
    findMember,
    countActiveMembers,
    addMember,
    reactivateMember,
    updateRequestStatus
};