
const model = require("./join-requests.model");

function throwError(message, status = 400) {
  const error = new Error(message);
  error.status = status;
  throw error;
}

// Kiểm tra người dùng có quyền quản lý nhóm không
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
    throwError("Bạn không có quyền quản lý nhóm này.", 403);
  }
}

// Gửi yêu cầu tham gia nhóm
async function create(userId, groupId, message) {
  if (!groupId) {
    throwError("Vui lòng cung cấp group_id.");
  }

  const { data: group, error: groupError } =
    await model.findGroup(groupId);

  if (groupError) throw groupError;
  if (!group) throwError("Nhóm không tồn tại.", 404);

  const { data: membership, error: memberError } =
    await model.findMembership(groupId, userId);

  if (memberError) throw memberError;

  if (membership && membership.status === "active") {
    throwError("Bạn đã là thành viên của nhóm.");
  }

  const { data: existing, error: existingError } =
    await model.findPending(groupId, userId);

  if (existingError) throw existingError;

  if (existing) {
    throwError("Bạn đã gửi yêu cầu tham gia nhóm này.");
  }

  const { data, error } = await model.create({
    group_id: groupId,
    user_id: userId,
    message: message || null,
    status: "pending"
  });

  if (error) throw error;
  return data;
}

// Xem các yêu cầu của bản thân
async function getMine(userId) {
  const { data, error } = await model.findAll({
    user_id: userId
  });

  if (error) throw error;
  return data;
}

// Xem yêu cầu của một nhóm
async function getGroupRequests(groupId, userId) {
  const { data: group, error: groupError } =
    await model.findGroup(groupId);

  if (groupError) throw groupError;
  if (!group) throwError("Nhóm không tồn tại.", 404);

  await checkCanManage(userId, group);

  const { data, error } = await model.findAll({
    group_id: groupId
  });

  if (error) throw error;
  return data;
}

// Xem chi tiết một yêu cầu
async function getDetail(requestId, userId) {
  const { data: request, error } = await model.findById(requestId);

  if (error) throw error;
  if (!request) throwError("Không tìm thấy yêu cầu.", 404);

  if (request.user_id === userId) return request;

  const { data: group, error: groupError } =
    await model.findGroup(request.group_id);

  if (groupError) throw groupError;
  if (!group) throwError("Nhóm không tồn tại.", 404);

  await checkCanManage(userId, group);

  return request;
}

// Duyệt hoặc từ chối yêu cầu
async function respond(requestId, userId, decision) {
  if (!["approved", "rejected"].includes(decision)) {
    throwError("decision phải là approved hoặc rejected.");
  }

  const { data: request, error } = await model.findById(requestId);

  if (error) throw error;
  if (!request) throwError("Không tìm thấy yêu cầu.", 404);

  if (request.status !== "pending") {
    throwError("Yêu cầu này đã được xử lý.");
  }

  const { data: group, error: groupError } =
    await model.findGroup(request.group_id);

  if (groupError) throw groupError;
  if (!group) throwError("Nhóm không tồn tại.", 404);

  await checkCanManage(userId, group);

  if (decision === "approved") {
    const { count, error: countError } =
      await model.countActiveMembers(group.id);

    if (countError) throw countError;

    if (group.max_members && count >= group.max_members) {
      throwError("Nhóm đã đủ số lượng thành viên.");
    }

    const { error: addError } = await model.addMember(
      group.id,
      request.user_id
    );

    if (addError) throw addError;
  }

  const { data, error: updateError } = await model.update(
    requestId,
    {
      status: decision,
      reviewed_by: userId,
      reviewed_at: new Date().toISOString()
    }
  );

  if (updateError) throw updateError;
  if (!data) throwError("Không thể cập nhật yêu cầu.", 409);

  return data;
}

module.exports = {
  create,
  getMine,
  getGroupRequests,
  getDetail,
  respond
};
