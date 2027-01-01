const supabase = require('../../config/supabase');
const profilesService = require('../profiles/profiles.service');
const profilesModel = require('../profiles/profiles.model');

const { createClient } = require('@supabase/supabase-js');

const authClient = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SECRET_KEY,
    {
        auth: {
            persistSession: false,
            autoRefreshToken: false,
            detectSessionInUrl: false
        }
    }
);

// Đăng ký tài khoản
const register = async (fullName, studentCode, email, phone, password) => {
    // Kiểm tra mã sinh viên và số điện thoại đã tồn tại
    const existingProfiles = await profilesModel.checkProfileExists(
        studentCode,
        phone
    );

    // Kiểm tra mã sinh viên trùng
    if (existingProfiles.some(profile => profile.student_code === studentCode)) {
        throw new Error('Mã sinh viên đã được sử dụng');
    }

    // Kiểm tra số điện thoại trùng
    if (existingProfiles.some(profile => profile.phone === phone)) {
        throw new Error('Số điện thoại đã được sử dụng');
    }

    // Tạo tài khoản trên Supabase Auth
    const { data, error } = await authClient.auth.signUp({
        email,
        password
    });

    if (error) {
        throw error;
    }

    // Kiểm tra tài khoản được tạo thành công
    if (!data.user) {
        throw new Error('Không thể tạo tài khoản');
    }

    // Tạo hồ sơ tương ứng trong bảng profiles
    const profile = await profilesService.createProfile({
        id: data.user.id,
        full_name: fullName,
        student_code: studentCode,
        email: email,
        phone: phone
    });

    // Trả thông tin tài khoản và hồ sơ
    return {
        user: data.user,
        session: data.session,
        profile
    };
};
// Đăng nhập bằng email hoặc số điện thoại và mật khẩu
const login = async (account, password) => {
    let email = account;

    // Kiểm tra tài khoản có phải số điện thoại không
    const phoneRegex = /^(0|\+84)[0-9]{9}$/;
    if (phoneRegex.test(account)) {
        // Tìm email tương ứng với số điện thoại
        const profile = await profilesModel.getEmailByPhone(account);
        if (!profile) {
            throw new Error('Tài khoản không tồn tại');
        }
        email = profile.email;
    }
    // Xác thực tài khoản trên Supabase Auth
    const { data, error } = await authClient.auth.signInWithPassword({
        email,
        password
    });
    if (error) {
        throw error;
    }
    return {
        user: data.user,
        session: data.session
    };
};

module.exports = {
    register,
    login
};