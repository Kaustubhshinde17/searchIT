import { motion } from 'framer-motion';
import { ShoppingCart, Video, BookOpen, Map, Coffee, Search, Twitter, Instagram, Linkedin, Github, Tv, Gamepad } from 'lucide-react';

const mockServices = [
    { name: 'Amazon', icon: ShoppingCart, url: 'https://www.amazon.in/s?k=' },
    { name: 'YouTube', icon: Video, url: 'https://www.youtube.com/results?search_query=' },
    { name: 'Google Maps', icon: Map, url: 'https://www.google.com/maps/search/' },
    { name: 'Wikipedia', icon: BookOpen, url: 'https://en.wikipedia.org/wiki/' },
    // Add more conditional services here
];

const ServiceLinks = ({ query, horizontal = false }) => {
    const lowerQuery = query.toLowerCase();

    const isFood = ['pizza', 'burger', 'biryani', 'food', 'restaurant', 'cafe', 'cake', 'coffee'].some(k => lowerQuery.includes(k));
    const isShopping = ['phone', 'laptop', 'mobile', 'shoe', 'shirt', 'dress', 'watch', 'buy'].some(k => lowerQuery.includes(k));

    const services = [
        { name: 'Google', icon: Search, url: 'https://www.google.com/search?q=', color: 'group-hover:text-blue-500', border: 'group-hover:border-blue-500/50', bgColor: 'from-blue-500 to-blue-700' },
        { name: 'Wikipedia', icon: BookOpen, url: 'https://en.wikipedia.org/wiki/', color: 'group-hover:text-gray-200', border: 'group-hover:border-gray-400', bgColor: 'from-gray-500 to-gray-700' },
        { name: 'YouTube', icon: Video, url: 'https://www.youtube.com/results?search_query=', color: 'group-hover:text-red-500', border: 'group-hover:border-red-500/50', bgColor: 'from-red-500 to-red-700' },
        { name: 'Maps', icon: Map, url: 'https://www.google.com/maps/search/', color: 'group-hover:text-green-500', border: 'group-hover:border-green-500/50', bgColor: 'from-green-500 to-green-700' },
        { name: 'Reddit', icon: 'R', url: 'https://www.reddit.com/search/?q=', color: 'group-hover:text-orange-500', border: 'group-hover:border-orange-500/50', bgColor: 'from-orange-500 to-red-600', isTextIcon: true },
        { name: 'Twitter', icon: Twitter, url: 'https://twitter.com/search?q=', color: 'group-hover:text-sky-500', border: 'group-hover:border-sky-500/50', bgColor: 'from-sky-400 to-sky-600' },
        { name: 'Instagram', icon: Instagram, url: 'https://www.instagram.com/', color: 'group-hover:text-pink-500', border: 'group-hover:border-pink-500/50', bgColor: 'from-pink-500 to-purple-600' },
        { name: 'Netflix', icon: Tv, url: 'https://www.netflix.com/search?q=', color: 'group-hover:text-red-600', border: 'group-hover:border-red-600/50', bgColor: 'from-red-600 to-black' },
        { name: 'GitHub', icon: Github, url: 'https://github.com/search?q=', color: 'group-hover:text-gray-300', border: 'group-hover:border-gray-300/50', bgColor: 'from-gray-700 to-black' },
        { name: 'LinkedIn', icon: Linkedin, url: 'https://www.linkedin.com/search/results/all/?keywords=', color: 'group-hover:text-blue-600', border: 'group-hover:border-blue-600/50', bgColor: 'from-blue-600 to-blue-800' },
        { name: 'Spotify', icon: 'S', url: 'https://open.spotify.com/search/', color: 'group-hover:text-green-500', border: 'group-hover:border-green-500/50', bgColor: 'from-green-500 to-black', isTextIcon: true },
        { name: 'Discord', icon: Gamepad, url: 'https://discord.com/', color: 'group-hover:text-indigo-500', border: 'group-hover:border-indigo-500/50', bgColor: 'from-indigo-500 to-purple-700' },
        { name: 'Steam', icon: Gamepad, url: 'https://store.steampowered.com/search/?term=', color: 'group-hover:text-blue-900', border: 'group-hover:border-blue-900/50', bgColor: 'from-blue-800 to-black' },
        { name: 'Pinterest', icon: 'P', url: 'https://www.pinterest.com/search/pins/?q=', color: 'group-hover:text-red-600', border: 'group-hover:border-red-600/50', bgColor: 'from-red-600 to-red-800', isTextIcon: true },
        { name: 'Twitch', icon: Tv, url: 'https://www.twitch.tv/search?term=', color: 'group-hover:text-purple-400', border: 'group-hover:border-purple-400/50', bgColor: 'from-purple-600 to-black' },
    ];

    if (isFood) {
        services.unshift(
            { name: 'Swiggy', icon: Coffee, url: 'https://www.swiggy.com/search?q=', color: 'group-hover:text-orange-500', border: 'group-hover:border-orange-500/50', bgColor: 'from-orange-500 to-orange-700' },
            { name: 'Zomato', icon: Coffee, url: 'https://www.zomato.com/search?q=', color: 'group-hover:text-red-600', border: 'group-hover:border-red-600/50', bgColor: 'from-red-600 to-red-800' }
        );
    }

    if (isShopping) {
        services.unshift(
            { name: 'Amazon', icon: ShoppingCart, url: 'https://www.amazon.in/s?k=', color: 'group-hover:text-yellow-500', border: 'group-hover:border-yellow-500/50', bgColor: 'from-yellow-500 to-yellow-700' },
            { name: 'Flipkart', icon: ShoppingCart, url: 'https://www.flipkart.com/search?q=', color: 'group-hover:text-blue-600', border: 'group-hover:border-blue-600/50', bgColor: 'from-blue-600 to-blue-800' }
        );
    }

    const containerClass = horizontal
        ? "flex items-center gap-4 overflow-x-auto no-scrollbar py-2"
        : "grid grid-cols-2 md:grid-cols-4 gap-4 mt-8";

    const itemClass = horizontal
        ? "flex flex-col items-center gap-2 min-w-[80px] group cursor-pointer"
        : "flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all group"; // This is the original item style for non-horizontal

    return (
        <div className={containerClass}>
            {services.map((service, index) => (
                horizontal ? (
                    <div
                        key={service.name}
                        className={itemClass}
                        onClick={() => window.open(`${service.url}${encodeURIComponent(query)}`, '_blank')}
                    >
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.bgColor || 'from-gray-500 to-gray-700'} flex items-center justify-center text-white shadow-lg transform group-hover:scale-110 transition-transform duration-300`}>
                            {service.isTextIcon ? (
                                <span className="font-bold text-xl">{service.icon}</span>
                            ) : (
                                <service.icon size={24} />
                            )}
                        </div>
                        <span className="text-xs text-gray-400 group-hover:text-white transition-colors">{service.name}</span>
                    </div>
                ) : (
                    <motion.a
                        key={service.name}
                        href={`${service.url}${encodeURIComponent(query)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className={`${itemClass} ${service.border}`}
                    >
                        <service.icon className={`w-6 h-6 text-gray-400 transition-colors ${service.color}`} />
                        <span className="font-medium text-gray-200 group-hover:text-white">{service.name}</span>
                    </motion.a>
                )
            ))}
        </div>
    );
};

export default ServiceLinks;
