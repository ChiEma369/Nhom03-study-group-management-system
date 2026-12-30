# Backend source inspection


## backend\app.js

```javascript
const express = require('express');
const cors = require('cors');

const authRoutes = require('./modules/auth/auth.routes')
const profilesRoutes = require('./modules/profiles/profiles.routes');
const groupsRoutes = require('./modules/groups/groups.routes');
console.log('GROUPS ROUTER:', typeof groupsRoutes);
console.log('GROUPS ROUTER LOADED');
const app = express();

app.use(cors());
app.use(express.json());

//API Auth
app.use('/api/auth', authRoutes)
// API Profiles
app.use('/api/profiles', profilesRoutes);

// API Groups
app.use('/api/groups', groupsRoutes);

module.exports = app;
```

## backend\server.js

```javascript
require('dotenv').config();

const app = require('./app');

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});

```

## backend\config\supabase.js

```javascript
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

// Kiá»ƒm tra cáº¥u hÃ¬nh
if (!supabaseUrl || !supabaseKey) {
    throw new Error('Missing Supabase environment variables');
}

// Khá»Ÿi táº¡o Supabase Client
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

```

## backend\middlewares\auth.middleware.js

```javascript
const supabase = require('../config/supabase');

const authMiddleware = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        // Kiá»ƒm tra Authorization header
        if (!authHeader) {
            return res.status(401).json({
                success: false,
                message: 'Báº¡n chÆ°a Ä‘Äƒng nháº­p'
            });
        }

        // Kiá»ƒm tra Ä‘á»‹nh dáº¡ng Bearer Token
        const match = authHeader.match(/^Bearer\s+(\S+)$/i);

        if (!match) {
            return res.status(401).json({
                success: false,
                message: 'Token khÃ´ng há»£p lá»‡'
            });
        }

        const token = match[1];

        // Táº¡o Supabase client gáº¯n vá»›i access token
        const userSupabase = supabase.createUserClient(token);

        // XÃ¡c thá»±c ngÆ°á»i dÃ¹ng
        const { data, error } =
            await userSupabase.auth.getUser();

        if (error || !data.user) {
            console.error('AUTH ERROR:', error?.message);

            return res.status(401).json({
                success: false,
                message: 'PhiÃªn Ä‘Äƒng nháº­p khÃ´ng há»£p lá»‡ hoáº·c Ä‘Ã£ háº¿t háº¡n'
            });
        }

        // LÆ°u thÃ´ng tin ngÆ°á»i dÃ¹ng vÃ  Supabase client
        req.user = data.user;
        req.supabase = userSupabase;

        next();

    } catch (error) {
        console.error('AUTH MIDDLEWARE ERROR:', error);

        return res.status(500).json({
            success: false,
            message: 'Lá»—i xÃ¡c thá»±c ngÆ°á»i dÃ¹ng'
        });
    }
};

module.exports = authMiddleware;
```

## backend\middlewares\role.middleware.js

```javascript
```

## backend\package.json

```javascript
{
  "name": "backend",
  "version": "1.0.0",
  "description": "",
  "main": "app.js",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1",
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "type": "commonjs",
  "devDependencies": {
    "nodemon": "^3.1.14"
  },
  "dependencies": {
    "@supabase/supabase-js": "^2.121.0",
    "cors": "^2.8.6",
    "dotenv": "^18.0.10",
    "express": "^5.3.0"
  }
}
```

## backend\modules\auth\auth.controller.js

