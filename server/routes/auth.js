const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const JWT_SECRET = process.env.JWT_SECRET || 'searchit_super_secret_key_change_me';

// Register
router.post('/signup', async (req, res) => {
    const { username, password } = req.body;

    try {
        let user = await User.findOne({ username });
        if (user) {
            return res.status(400).json({ error: 'User already exists' });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        user = new User({
            username,
            password: hashedPassword
        });

        await user.save();

        constpayload = {
            user: {
                id: user.id
            }
        };

        jwt.sign(payload, JWT_SECRET, { expiresIn: '30d' }, (err, token) => {
            if (err) throw err;
            res.json({ token, username: user.username });
        });

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Login
router.post('/login', async (req, res) => {
    const { username, password } = req.body;

    try {
        const user = await User.findOne({ username });
        if (!user) {
            return res.status(400).json({ error: 'Invalid Credentials' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ error: 'Invalid Credentials' });
        }

        const payload = {
            user: {
                id: user.id
            }
        };

        jwt.sign(payload, JWT_SECRET, { expiresIn: '30d' }, (err, token) => {
            if (err) throw err;
            res.json({ token, username: user.username });
        });

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Save History (Protected)
router.post('/history', async (req, res) => {
    const token = req.header('x-auth-token');
    const { query } = req.body;

    if (!token) return res.status(401).json({ error: 'No token, authorization denied' });

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        const userId = decoded.user.id;

        const user = await User.findById(userId);
        if (user) {
            // Avoid duplicates at top of list logic if desired, or just push
            user.history.unshift({ query });
            // Keep history limited to last 50 items
            if (user.history.length > 50) {
                user.history = user.history.slice(0, 50);
            }
            await user.save();
        }
        res.json(user.history);

    } catch (err) {
        console.error(err);
        res.status(401).json({ error: 'Token is not valid' });
    }
});

// Get History (Protected)
router.get('/history', async (req, res) => {
    const token = req.header('x-auth-token');

    if (!token) return res.status(401).json({ error: 'No token, authorization denied' });

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        const userId = decoded.user.id;

        const user = await User.findById(userId).select('-password');
        res.json(user.history);

    } catch (err) {
        res.status(401).json({ error: 'Token is not valid' });
    }
});

module.exports = router;
