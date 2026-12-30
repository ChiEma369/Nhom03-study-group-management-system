const express = require('express');
const cors = require('cors');
const subjectsRoutes = require('./modules/subjects/subjects.routes');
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
// API Subjects
app.use('/api/subjects', subjectsRoutes);
// API Groups
app.use('/api/groups', groupsRoutes);

module.exports = app;