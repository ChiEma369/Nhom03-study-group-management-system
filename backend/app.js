const express = require('express');
const cors = require('cors');

const app = express();

const profileRoutes = require('./modules/profiles/profiles.routes');
const groupRoutes = require('./modules/group-members/group-members.routes');

app.use(cors());
app.use(express.json());

app.use('/api/profiles', profileRoutes);
app.use('/api/groups', groupRoutes);

app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Study Group Management API is running'
    });
});

app.use((req, res) => {
    res.status(404).json({
        message: 'API khong ton tai'
    });
});

module.exports = app;