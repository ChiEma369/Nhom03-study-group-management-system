
const supabase = require("../../config/supabase");

// Tìm nhóm học tập
async function findGroup(groupId) {
  return supabase
    .from("study_groups")
    .select("id, name, created_by, max_members, deleted_at")
    .eq("id", groupId)
    .is("deleted_at", null)
    .maybeSingle();
}

// Kiểm tra thành viên trong nhóm
async function findMembership(groupId, userId) {
  return supabase
    .from("group_members")
    .select("id, role, status")
    .eq("group_id", groupId)
    .eq("user_id", userId)
    .maybeSingle();
}

// Tìm yêu cầu đang chờ xử lý
async function findPending(groupId, userId) {
  return supabase
    .from("join_requests")
    .select("*")
    .eq("group_id", groupId)
    .eq("user_id", userId)
    .eq("status", "pending")
    .maybeSingle();
}

// Tìm yêu cầu theo ID
async function findById(id) {
  return supabase
    .from("join_requests")
    .select("*")
    .eq("id", id)
    .maybeSingle();
}

// Tạo yêu cầu tham gia
async function create(data) {
  return supabase
    .from("join_requests")
    .insert(data)
    .select("*")
    .single();
}

// Lấy danh sách yêu cầu
async function findAll(filters = {}) {
  let query = supabase
    .from("join_requests")
    .select("*")
    .order("created_at", { ascending: false });

  if (filters.user_id) {
    query = query.eq("user_id", filters.user_id);
  }

  if (filters.group_id) {
    query = query.eq("group_id", filters.group_id);
  }

  if (filters.status) {
    query = query.eq("status", filters.status);
  }

  return query;
}

// Cập nhật yêu cầu
async function update(id, data) {
  return supabase
    .from("join_requests")
    .update(data)
    .eq("id", id)
    .eq("status", "pending")
    .select("*")
    .maybeSingle();
}

// Đếm số thành viên đang hoạt động
async function countActiveMembers(groupId) {
  return supabase
    .from("group_members")
    .select("id", { count: "exact", head: true })
    .eq("group_id", groupId)
    .eq("status", "active");
}

// Thêm thành viên vào nhóm
async function addMember(groupId, userId) {
  return supabase
    .from("group_members")
    .upsert(
      {
        group_id: groupId,
        user_id: userId,
        role: "member",
        status: "active",
        joined_at: new Date().toISOString(),
        left_at: null
      },
      {
        onConflict: "group_id,user_id"
      }
    )
    .select("*")
    .single();
}

module.exports = {
  findGroup,
  findMembership,
  findPending,
  findById,
  create,
  findAll,
  update,
  countActiveMembers,
  addMember
};
