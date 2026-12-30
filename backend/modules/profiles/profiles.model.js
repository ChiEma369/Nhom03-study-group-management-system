const supabase = require('../../config/supabase');

const searchProfiles = async (keyword) => {
    let query = supabase
        .from('profiles')
        .select('*');

    if (keyword) {
        query = query.or(
            `full_name.ilike.%${keyword}%,email.ilike.%${keyword}%,student_code.ilike.%${keyword}%`
        );
    }

    return await query;
};

const getProfileById = async (id) => {
    return await supabase
        .from('profiles')
        .select('*')
        .eq('id', id)
        .maybeSingle();
};

module.exports = {
    searchProfiles,
    getProfileById
};