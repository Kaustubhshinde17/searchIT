import { motion } from 'framer-motion';
import { Globe, TrendingUp, Zap } from 'lucide-react';

const HologramWidget = ({ query, realData }) => {
    // Dynamic Trend Generation using Real Data
    // Dynamic Trend Generation using Real Data with Fallback
    let trends = realData?.web?.slice(0, 3).map(result => ({
        topic: result.title,
        url: result.url || `https://www.google.com/search?q=${encodeURIComponent(result.title)}`,
        trend: "+99%"
    })) || [];

    // Fallback if API returns nothing (Rate Limit or Error)
    if (trends.length === 0) {
        trends = [
            { topic: `${query} News`, url: `https://www.google.com/search?q=${encodeURIComponent(query + " news")}&tbm=nws`, trend: "+95%" },
            { topic: `${query} Latest`, url: `https://www.google.com/search?q=${encodeURIComponent(query + " latest updates")}`, trend: "+88%" },
            { topic: `${query} Analysis`, url: `https://www.google.com/search?q=${encodeURIComponent(query + " analysis")}`, trend: "+82%" },
        ];
    }

    return (
        <div className="h-full w-full relative overflow-hidden rounded-2xl border border-blue-500/30 bg-black/40 backdrop-blur-md flex flex-col justify-between p-6 shadow-[0_0_15px_rgba(0,255,255,0.1)] group">

            {/* Holographic Background Grid */}
            <div className="absolute inset-0 z-0 opacity-20"
                style={{
                    backgroundImage: 'linear-gradient(0deg, transparent 24%, rgba(0, 255, 255, .3) 25%, rgba(0, 255, 255, .3) 26%, transparent 27%, transparent 74%, rgba(0, 255, 255, .3) 75%, rgba(0, 255, 255, .3) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(0, 255, 255, .3) 25%, rgba(0, 255, 255, .3) 26%, transparent 27%, transparent 74%, rgba(0, 255, 255, .3) 75%, rgba(0, 255, 255, .3) 76%, transparent 77%, transparent)',
                    backgroundSize: '30px 30px'
                }}
            />

            {/* Glowing Orb Animation */}
            <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl z-0"
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 4, repeat: Infinity }}
            />

            <div className="relative z-10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Globe className="w-5 h-5 text-cyan-400 animate-pulse" />
                    <h3 className="text-sm font-bold text-cyan-100 tracking-wider">GLOBAL FEED</h3>
                </div>
                <div className="flex items-center gap-1 text-[10px] text-cyan-400/70 bg-cyan-950/50 px-2 py-1 rounded border border-cyan-500/20">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                    LIVE
                </div>
            </div>

            <div className="relative z-10 grid gap-3 mt-4">
                {trends.map((item, i) => (
                    <a
                        key={i}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-3 rounded-lg bg-gradient-to-r from-cyan-900/40 to-transparent border-l-2 border-cyan-500 hover:bg-cyan-900/60 transition-colors cursor-pointer group/item text-decoration-none"
                    >
                        <span className="text-sm font-medium text-gray-200 group-hover/item:text-cyan-200 transition-colors truncate">{item.topic}</span>
                        <div className="flex items-center gap-1 text-xs text-green-400">
                            <TrendingUp className="w-3 h-3" />
                            {item.trend}
                        </div>
                    </a>
                ))}
            </div>

            <div className="relative z-10 mt-4 pt-4 border-t border-cyan-500/20 flex items-center justify-between text-xs text-cyan-400/60">
                <span>System Status: Online</span>
                <Zap className="w-3 h-3" />
            </div>
        </div>
    );
};

export default HologramWidget;
