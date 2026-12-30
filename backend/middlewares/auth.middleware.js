const supabase = require('../config/supabase');

const authMiddleware = async (req, res, next) => {
    try {
        const authorization = req.headers.authorization;

        if (!authorization || !authorization.startsWith('Bearer ')) {
            return res.status(401).json({
                message: 'Vui long dang nhap'
            });
        }

        const token = authorization.split(' ')[1];

        const { data, error } = await supabase.auth.getUser(token);

        if (error || !data.user) {
            return res.status(401).json({
                message: 'Token khong hop le'
            });
        }

        req.user = data.user;
        next();

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

module.exports = authMiddleware;