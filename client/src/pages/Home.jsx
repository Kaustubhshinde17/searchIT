import { motion } from 'framer-motion';
import SearchBar from '../components/SearchBar';
import Background from '../components/Background';
import { useNavigate } from 'react-router-dom';
import Tilt from 'react-parallax-tilt';
import { Sparkles } from 'lucide-react';

const Home = () => {
    const navigate = useNavigate();
    const trending = ['Artificial Intelligence', 'SpaceX', 'Latest Movies', 'Cristiano Ronaldo', 'Quantum Computing'];

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden bg-black selection:bg-cyan-500/30">
            <Background />

            {/* Animated Grid Overlay */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>

            {/* Central Glowing Oracle */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-cyan-500/20 via-purple-500/20 to-pink-500/20 rounded-full blur-[100px] animate-pulse pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="z-10 text-center space-y-12 max-w-5xl w-full relative"
            >
                <div className="space-y-6">
                    <motion.div
                        initial={{ scale: 0.9 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 1.5, repeat: Infinity, repeatType: "reverse" }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-bold tracking-widest uppercase mb-4"
                    >
                        <Sparkles className="w-3 h-3" /> System Online v10.0
                    </motion.div>

                    <h1 className="text-7xl md:text-9xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-200 to-gray-600 tracking-tighter drop-shadow-[0_0_50px_rgba(255,255,255,0.2)]">
                        searchIT
                    </h1>
                    <p className="text-2xl md:text-3xl text-gray-400 font-light tracking-wide max-w-2xl mx-auto">
                        The <span className="text-white font-medium drop-shadow-glow">future</span> of information.
                    </p>
                </div>

                <div className="w-full flex justify-center scale-110 py-10">
                    <Tilt tiltMaxAngleX={3} tiltMaxAngleY={3} scale={1.05} transitionSpeed={2500} className="w-full max-w-2xl relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
                        <div className="relative">
                            <SearchBar />
                        </div>
                    </Tilt>
                </div>

                <div className="pt-6">
                    <p className="text-xs text-gray-500 mb-6 uppercase tracking-[0.3em] font-bold">Trending across the network</p>
                    <div className="flex flex-wrap justify-center gap-3">
                        {trending.map((term, index) => (
                            <motion.button
                                key={term}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.5 + index * 0.1 }}
                                onClick={() => navigate(`/search?q=${term}`)}
                                className="px-5 py-2 rounded-full border border-white/5 bg-white/5 backdrop-blur-md text-gray-400 text-sm font-medium hover:bg-white/10 hover:border-cyan-500/30 hover:text-cyan-400 hover:shadow-[0_0_15px_rgba(6,182,212,0.1)] transition-all cursor-pointer"
                            >
                                {term}
                            </motion.button>
                        ))}
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Home;
