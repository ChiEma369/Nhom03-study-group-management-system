const path = require('path');
const dotenv = require('dotenv');

const envPath = path.resolve(__dirname, '../.env');

const result = dotenv.config({ path: envPath });

console.log('ENV PATH:', envPath);
console.log('ENV ERROR:', result.error);
console.log('SUPABASE_URL:', !!process.env.SUPABASE_URL);
console.log(
    'SUPABASE_PUBLISHABLE_KEY:',
    !!process.env.SUPABASE_PUBLISHABLE_KEY
); require('dotenv').config({
    path: path.resolve(__dirname, '../.env')
});

const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_PUBLISHABLE_KEY;

// Kiểm tra cấu hình
if (!supabaseUrl || !supabaseKey) {
    throw new Error('Missing Supabase environment variables');
}

// Khởi tạo Supabase Client
const supabase = createClient(supabaseUrl, supabaseKey);

supabase.createUserClient = (token) => {
    return createClient(supabaseUrl, supabaseKey, {
        global: {
            headers: {
                Authorization: `Bearer ${token}`
            }
        },
        auth: {
            persistSession: false,
            autoRefreshToken: false,
            detectSessionInUrl: false
        }
    });
};

module.exports = supabase;
