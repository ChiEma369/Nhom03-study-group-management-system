const express = require('express');
const cors = require('cors');

const authRoutes = require('./modules/auth/auth.routes');
const profilesRoutes = require('./modules/profiles/profiles.routes');
const joinRequestRoutes = require('./modules/join-requests/join-requests.routes');
const groupsRoutes = require('./modules/groups/groups.routes');

const app = express();

app.use(cors());
app.use(express.json());

// API Auth
app.use('/api/auth', authRoutes);

// API Profiles
app.use('/api/profiles', profilesRoutes);

// API Join Requests
app.use('/api/join-requests', joinRequestRoutes);

// API Groups
app.use('/api/groups', groupsRoutes);

module.exports = app;