```javascript
const authService = require('./auth.service');
// Xá»­ lÃ½ Ä‘Äƒng kÃ½
const register = async (req, res) => {
    try {
        const { full_name, student_code, email, phone, password } = req.body;

        // Kiá»ƒm tra dá»¯ liá»‡u báº¯t buá»™c
        if (!full_name || !student_code || !email || !phone || !password) {
            return res.status(400).json({
                success: false,
                message: 'Vui lÃ²ng nháº­p Ä‘áº§y Ä‘á»§ thÃ´ng tin'
            });
        }

        // Kiá»ƒm tra Ä‘á»‹nh dáº¡ng email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                message: 'Email khÃ´ng Ä‘Ãºng Ä‘á»‹nh dáº¡ng'
            });
        }
        // Kiá»ƒm tra Ä‘á»‹nh dáº¡ng sá»‘ Ä‘iá»‡n thoáº¡i Viá»‡t Nam
        const phoneRegex = /^(0|\+84)[0-9]{9}$/;

        if (!phoneRegex.test(phone)) {
            return res.status(400).json({
                success: false,
                message: 'Sá»‘ Ä‘iá»‡n thoáº¡i khÃ´ng Ä‘Ãºng Ä‘á»‹nh dáº¡ng'
            });
        }
        // Kiá»ƒm tra Ä‘á»™ dÃ i máº­t kháº©u
        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: 'Máº­t kháº©u pháº£i cÃ³ Ã­t nháº¥t 8 kÃ½ tá»±'
            });
        }

        // Gá»i Service Ä‘á»ƒ Ä‘Äƒng kÃ½
        const result = await authService.register(
            full_name,
            student_code,
            email,
            phone,
            password
        );

        return res.status(201).json({
            success: true,
            message: 'ÄÄƒng kÃ½ tÃ i khoáº£n thÃ nh cÃ´ng',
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
// Xá»­ lÃ½ Ä‘Äƒng nháº­p
const login = async (req, res) => {
    try {
        const { account, password } = req.body;

        // Kiá»ƒm tra dá»¯ liá»‡u Ä‘áº§u vÃ o
        if (!account || !password) {
            return res.status(400).json({
                success: false,
                message: 'Vui lÃ²ng nháº­p email hoáº·c sá»‘ Ä‘iá»‡n thoáº¡i vÃ  máº­t kháº©u'
            });
        }

        // Kiá»ƒm tra Ä‘á»‹nh dáº¡ng tÃ i khoáº£n
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^(0|\+84)[0-9]{9}$/;

        if (!emailRegex.test(account) && !phoneRegex.test(account)) {
            return res.status(400).json({
                success: false,
                message: 'Email hoáº·c sá»‘ Ä‘iá»‡n thoáº¡i khÃ´ng Ä‘Ãºng Ä‘á»‹nh dáº¡ng'
            });
        }

        // Gá»i Service Ä‘á»ƒ Ä‘Äƒng nháº­p
        const result = await authService.login(account, password);

        return res.status(200).json({
            success: true,
            message: 'ÄÄƒng nháº­p thÃ nh cÃ´ng',
            data: result
        });

    } catch (error) {
        console.error('Login error:', error.message);

        return res.status(401).json({
            success: false,
            message: 'Email hoáº·c sá»‘ Ä‘iá»‡n thoáº¡i hoáº·c máº­t kháº©u khÃ´ng chÃ­nh xÃ¡c'
        });
    }
};
// Láº¥y thÃ´ng tin ngÆ°á»i dÃ¹ng Ä‘ang Ä‘Äƒng nháº­p
const getMe = async (req, res) => {
    return res.status(200).json({
        success: true,
        message: 'Láº¥y thÃ´ng tin ngÆ°á»i dÃ¹ng thÃ nh cÃ´ng',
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
```

## backend\modules\auth\auth.routes.js

```javascript
const express = require('express');
const authController = require('./auth.controller');
const authMiddleware = require('../../middlewares/auth.middleware');

const router = express.Router();
//API ÄÄƒng kÃ½
router.post('/register',authController.register)
// API Ä‘Äƒng nháº­p
router.post('/login', authController.login);
// API láº¥y thÃ´ng tin ngÆ°á»i dÃ¹ng Ä‘ang Ä‘Äƒng nháº­p
router.get('/me', authMiddleware, authController.getMe);

module.exports = router;
```

## backend\modules\auth\auth.service.js

