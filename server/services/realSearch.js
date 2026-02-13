const { search } = require('google-sr');

/**
 * Fetches real search results from Google.
 * @param {string} query - The search query.
 * @returns {Promise<Object>} - Consolidated results (Web, News, Videos, Images).
 */
async function getRealSearchResults(query) {
    try {
        console.log(`🔍 Fetching real data for: ${query}`);

        // Run in parallel for speed
        const [webResults, newsResults, videoResults, imageResults] = await Promise.all([
            search({ query, limit: 5 }), // Web
            search({ query, type: 'news', limit: 3 }), // News
            search({ query, type: 'videos', limit: 3 }), // Videos
            search({ query, type: 'images', limit: 5 })  // Images
        ]);

        // Enhanced Image Fallback Strategy
        let finalImages = imageResults || [];

        // If google-sr fails to get images (common due to rate limits), use Bing Thumbnail trick
        if (finalImages.length === 0) {
            console.log("⚠️ Google Images empty/blocked. Using Bing Fallback.");
            finalImages = [
                { url: `https://tse2.mm.bing.net/th?q=${encodeURIComponent(query + ' wallpaper')}&w=800&h=600&c=7&rs=1&p=0` },
                { url: `https://tse2.mm.bing.net/th?q=${encodeURIComponent(query + ' high quality')}&w=800&h=600&c=7&rs=1&p=0` },
                { url: `https://tse2.mm.bing.net/th?q=${encodeURIComponent(query + ' aesthetic')}&w=800&h=600&c=7&rs=1&p=0` },
                { url: `https://tse2.mm.bing.net/th?q=${encodeURIComponent(query + ' futuristic')}&w=800&h=600&c=7&rs=1&p=0` }
            ];
        }

        return {
            web: webResults || [],
            news: newsResults || [],
            videos: videoResults || [],
            images: finalImages
        };
    } catch (error) {
        console.error('❌ Google Search Error:', error);
        return { web: [], news: [], videos: [], images: [] }; // Fallback to empty
    }
}

module.exports = { getRealSearchResults };
