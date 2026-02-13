const express = require('express');
const router = express.Router();
const { getRealSearchResults } = require('../services/realSearch');

// GET /api/real-search?q=Tesla
router.get('/', async (req, res) => {
    const query = req.query.q;
    if (!query) return res.status(400).json({ error: 'Query is required' });

    try {
        const results = await getRealSearchResults(query);
        res.json(results);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch real results' });
    }
});

module.exports = router;
