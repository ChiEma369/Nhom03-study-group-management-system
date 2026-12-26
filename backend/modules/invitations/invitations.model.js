const supabase = require("../../config/supabase");

async function findGroup(groupId) {
  return supabase
    .from("study_groups")
    .select("id, name, created_by, max_members, deleted_at")
    .eq("id", groupId)
    .is("deleted_at", null)
    .maybeSingle();
}

async function findProfile(userId) {
  return supabase
    .from("profiles")
    .select("id, full_name, email")
    .eq("id", userId)
    .maybeSingle();
}

async function findMembership(groupId, userId) {
  return supabase
    .from("group_members")
    .select("id, role, status")
    .eq("group_id", groupId)
    .eq("user_id", userId)
    .maybeSingle();
}

async function findPending(groupId, inviteeId) {
  return supabase
    .from("invitations")
    .select("*")
    .eq("group_id", groupId)
    .eq("invitee_id", inviteeId)
    .eq("status", "pending")
    .maybeSingle();
}

async function create(data) {
  return supabase
    .from("invitations")
    .insert(data)
    .select("*")
    .single();
}

async function findById(id) {
  return supabase
    .from("invitations")
    .select("*")
    .eq("id", id)
    .maybeSingle();
}

async function listIncoming(userId) {
  return supabase
    .from("invitations")
    .select("*")
    .eq("invitee_id", userId)
    .order("created_at", { ascending: false });
}

async function listSent(userId) {
  return supabase
    .from("invitations")
    .select("*")
    .eq("invited_by", userId)
    .order("created_at", { ascending: false });
}

async function update(id, data) {
  return supabase
    .from("invitations")
    .update(data)
    .eq("id", id)
    .eq("status", "pending")
    .select("*")
    .maybeSingle();
}

async function countActiveMembers(groupId) {
  return supabase
    .from("group_members")
    .select("id", { count: "exact", head: true })
    .eq("group_id", groupId)
    .eq("status", "active");
}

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
      { onConflict: "group_id,user_id" }
    )
    .select("*")
    .single();
}

module.exports = {
  findGroup,
  findProfile,
  findMembership,
  findPending,
  create,
  findById,
  listIncoming,
  listSent,
  update,
  countActiveMembers,
  addMember
};