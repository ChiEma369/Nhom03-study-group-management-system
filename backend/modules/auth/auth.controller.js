const authService = require('./auth.service');
// Xử lý đăng ký
const register = async (req, res) => {
    try {
        const { full_name, student_code, email, phone, password } = req.body;

        // Kiểm tra dữ liệu bắt buộc
        if (!full_name || !student_code || !email || !phone || !password) {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng nhập đầy đủ thông tin'
            });
        }

        // Kiểm tra định dạng email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                message: 'Email không đúng định dạng'
            });
        }
        // Kiểm tra định dạng số điện thoại Việt Nam
        const phoneRegex = /^(0|\+84)[0-9]{9}$/;

        if (!phoneRegex.test(phone)) {
            return res.status(400).json({
                success: false,
                message: 'Số điện thoại không đúng định dạng'
            });
        }
        // Kiểm tra độ dài mật khẩu
        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: 'Mật khẩu phải có ít nhất 8 ký tự'
            });
        }

        // Gọi Service để đăng ký
        const result = await authService.register(
            full_name,
            student_code,
            email,
            phone,
            password
        );

        return res.status(201).json({
            success: true,
            message: 'Đăng ký tài khoản thành công',
            data: result
        });

    } catch (error) {
        console.error('Register error:', error.message);

        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
};
// Xử lý đăng nhập
const login = async (req, res) => {
    try {
        const { account, password } = req.body;

        // Kiểm tra dữ liệu đầu vào
        if (!account || !password) {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng nhập email hoặc số điện thoại và mật khẩu'
            });
        }

        // Kiểm tra định dạng tài khoản
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^(0|\+84)[0-9]{9}$/;

        if (!emailRegex.test(account) && !phoneRegex.test(account)) {
            return res.status(400).json({
                success: false,
                message: 'Email hoặc số điện thoại không đúng định dạng'
            });
        }

        // Gọi Service để đăng nhập
        const result = await authService.login(account, password);

        return res.status(200).json({
            success: true,
            message: 'Đăng nhập thành công',
            data: result
        });

    } catch (error) {
        console.error('Login error:', error.message);

        return res.status(401).json({
            success: false,
            message: 'Email hoặc số điện thoại hoặc mật khẩu không chính xác'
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
    register,
    login,
    getMe,
};