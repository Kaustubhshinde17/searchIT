import { motion } from 'framer-motion';
import { ExternalLink, Instagram, Twitter, BookOpen, Share2, Globe } from 'lucide-react';

const HeroKnowledge = ({ data, realData, query }) => {
    if (!data) return null;

    const { title, extract, originalimage } = data;

    // Use Real Images if available, fallback to Wiki image
    const mainImage = realData?.images?.[0]?.url || originalimage?.source;

    // Mock Social Links (Searching the platform for the query)
    const socialLinks = [
        { name: 'Wikipedia', icon: BookOpen, url: `https://en.wikipedia.org/wiki/${encodeURIComponent(title)}`, color: 'text-gray-200 hover:text-white bg-gray-700/50 hover:bg-gray-600' },
        { name: 'Instagram', icon: Instagram, url: `https://www.instagram.com/explore/tags/${encodeURIComponent(query.replace(/\s+/g, ''))}/`, color: 'text-pink-400 hover:text-white bg-pink-900/30 hover:bg-pink-600' },
        { name: 'X / Twitter', icon: Twitter, url: `https://twitter.com/search?q=${encodeURIComponent(query)}`, color: 'text-sky-400 hover:text-white bg-sky-900/30 hover:bg-sky-600' },
        { name: 'Official Site', icon: Globe, url: `https://www.google.com/search?q=${encodeURIComponent(query + ' official site')}`, color: 'text-green-400 hover:text-white bg-green-900/30 hover:bg-green-600' },
    ];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-xl shadow-2xl mb-8"
        >
            <div className="flex flex-col md:flex-row">

                {/* 1. Main Image / Gallery */}
                <div className="md:w-1/3 h-64 md:h-auto relative overflow-hidden group">
                    {mainImage ? (
                        <img
                            src={mainImage}
                            alt={title}
                            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                        />
                    ) : (
                        <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                            <span className="text-gray-600 font-bold text-xl">No Image</span>
                        </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                    <h2 className="absolute bottom-4 left-4 text-3xl font-extrabold text-white drop-shadow-lg">{title}</h2>
                </div>

                {/* 2. Rich Content & Socials */}
                <div className="md:w-2/3 p-6 md:p-8 flex flex-col justify-between">
                    <div className="space-y-4">
                        <div className="flex items-center gap-2 mb-2">
                            <span className="px-3 py-1 text-xs font-bold text-cyan-400 bg-cyan-400/10 rounded-full border border-cyan-400/20 uppercase tracking-widest">
                                Quick Overview
                            </span>
                        </div>
                        <p className="text-gray-300 leading-relaxed text-lg line-clamp-4 md:line-clamp-none">
                            {extract}
                        </p>
                    </div>

                    <div className="mt-8 pt-6 border-t border-white/10">
                        <p className="text-sm text-gray-400 mb-3 font-medium uppercase tracking-wider">Connect & Explore</p>
                        <div className="flex flex-wrap gap-3">
                            {socialLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all shadow-lg hover:scale-105 active:scale-95 ${link.color}`}
                                >
                                    <link.icon className="w-4 h-4" />
                                    <span className="text-sm font-semibold">{link.name}</span>
                                    <ExternalLink className="w-3 h-3 opacity-50" />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default HeroKnowledge;
