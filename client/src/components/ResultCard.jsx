import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import { Share2, Heart, Eye, TrendingUp, Users } from 'lucide-react';

const ResultCard = ({ data }) => {
    if (!data) return null;

    return (
        <div className="space-y-8">
            {/* Main Result Card */}
            <Tilt tiltMaxAngleX={2} tiltMaxAngleY={2} scale={1.01} transitionSpeed={2000}>
                <motion.div
                    initial={{ opacity: 0, y: 50, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ type: "spring", stiffness: 100, damping: 20 }}
                    className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-2xl shadow-2xl relative overflow-hidden group"
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                    {/* Live Stats Badge */}
                    {data.stats && (
                        <div className="absolute top-6 right-6 flex gap-3">
                            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/20 border border-red-500/30 text-red-300 text-xs font-bold animate-pulse">
                                <Users className="w-3 h-3" />
                                {data.stats.liveViewers} reading now
                            </div>
                            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 text-xs font-bold">
                                <TrendingUp className="w-3 h-3" />
                                Score: {data.stats.trendingScore}
                            </div>
                        </div>
                    )}

                    <div className="flex flex-col xl:flex-row gap-6 relative z-10 mt-6 md:mt-0">
                        {data.thumbnail && (
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.2 }}
                                className="flex-shrink-0"
                            >
                                <img
                                    src={data.thumbnail.source}
                                    alt={data.title}
                                    className="w-full xl:w-48 h-48 object-cover rounded-2xl shadow-2xl ring-1 ring-white/10 group-hover:ring-cyan-400/50 transition-all duration-500"
                                />
                            </motion.div>
                        )}
                        <div className="flex-1 space-y-6">
                            <motion.h2
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 drop-shadow-lg"
                            >
                                {data.title}
                            </motion.h2>

                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.35 }}
                                className="flex items-center gap-6 text-sm text-gray-400 font-medium"
                            >
                                <span className="flex items-center gap-2"><Eye className="w-4 h-4 text-blue-400" /> {data.stats?.views || '12k'} Views</span>
                                <span className="flex items-center gap-2"><Share2 className="w-4 h-4 text-green-400" /> {data.stats?.shares || '450'} Shares</span>
                            </motion.div>

                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.4 }}
                                className="text-gray-200 leading-relaxed text-lg font-light tracking-wide"
                            >
                                {data.extract}
                            </motion.p>

                            <div className="flex flex-wrap gap-4 pt-2">
                                {data.content_urls && (
                                    <motion.a
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: 0.5 }}
                                        href={data.content_urls.desktop.page}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-medium transition-all group/link border border-white/5 hover:border-cyan-400/30"
                                    >
                                        Read full article
                                        <span className="group-hover/link:translate-x-1 transition-transform">&rarr;</span>
                                    </motion.a>
                                )}
                                <button className="p-3 rounded-full bg-white/5 hover:bg-white/10 text-pink-400 hover:text-pink-300 transition-colors border border-white/5 hover:border-pink-500/30">
                                    <Heart className="w-5 h-5" />
                                </button>
                                <button className="p-3 rounded-full bg-white/5 hover:bg-white/10 text-cyan-400 hover:text-cyan-300 transition-colors border border-white/5 hover:border-cyan-500/30">
                                    <Share2 className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </Tilt>

            {/* Media Gallery */}
            {data.gallery && data.gallery.length > 0 && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                >
                    <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400 mb-6">Visual Gallery</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {data.gallery.map((img, idx) => (
                            <motion.div
                                key={idx}
                                whileHover={{ scale: 1.05, rotate: 2 }}
                                className="relative aspect-square rounded-2xl overflow-hidden border border-white/10 shadow-lg group"
                            >
                                <img src={img.src} alt={img.caption} className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-2 text-center">
                                    <p className="text-xs text-white line-clamp-3">{img.caption || 'Wikipedia Image'}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            )}
        </div>
    );
};

export default ResultCard;
