const getAllSubjects = async (supabaseClient) => {
    const { data, error } = await supabaseClient
        .from('subjects')
        .select('id, name')
        .order('name', { ascending: true });

    if (error) {
        throw error;
    }

    return data;
};

module.exports = {
    getAllSubjects
};