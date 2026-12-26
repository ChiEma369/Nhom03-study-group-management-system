const supabase = require('../config/supabase');
// Middleware xác thực người dùng
const authMiddleware = async (req, res, next) => {
    // Lấy token từ Header Authorization
    const authHeader = req.headers.authorization;

    // Kiểm tra người dùng có gửi token hay không
    if (!authHeader) {
        return res.status(401).json({
            success: false,
            message: 'Bạn chưa đăng nhập'
        });
    }
    // Tách Access Token khỏi tiền tố Bearer
    const token = authHeader.split(' ')[1];

    // Kiểm tra token có tồn tại hay không
    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'Token không hợp lệ'
        });
    }
    // Xác minh Access Token với Supabase
    const { data, error } = await supabase.auth.getUser(token);

    // Nếu token không hợp lệ
    if (error || !data.user) {
        return res.status(401).json({
            success: false,
            message: 'Phiên đăng nhập không hợp lệ hoặc đã hết hạn'
        });
    }
    // Lưu thông tin người dùng vào Request
    req.user = data.user;

    // Cho phép request đi tiếp
    next();
};

module.exports = authMiddleware;