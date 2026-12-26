require('dotenv').config();

const { createClient } = require('@supabase/supabase-js');

// Lấy thông tin kết nối từ file .env
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_PUBLISHABLE_KEY;

// Kiểm tra cấu hình
if (!supabaseUrl || !supabaseKey) {
    throw new Error('Missing Supabase environment variables');
}

// Khởi tạo Supabase Client
const supabase = createClient(supabaseUrl, supabaseKey);

module.exports = supabase;
