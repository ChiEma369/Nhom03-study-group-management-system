console.log('🔥 GROUPS MODEL UPDATED');
const createGroup = async (supabaseClient, groupData) => {
    const { data, error } = await supabaseClient.rpc(
        'create_study_group',
        {
            p_name: groupData.name,
            p_subject_id: groupData.subject_id,
            p_description: groupData.description,
            p_max_members: groupData.max_members,
            p_learning_objectives: groupData.learning_objectives,
            p_learning_content: groupData.learning_content,
            p_group_rules: groupData.group_rules,
            p_activity_plan: groupData.activity_plan,
            p_image_url: groupData.image_url
        }
    );

    if (error) {
        throw error;
    }

    return data;
};
const getGroupById = async (supabaseClient, groupId) => {
    const { data, error } = await supabaseClient
        .from('study_groups')
        .select(`
            *,
            subjects (
                id,
                name
            )
        `)
        .eq('id', groupId)
        .is('deleted_at', null)
        .maybeSingle();
    console.log('========== DEBUG GET GROUP ==========');
    console.log('GROUP ID:', groupId);
    console.log('SUPABASE DATA:', data);
    console.log('SUPABASE ERROR:', error);
    if (error) {
        throw error;
    }
    return data;
};
// Lấy danh sách nhóm đang hoạt động
const getAllGroups = async (supabaseClient, filters = {}) => {
    let query = supabaseClient
        .from('study_groups')
        .select(`
            *,
            subjects (
                id,
                name
            )
        `)
        .eq('status', 'active')
        .is('deleted_at', null)
        .order('created_at', { ascending: false });

    if (filters.search) {
        const keyword = filters.search.trim();

        query = query.or(
            `name.ilike.%${keyword}%,description.ilike.%${keyword}%`
        );
    }

    if (filters.subject_id) {
        query = query.eq('subject_id', filters.subject_id);
    }

    const { data, error } = await query;

    if (error) {
        throw error;
    }

    return data;
};

// Lấy danh sách nhóm của người dùng hiện tại
const getMyGroups = async (supabaseClient, userId) => {
    // Bước 1: Lấy ID các nhóm mà người dùng đang tham gia
    const { data: memberships, error: membershipError } =
        await supabaseClient
            .from('group_members')
            .select('group_id')
            .eq('user_id', userId)
            .eq('status', 'active');

    if (membershipError) {
        throw membershipError;
    }

    const groupIds = memberships.map(item => item.group_id);

    if (groupIds.length === 0) {
        return [];
    }

    // Bước 2: Lấy thông tin các nhóm tương ứng
    const { data, error } = await supabaseClient
        .from('study_groups')
        .select(`
            *,
            subjects (
                id,
                name
            )
        `)
        .in('id', groupIds)
        .eq('status', 'active')
        .is('deleted_at', null)
        .order('created_at', { ascending: false });

    if (error) {
        throw error;
    }

    return data;
};
// Kiểm tra người dùng có phải leader đang hoạt động không
const isActiveLeader = async (supabaseClient, groupId, userId) => {
    const { data, error } = await supabaseClient
        .from('group_members')
        .select('id')
        .eq('group_id', groupId)
        .eq('user_id', userId)
        .eq('role', 'leader')
        .eq('status', 'active')
        .maybeSingle();

    if (error) {
        throw error;
    }

    return !!data;
};

// Đếm số thành viên đang hoạt động
const countActiveMembers = async (supabaseClient, groupId) => {
    const { count, error } = await supabaseClient
        .from('group_members')
        .select('id', { count: 'exact', head: true })
        .eq('group_id', groupId)
        .eq('status', 'active');

    if (error) {
        throw error;
    }

    return count ?? 0;
};

// Cập nhật thông tin nhóm
const updateGroup = async (supabaseClient, groupId, groupData) => {
    const { data, error } = await supabaseClient
        .from('study_groups')
        .update({
            ...groupData,
            updated_at: new Date().toISOString()
        })
        .eq('id', groupId)
        .is('deleted_at', null)
        .select(`
            *,
            subjects (
                id,
                name
            )
        `)
        .maybeSingle();

    if (error) {
        throw error;
    }

    return data;
};
module.exports = {
    createGroup,
    getGroupById,
    getAllGroups,
    getMyGroups,
    isActiveLeader,
    countActiveMembers,
    updateGroup
};