```javascript
const supabase = require('../../config/supabase');
const profilesService = require('../profiles/profiles.service');
const profilesModel = require('../profiles/profiles.model');

// ÄÄƒng kÃ½ tÃ i khoáº£n
const register = async (fullName, studentCode, email, phone, password) => {

    // Kiá»ƒm tra mÃ£ sinh viÃªn vÃ  sá»‘ Ä‘iá»‡n thoáº¡i Ä‘Ã£ tá»“n táº¡i
    const existingProfiles = await profilesModel.checkProfileExists(
        studentCode,
        phone
    );

    // Kiá»ƒm tra mÃ£ sinh viÃªn trÃ¹ng
    if (existingProfiles.some(profile => profile.student_code === studentCode)) {
        throw new Error('MÃ£ sinh viÃªn Ä‘Ã£ Ä‘Æ°á»£c sá»­ dá»¥ng');
    }

    // Kiá»ƒm tra sá»‘ Ä‘iá»‡n thoáº¡i trÃ¹ng
    if (existingProfiles.some(profile => profile.phone === phone)) {
        throw new Error('Sá»‘ Ä‘iá»‡n thoáº¡i Ä‘Ã£ Ä‘Æ°á»£c sá»­ dá»¥ng');
    }

    // Táº¡o tÃ i khoáº£n trÃªn Supabase Auth
    const { data, error } = await supabase.auth.signUp({
        email,
        password
    });

    if (error) {
        throw error;
    }

    // Kiá»ƒm tra tÃ i khoáº£n Ä‘Æ°á»£c táº¡o thÃ nh cÃ´ng
    if (!data.user) {
        throw new Error('KhÃ´ng thá»ƒ táº¡o tÃ i khoáº£n');
    }

    // Táº¡o há»“ sÆ¡ tÆ°Æ¡ng á»©ng trong báº£ng profiles
    const profile = await profilesService.createProfile({
        id: data.user.id,
        full_name: fullName,
        student_code: studentCode,
        email: email,
        phone: phone
    });

    // Tráº£ thÃ´ng tin tÃ i khoáº£n vÃ  há»“ sÆ¡
    return {
        user: data.user,
        session: data.session,
        profile
    };
};
// ÄÄƒng nháº­p báº±ng email hoáº·c sá»‘ Ä‘iá»‡n thoáº¡i vÃ  máº­t kháº©u
const login = async (account, password) => {
    let email = account;

    // Kiá»ƒm tra tÃ i khoáº£n cÃ³ pháº£i sá»‘ Ä‘iá»‡n thoáº¡i khÃ´ng
    const phoneRegex = /^(0|\+84)[0-9]{9}$/;
    if (phoneRegex.test(account)) {
        // TÃ¬m email tÆ°Æ¡ng á»©ng vá»›i sá»‘ Ä‘iá»‡n thoáº¡i
        const profile = await profilesModel.getEmailByPhone(account);
        if (!profile) {
            throw new Error('TÃ i khoáº£n khÃ´ng tá»“n táº¡i');
        }
        email = profile.email;
    }
    // XÃ¡c thá»±c tÃ i khoáº£n trÃªn Supabase Auth
    const { data, error } = await supabase.auth.signInWithPassword({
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
```

## backend\modules\group-members\group-members.controller.js

```javascript
```

## backend\modules\group-members\group-members.model.js

```javascript
```

## backend\modules\group-members\group-members.routes.js

```javascript
```

## backend\modules\group-members\group-members.service.js

```javascript
```

## backend\modules\groups\groups.controller.js

```javascript
const groupsService = require('./groups.service');

console.log('SERVICE PATH:', require.resolve('./groups.service'));
console.log('SERVICE OBJECT:', groupsService);
console.log('CREATE GROUP TYPE:', typeof groupsService.createGroup);
const createGroup = async (req, res) => {
    try {
        const group = await groupsService.createGroup(
            req.supabase,
            req.body
        );

        return res.status(201).json({
            success: true,
            message: 'Táº¡o nhÃ³m há»c táº­p thÃ nh cÃ´ng',
            data: group
        });

    } catch (error) {
        console.error('Create group error:', error);

        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.statusCode
                ? error.message
                : 'KhÃ´ng thá»ƒ táº¡o nhÃ³m há»c táº­p'
        });
    }
};

exports.createGroup = createGroup;
```

## backend\modules\groups\groups.model.js

```javascript
const createGroup = async (supabaseClient, groupData) => {
    const { data, error } = await supabaseClient.rpc(
        'create_study_group',
        {
            p_name: groupData.name,
            p_subject_id: groupData.subject_id,
            p_description: groupData.description,
            p_max_members: groupData.max_members,
            p_learning_objectives: groupData.learning_objectives,
            p_learning_content: groupData.learning_content,
            p_group_rules: groupData.group_rules,
            p_activity_plan: groupData.activity_plan,
            p_image_url: groupData.image_url
        }
    );

    if (error) {
        throw error;
    }

    return data;
};

module.exports = { createGroup };

```

## backend\modules\groups\groups.routes.js

```javascript
const express = require('express');
const router = express.Router();

const groupsController = require('./groups.controller');
const authMiddleware = require('../../middlewares/auth.middleware');

// POST /api/groups
console.log('authMiddleware:', typeof authMiddleware);
console.log('createGroup:', typeof groupsController.createGroup);
router.post('/', authMiddleware, groupsController.createGroup);

module.exports = router;
```

## backend\modules\groups\groups.service.js

