const authService = require('./auth.service');

// Xử lý đăng nhập
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Kiểm tra dữ liệu đầu vào
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng nhập email và mật khẩu'
            });
        }

        // Gọi Service để đăng nhập
        const result = await authService.login(email, password);

        // Trả kết quả đăng nhập
        return res.status(200).json({
            success: true,
            message: 'Đăng nhập thành công',
            data: result
        });

    } catch (error) {
        console.error('Login error:', error.message);

        return res.status(401).json({
            success: false,
            message: 'Email hoặc mật khẩu không chính xác'
        });
    }
};
// Lấy thông tin người dùng đang đăng nhập
const getMe = async (req, res) => {
    return res.status(200).json({
        success: true,
        message: 'Lấy thông tin người dùng thành công',
        data: {
            user: req.user
        }
    });
};

module.exports = {
    login,
    getMe,
};