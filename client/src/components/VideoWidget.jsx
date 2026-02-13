import { motion } from 'framer-motion';
import { PlayCircle, Youtube } from 'lucide-react';

const VideoWidget = ({ query, realData }) => {
    // Strictly Relevant Videos
    const topic = query || "Trending";

    // Use Real Data if available, fallback to mock (or empty)
    const videos = realData?.videos || [];

    // If no real data yet, show loading skeleton or nothing? 
    // For now, if empty, we might want to just return null or show a skeleton.
    // But let's keep the structure consistent.

    // Helper to get a smart thumbnail
    const getThumbnail = (video) => {
        // 1. Use provided thumbnail if available
        if (video.thumbnail_url) return video.thumbnail_url;

        // 2. Try to extract YouTube ID from URL
        try {
            const urlObj = new URL(video.url);
            const videoId = urlObj.searchParams.get("v");
            if (videoId) return `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`;
        } catch (e) {
            // ignore invalid urls
        }

        // 3. Fallback to Bing Image Search for a "Video Thumbnail" lookalike
        // using the specific video title or just the query
        const term = video.title || query;
        return `https://tse2.mm.bing.net/th?q=${encodeURIComponent(term + ' youtube thumbnail')}&w=320&h=180&c=7&rs=1&p=0`;
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="h-full bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-md shadow-xl overflow-y-auto"
        >
            <div className="flex items-center gap-2 mb-4">
                <Youtube className="w-5 h-5 text-red-500" />
                <h3 className="text-lg font-bold text-white">
                    Watch & Learn
                </h3>
            </div>

            <div className="space-y-4">
                {(videos.length > 0 ? videos : [
                    // Fallback Videos
                    { title: `Watch: ${query} Official Trailer`, url: `https://www.youtube.com/results?search_query=${encodeURIComponent(query + " official trailer")}`, thumbnail_url: null, duration: "Preview" },
                    { title: `${query} - Full Explanation`, url: `https://www.youtube.com/results?search_query=${encodeURIComponent(query + " explained")}`, thumbnail_url: null, duration: "10:00" },
                    { title: `Top 10 Facts About ${query}`, url: `https://www.youtube.com/results?search_query=${encodeURIComponent(query + " top 10 facts")}`, thumbnail_url: null, duration: "08:45" }
                ]).map((video, index) => (
                    <a
                        key={index}
                        href={video.url || `https://www.youtube.com/results?search_query=${encodeURIComponent(video.title)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block group cursor-pointer"
                    >
                        <div className="relative aspect-video rounded-xl bg-black/40 overflow-hidden border border-white/5 mb-2">
                            {/* Smart Thumbnail */}
                            <div className="absolute inset-0 group-hover:scale-105 transition-transform duration-500">
                                <img
                                    src={getThumbnail(video)}
                                    alt={video.title}
                                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                                    onError={(e) => { e.target.style.display = 'none'; }} // Hide if even fallback fails
                                />
                            </div>

                            {/* Play Overlay */}
                            <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-transparent transition-colors">
                                <PlayCircle className="w-10 h-10 text-white/90 group-hover:text-red-500 transition-colors drop-shadow-lg" />
                            </div>

                            <span className="absolute bottom-2 right-2 bg-black/80 text-[10px] px-1.5 py-0.5 rounded text-white font-mono backdrop-blur-sm">
                                {video.duration || '00:00'}
                            </span>
                        </div>
                        <div>
                            <h4 className="text-sm font-medium text-gray-200 group-hover:text-white line-clamp-2 transition-colors">
                                {video.title}
                            </h4>
                            <p className="text-xs text-gray-500 mt-1">{video.uploadedAt || "YouTube"} • {video.views || 'Recommended'}</p>
                        </div>
                    </a>
                ))}
            </div>

            <button
                onClick={() => window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`, '_blank')}
                className="w-full mt-4 py-2 text-xs font-semibold text-gray-400 hover:text-white border-t border-white/5 transition-colors"
            >
                View more on YouTube
            </button>
        </motion.div>
    );
};

export default VideoWidget;
