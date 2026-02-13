const express = require('express');
const router = express.Router();
const axios = require('axios');

// Helper component to format Wikipedia API response
const formatWikiData = (wikiData) => {
    if (!wikiData) return null;
    return {
        title: wikiData.title,
        extract: wikiData.extract,
        thumbnail: wikiData.thumbnail,
        content_urls: wikiData.content_urls
    };
};

router.get('/', async (req, res) => {
    const { q } = req.query;

    if (!q) {
        return res.status(400).json({ error: 'Query parameter is required' });
    }

    try {
        // Fetch from Wikipedia Summary API
        const summaryUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(q)}`;
        const summaryResponse = await axios.get(summaryUrl);

        if (summaryResponse.data) {
            const formattedData = formatWikiData(summaryResponse.data);

            // Fetch Media (Images)
            let gallery = [];
            try {
                const mediaUrl = `https://en.wikipedia.org/api/rest_v1/page/media-list/${encodeURIComponent(q)}`;
                const mediaResponse = await axios.get(mediaUrl);
                if (mediaResponse.data && mediaResponse.data.items) {
                    // Filter for images and take top 4
                    gallery = mediaResponse.data.items
                        .filter(item => item.type === 'image' && item.srcset)
                        .slice(0, 4)
                        .map(item => ({
                            src: item.srcset[0].src, // simplified, grabbing the first size
                            caption: item.caption ? item.caption.text : ''
                        }));
                }
            } catch (mediaError) {
                console.log('Media fetch error (non-critical):', mediaError.message);
            }

            // Generate Mock Engagement Stats
            const views = Math.floor(Math.random() * (50000 - 1000) + 1000);
            const shares = Math.floor(views * 0.05);
            const liveViewers = Math.floor(Math.random() * (50 - 5) + 5);

            const enrichedData = {
                ...formattedData,
                gallery,
                stats: {
                    views: views.toLocaleString(),
                    shares: shares.toLocaleString(),
                    liveViewers,
                    trendingScore: (Math.random() * 10).toFixed(1)
                }
            };

            return res.json(enrichedData);
        } else {
            return res.status(404).json({ error: 'No results found' });
        }
    } catch (error) {
        console.error('Search error:', error.message);
        if (error.response && error.response.status === 404) {
            return res.status(404).json({ error: 'No results found on Wikipedia' });
        }
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

module.exports = router;
