
const model = require("./invitations.model");

function throwError(message, status = 400) {
  const error = new Error(message);
  error.status = status;
  throw error;
}

// Kiểm tra quyền quản lý nhóm
async function checkCanManage(userId, group) {
  if (group.created_by === userId) return;

  const { data: membership, error } = await model.findMembership(
    group.id,
    userId
  );

  if (error) throw error;

  if (
    !membership ||
    membership.status !== "active" ||
    !["owner", "admin"].includes(membership.role)
  ) {
    throwError("Bạn không có quyền gửi lời mời vào nhóm này.", 403);
  }
}

// Gửi lời mời
async function send(userId, groupId, inviteeId, message) {
  if (!groupId || !inviteeId) {
    throwError("Vui lòng cung cấp group_id và invitee_id.");
  }

  if (userId === inviteeId) {
    throwError("Bạn không thể tự gửi lời mời cho mình.");
  }

  const { data: group, error: groupError } =
    await model.findGroup(groupId);

  if (groupError) throw groupError;
  if (!group) throwError("Nhóm không tồn tại.", 404);

  await checkCanManage(userId, group);

  const { data: profile, error: profileError } =
    await model.findProfile(inviteeId);

  if (profileError) throw profileError;
  if (!profile) throwError("Không tìm thấy người được mời.", 404);

  const { data: membership, error: memberError } =
    await model.findMembership(groupId, inviteeId);

  if (memberError) throw memberError;

  if (membership && membership.status === "active") {
    throwError("Người này đã là thành viên của nhóm.");
  }

  const { data: existing, error: existingError } =
    await model.findPending(groupId, inviteeId);

  if (existingError) throw existingError;

  if (existing) {
    throwError("Đã có lời mời đang chờ xử lý cho người này.");
  }

  const { data, error } = await model.create({
    group_id: groupId,
    invitee_id: inviteeId,
    invited_by: userId,
    message: message || null,
    status: "pending"
  });

  if (error) throw error;
  return data;
}

// Danh sách lời mời nhận được
async function getIncoming(userId) {
  const { data, error } = await model.listIncoming(userId);

  if (error) throw error;
  return data;
}

// Danh sách lời mời đã gửi
async function getSent(userId) {
  const { data, error } = await model.listSent(userId);

  if (error) throw error;
  return data;
}

// Xem chi tiết lời mời
async function getDetail(invitationId, userId) {
  const { data: invitation, error } =
    await model.findById(invitationId);

  if (error) throw error;
  if (!invitation) throwError("Không tìm thấy lời mời.", 404);

  if (
    invitation.invitee_id === userId ||
    invitation.invited_by === userId
  ) {
    return invitation;
  }

  const { data: group, error: groupError } =
    await model.findGroup(invitation.group_id);

  if (groupError) throw groupError;
  if (!group) throwError("Nhóm không tồn tại.", 404);

  await checkCanManage(userId, group);

  return invitation;
}

// Chấp nhận hoặc từ chối lời mời
async function respond(invitationId, userId, decision) {
  if (!["accepted", "rejected"].includes(decision)) {
    throwError("decision phải là accepted hoặc rejected.");
  }

  const { data: invitation, error } =
    await model.findById(invitationId);

  if (error) throw error;
  if (!invitation) throwError("Không tìm thấy lời mời.", 404);

  if (invitation.invitee_id !== userId) {
    throwError("Bạn không có quyền phản hồi lời mời này.", 403);
  }

  if (invitation.status !== "pending") {
    throwError("Lời mời này đã được xử lý.");
  }

  if (decision === "accepted") {
    const { data: group, error: groupError } =
      await model.findGroup(invitation.group_id);

    if (groupError) throw groupError;
    if (!group) throwError("Nhóm không tồn tại.", 404);

    const { data: membership, error: memberError } =
      await model.findMembership(group.id, userId);

    if (memberError) throw memberError;

    if (membership && membership.status === "active") {
      throwError("Bạn đã là thành viên của nhóm.");
    }

    const { count, error: countError } =
      await model.countActiveMembers(group.id);

    if (countError) throw countError;

    if (group.max_members && count >= group.max_members) {
      throwError("Nhóm đã đủ số lượng thành viên.");
    }

    const { error: addError } = await model.addMember(
      group.id,
      userId
    );

    if (addError) throw addError;
  }

  const updateData = {
    status: decision,
    responded_at: new Date().toISOString()
  };

  if (decision === "accepted") {
    updateData.approved_by = userId;
  } else {
    updateData.rejected_by = userId;
  }

  const { data, error: updateError } =
    await model.update(invitationId, updateData);

  if (updateError) throw updateError;
  if (!data) throwError("Không thể cập nhật lời mời.", 409);

  return data;
}

module.exports = {
  send,
  getIncoming,
  getSent,
  getDetail,
  respond
};
