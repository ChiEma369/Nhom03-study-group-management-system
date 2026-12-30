const supabase = require('../../config/supabase');

// Lay danh sach thanh vien
const getMembers = async (groupId) => {
    return await supabase
        .from('group_members')
        .select('*')
        .eq('group_id', groupId)
        .eq('status', 'active');
};

// Lay mot thanh vien
const getMember = async (groupId, userId) => {
    return await supabase
        .from('group_members')
        .select('*')
        .eq('group_id', groupId)
        .eq('user_id', userId)
        .eq('status', 'active')
        .maybeSingle();
};

// Lay truong nhom
const getLeader = async (groupId) => {
    return await supabase
        .from('group_members')
        .select('*')
        .eq('group_id', groupId)
        .eq('role', 'owner')
        .eq('status', 'active')
        .maybeSingle();
};

// Roi khoi nhom
const leaveGroup = async (groupId, userId) => {
    return await supabase
        .from('group_members')
        .update({
            status: 'left',
            left_at: new Date().toISOString()
        })
        .eq('group_id', groupId)
        .eq('user_id', userId)
        .eq('status', 'active')
        .select();
};

// Xoa thanh vien
const deleteMember = async (groupId, userId) => {
    return await supabase
        .from('group_members')
        .delete()
        .eq('group_id', groupId)
        .eq('user_id', userId)
        .eq('status', 'active')
        .select();
};

// Cap nhat vai tro
const updateRole = async (groupId, userId, role) => {
    return await supabase
        .from('group_members')
        .update({ role })
        .eq('group_id', groupId)
        .eq('user_id', userId)
        .eq('status', 'active')
        .select();
};

module.exports = {
    getMembers,
    getMember,
    getLeader,
    leaveGroup,
    deleteMember,
    updateRole
};