import { motion } from 'framer-motion';
import { Gamepad2, Trophy } from 'lucide-react';

const GameWidget = ({ query }) => {
    // Strictly Relevant Games
    // Ensure all titles directly use the query or a safe generic fallback
    const topic = query || "Arcade";

    // Dynamic Game Generation based on Query
    // This ensures "Play Instantly" always feels relevant
    const allGames = [
        { id: 1, name: `${topic} Legends`, players: '12k Playing', type: 'Adventure' },
        { id: 2, name: `${topic} Puzzle`, players: '8.5k Playing', type: 'Logic' },
        { id: 3, name: `Super ${topic} Run`, players: '15k Playing', type: 'Action' },
    ];

    // Limit to 3 for display
    const displayGames = allGames.slice(0, 3);

    const handlePlayClick = (gameName) => {
        // Directs to a game aggregator search for the topic
        // CrazyGames or Poki are great for this as they have robust internal search
        const searchUrl = `https://www.crazygames.com/search?q=${encodeURIComponent(topic)}`;
        window.open(searchUrl, '_blank');
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="h-full border border-white/10 rounded-2xl p-5 backdrop-blur-md shadow-xl bg-gradient-to-br from-purple-900/20 to-indigo-900/20"
        >
            <div className="flex items-center gap-2 mb-4">
                <Gamepad2 className="w-5 h-5 text-purple-400" />
                <h3 className="text-lg font-bold text-white">Play Instantly</h3>
            </div>

            <div className="space-y-3">
                {displayGames.map((game, idx) => (
                    <div
                        key={game.id}
                        onClick={() => handlePlayClick(game.name)}
                        className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors cursor-pointer group"
                    >
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                            <Trophy className="w-5 h-5 text-white/80" />
                        </div>
                        <div className="flex-1">
                            <h4 className="text-sm font-bold text-gray-200 group-hover:text-purple-300 transition-colors">{game.name}</h4>
                            <p className="text-[10px] text-gray-400">{game.players} • {game.type}</p>
                        </div>
                        <button className="px-3 py-1 text-xs font-bold bg-white/10 hover:bg-white/20 rounded-full transition-all text-purple-200">
                            Play
                        </button>
                    </div>
                ))}
            </div>

            <button
                onClick={() => window.open(`https://poki.com/en/search?q=${encodeURIComponent(topic)}`, '_blank')}
                className="w-full mt-4 py-2 text-xs font-semibold text-gray-400 hover:text-white border-t border-white/5 transition-colors"
            >
                More Games on Poki
            </button>
        </motion.div>
    );
};

export default GameWidget;
