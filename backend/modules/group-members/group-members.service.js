const model = require('./group-members.model');
const supabase = require('../../config/supabase');

// Kiem tra quyen truong nhom
const checkLeader = async (groupId, userId) => {
    const { data, error } = await model.getLeader(groupId);

    if (error) throw error;

    if (!data || data.user_id !== userId) {
        throw new Error('Ban khong co quyen truong nhom');
    }
};

// Xem danh sach thanh vien
const getMembers = async (groupId, userId) => {
    const { data: currentMember, error: memberError } =
        await model.getMember(groupId, userId);

    if (memberError) throw memberError;

    if (!currentMember) {
        throw new Error('Ban khong phai thanh vien nhom');
    }

    const { data, error } = await model.getMembers(groupId);

    if (error) throw error;

    const members = [];

    for (const member of data) {
        const { data: profile, error: profileError } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', member.user_id)
            .maybeSingle();

        if (profileError) throw profileError;

        members.push({
            ...member,
            profile
        });
    }

    return members;
};

// Sinh vien roi khoi nhom
const leaveGroup = async (groupId, userId) => {
    const { data: member, error } =
        await model.getMember(groupId, userId);

    if (error) throw error;

    if (!member) {
        throw new Error('Ban khong phai thanh vien nhom');
    }

    if (member.role === 'owner') {
        throw new Error('Truong nhom phai chuyen quyen truoc khi roi nhom');
    }

    const { data, error: updateError } =
        await model.leaveGroup(groupId, userId);

    if (updateError) throw updateError;

    if (!data || data.length === 0) {
        throw new Error('Roi nhom that bai');
    }

    return data[0];
};

// Truong nhom xoa thanh vien
const removeMember = async (groupId, ownerId, userId) => {
    await checkLeader(groupId, ownerId);

    if (ownerId === userId) {
        throw new Error('Truong nhom khong the tu xoa minh');
    }

    const { data: member, error } =
        await model.getMember(groupId, userId);

    if (error) throw error;

    if (!member) {
        throw new Error('Thanh vien khong ton tai');
    }

    const { data, error: deleteError } =
        await model.deleteMember(groupId, userId);

    if (deleteError) throw deleteError;

    if (!data || data.length === 0) {
        throw new Error('Xoa thanh vien that bai');
    }

    return data[0];
};

// Chuyen quyen truong nhom
const transferLeader = async (groupId, ownerId, newOwnerId) => {
    await checkLeader(groupId, ownerId);

    if (ownerId === newOwnerId) {
        throw new Error('Ban dang la truong nhom');
    }

    const { data: newOwner, error } =
        await model.getMember(groupId, newOwnerId);

    if (error) throw error;

    if (!newOwner) {
        throw new Error('Thanh vien moi khong ton tai');
    }

    // Chuyen truong nhom cu thanh thanh vien
    const { data: oldData, error: oldError } =
        await model.updateRole(groupId, ownerId, 'member');

    if (oldError || !oldData || oldData.length === 0) {
        throw oldError || new Error('Khong the cap nhat truong nhom cu');
    }

    // Chuyen thanh vien moi thanh truong nhom
    const { data, error: newError } =
        await model.updateRole(groupId, newOwnerId, 'owner');

    if (newError || !data || data.length === 0) {
        // Khoi phuc quyen truong nhom cu neu cap nhat that bai
        await model.updateRole(groupId, ownerId, 'owner');

        throw newError || new Error('Chuyen quyen that bai');
    }

    return data[0];
};

module.exports = {
    getMembers,
    leaveGroup,
    removeMember,
    transferLeader
};