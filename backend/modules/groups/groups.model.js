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

module.exports = { createGroup };
