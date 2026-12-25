const supabase = require('../../config/supabase');

// Đăng nhập bằng email và mật khẩu
const login = async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
    });

    // Nếu Supabase trả về lỗi
    if (error) {
        throw error;
    }

    // Trả thông tin người dùng và phiên đăng nhập
    return {
        user: data.user,
        session: data.session
    };
};

module.exports = {
    login
};