```javascript
const groupsModel = require('./groups.model');
console.log('GROUPS SERVICE FILE IS LOADED');
const createGroup = async (supabaseClient, groupData) => {
    const {
        name,
        description,
        subject_id,
        max_members,
        learning_objectives,
        learning_content,
        group_rules,
        activity_plan,
        image_url
    } = groupData;

    // Kiá»ƒm tra tÃªn nhÃ³m
    if (!name || typeof name !== 'string' || !name.trim()) {
        const error = new Error('TÃªn nhÃ³m khÃ´ng Ä‘Æ°á»£c Ä‘á»ƒ trá»‘ng');
        error.statusCode = 400;
        throw error;
    }

    if (name.trim().length > 255) {
        const error = new Error('TÃªn nhÃ³m khÃ´ng Ä‘Æ°á»£c vÆ°á»£t quÃ¡ 255 kÃ½ tá»±');
        error.statusCode = 400;
        throw error;
    }

    // Kiá»ƒm tra mÃ´n há»c
    const uuidRegex =
        /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

    if (!subject_id || !uuidRegex.test(subject_id)) {
        const error = new Error('ID mÃ´n há»c khÃ´ng há»£p lá»‡');
        error.statusCode = 400;
        throw error;
    }

    // Kiá»ƒm tra sá»‘ lÆ°á»£ng thÃ nh viÃªn tá»‘i Ä‘a
    const memberLimit = max_members ?? 10;

    if (!Number.isInteger(memberLimit) || memberLimit < 1) {
        const error = new Error('Sá»‘ thÃ nh viÃªn tá»‘i Ä‘a pháº£i lÃ  sá»‘ nguyÃªn lá»›n hÆ¡n 0');
        error.statusCode = 400;
        throw error;
    }

    // Chuáº©n hÃ³a dá»¯ liá»‡u trÆ°á»›c khi lÆ°u
    const data = {
        name: name.trim(),
        description: description || null,
        subject_id,
        max_members: memberLimit,
        learning_objectives: learning_objectives || null,
        learning_content: learning_content || null,
        group_rules: group_rules || null,
        activity_plan: activity_plan || null,
        image_url: image_url || null
    };

    return await groupsModel.createGroup(supabaseClient, data);
};

module.exports = {
    createGroup
};

```

## backend\modules\join-requests\join-requests.controller.js

```javascript
```

## backend\modules\join-requests\join-requests.model.js

```javascript
```

## backend\modules\join-requests\join-requests.routes.js

```javascript
```

## backend\modules\join-requests\join-requests.service.js

```javascript
```

## backend\modules\profiles\profiles.controller.js

```javascript
const profilesService = require('./profiles.service');

// Láº¥y há»“ sÆ¡ cÃ¡ nhÃ¢n
const getMyProfile = async (req, res) => {
    try {
        const userId = req.user.id;

        const profile = await profilesService.getMyProfile(userId);

        return res.status(200).json({
            success: true,
            message: 'Láº¥y há»“ sÆ¡ cÃ¡ nhÃ¢n thÃ nh cÃ´ng',
            data: profile
        });

    } catch (error) {
        console.error('Get profile error:', error.message);

        return res.status(404).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getMyProfile
};
```

## backend\modules\profiles\profiles.model.js

```javascript
const supabase = require('../../config/supabase');

// Láº¥y há»“ sÆ¡ theo ID ngÆ°á»i dÃ¹ng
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
// Láº¥y email theo sá»‘ Ä‘iá»‡n thoáº¡i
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
// Táº¡o há»“ sÆ¡ ngÆ°á»i dÃ¹ng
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
// Kiá»ƒm tra mÃ£ sinh viÃªn hoáº·c sá»‘ Ä‘iá»‡n thoáº¡i Ä‘Ã£ tá»“n táº¡i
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
    getEmailByPhone,
    createProfile,
    checkProfileExists,
};
```

## backend\modules\profiles\profiles.routes.js

```javascript
const express = require('express');
const profilesController = require('./profiles.controller');
const authMiddleware = require('../../middlewares/auth.middleware');

const router = express.Router();

// API láº¥y há»“ sÆ¡ cÃ¡ nhÃ¢n
router.get('/me', authMiddleware, profilesController.getMyProfile);

module.exports = router;
```

## backend\modules\profiles\profiles.service.js

```javascript
const profilesModel = require('./profiles.model');

// Láº¥y há»“ sÆ¡ cÃ¡ nhÃ¢n
const getMyProfile = async (userId) => {
    const profile = await profilesModel.getProfileById(userId);

    if (!profile) {
        throw new Error('KhÃ´ng tÃ¬m tháº¥y há»“ sÆ¡ ngÆ°á»i dÃ¹ng');
    }

    return profile;
};

// Táº¡o há»“ sÆ¡ ngÆ°á»i dÃ¹ng
const createProfile = async (profileData) => {
    return await profilesModel.createProfile(profileData);
};

module.exports = {
    getMyProfile,
    createProfile
};
```

## backend\modules\subjects\subjects.controller.js

```javascript
```

## backend\modules\subjects\subjects.model.js

```javascript
```

## backend\modules\subjects\subjects.routes.js

```javascript
```

## backend\modules\subjects\subjects.service.js

```javascript
```
