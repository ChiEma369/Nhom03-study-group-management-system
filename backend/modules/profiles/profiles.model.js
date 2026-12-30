const supabase = require('../../config/supabase');

// Lấy hồ sơ theo ID người dùng
const getProfileById = async (userId) => {
    const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .maybeSingle();

    if (error) {
        throw error;
    }

    return data;
};
// Cập nhật hồ sơ người dùng
const updateProfile = async (userId, profileData) => {
    const { data, error } = await supabase
        .from('profiles')
        .update({
            ...profileData,
            updated_at: new Date().toISOString()
        })
        .eq('id', userId)
        .select()
        .maybeSingle();

    if (error) {
        throw error;
    }

    return data;
};
// Lấy email theo số điện thoại
const getEmailByPhone = async (phone) => {
    const { data, error } = await supabase
        .from('profiles')
        .select('email')
        .eq('phone', phone)
        .maybeSingle();

    if (error) {
        throw error;
    }

    return data;
};
// Tạo hồ sơ người dùng
const createProfile = async (profileData) => {
    const { data, error } = await supabase
        .from('profiles')
        .insert(profileData)
        .select()
        .single();

    if (error) {
        throw error;
    }

    return data;
};
// Kiểm tra mã sinh viên hoặc số điện thoại đã tồn tại
const checkProfileExists = async (studentCode, phone) => {
    const { data, error } = await supabase
        .from('profiles')
        .select('student_code, phone')
        .or(`student_code.eq.${studentCode},phone.eq.${phone}`);

    if (error) {
        throw error;
    }

    return data;
};

module.exports = {
    getProfileById,
    updateProfile,
    getEmailByPhone,
    createProfile,
    checkProfileExists,
};