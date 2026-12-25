const express = require('express');
const cors = require('cors');

const authRoutes = require('./modules/auth/auth.routes')
const profilesRoutes = require('./modules/profiles/profiles.routes');

const app = express();

app.use(cors());
app.use(express.json());

//API Auth
app.use('/api/auth',authRoutes)
// API Profiles
app.use('/api/profiles', profilesRoutes);

module.exports = app;