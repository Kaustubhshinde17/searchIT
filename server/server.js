require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
const mongoose = require('mongoose');
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/searchit';

mongoose.connect(MONGODB_URI)
    .then(() => console.log('✅ MongoDB Connected'))
    .catch(err => console.log('❌ MongoDB Error:', err));

// Routes
app.get('/', (req, res) => {
    res.send('SearchIT API is running');
});

// Import Routes
const searchRoutes = require('./routes/search');
const aiRoutes = require('./routes/ai');
const authRoutes = require('./routes/auth');
const realSearchRoutes = require('./routes/realSearch');

app.use('/api/search', searchRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/real-search', realSearchRoutes);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
