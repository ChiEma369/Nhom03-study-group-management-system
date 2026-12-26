const supabase = require('../config/supabase');

const authMiddleware = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        // Kiểm tra Authorization header
        if (!authHeader) {
            return res.status(401).json({
                success: false,
                message: 'Bạn chưa đăng nhập'
            });
        }

        // Kiểm tra định dạng Bearer Token
        const match = authHeader.match(/^Bearer\s+(\S+)$/i);

        if (!match) {
            return res.status(401).json({
                success: false,
                message: 'Token không hợp lệ'
            });
        }

        const token = match[1];

        // Tạo Supabase client gắn với access token
        const userSupabase = supabase.createUserClient(token);

        // Xác thực người dùng
        const { data, error } =
            await userSupabase.auth.getUser();

        if (error || !data.user) {
            console.error('AUTH ERROR:', error?.message);

            return res.status(401).json({
                success: false,
                message: 'Phiên đăng nhập không hợp lệ hoặc đã hết hạn'
            });
        }

        // Lưu thông tin người dùng và Supabase client
        req.user = data.user;
        req.supabase = userSupabase;

        next();

    } catch (error) {
        console.error('AUTH MIDDLEWARE ERROR:', error);

        return res.status(500).json({
            success: false,
            message: 'Lỗi xác thực người dùng'
        });
    }
};

module.exports = authMiddleware;