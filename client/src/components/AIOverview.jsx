import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Bot, ChevronDown, ChevronUp } from 'lucide-react';

const AIOverview = ({ query, context }) => {
    const [summary, setSummary] = useState('');
    const [displayedText, setDisplayedText] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [isExpanded, setIsExpanded] = useState(true);

    useEffect(() => {
        if (!query) return;

        const fetchSummary = async () => {
            setLoading(true);
            setError(false);
            setSummary('');
            setDisplayedText('');

            try {
                const response = await fetch('http://localhost:5000/api/ai/summary', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ query, context })
                });

                if (!response.ok) throw new Error('AI generation failed');

                const data = await response.json();
                setSummary(data.summary);
            } catch (err) {
                console.error(err);
                setError(true);
            } finally {
                setLoading(false);
            }
        };

        fetchSummary();
    }, [query]);

    // Typewriter Effect
    useEffect(() => {
        if (!summary) return;

        let index = 0;
        const intervalId = setInterval(() => {
            setDisplayedText((prev) => prev + summary.charAt(index));
            index++;
            if (index >= summary.length) {
                clearInterval(intervalId);
            }
        }, 20); // Typing speed

        return () => clearInterval(intervalId);
    }, [summary]);

    if (!query || error) return null;

    return (
        <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-4xl mx-auto mb-8"
        >
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-900/40 via-purple-900/40 to-cyan-900/40 border border-white/10 backdrop-blur-xl shadow-2xl">
                {/* Glowing Border Animation */}
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 via-purple-400/20 to-pink-400/20 opacity-0 animate-pulse" />

                <div className="relative z-10 p-6 md:p-8">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                            <div className="p-2 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 shadow-lg shadow-cyan-500/20">
                                <Bot className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 to-white">
                                    AI Genius Overview
                                </h2>
                                <p className="text-xs text-cyan-300/70 font-medium tracking-wide">GENERATIVE ANSWER</p>
                            </div>
                        </div>
                        <button
                            onClick={() => setIsExpanded(!isExpanded)}
                            className="p-2 rounded-full hover:bg-white/10 transition-colors text-gray-400"
                        >
                            {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                        </button>
                    </div>

                    {/* Content */}
                    <AnimatePresence>
                        {isExpanded && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden"
                            >
                                {loading ? (
                                    <div className="flex items-center gap-3 text-sm text-cyan-200/50 py-4 animate-pulse">
                                        <Sparkles className="w-4 h-4" />
                                        <span>Connecting to Neural Core...</span>
                                    </div>
                                ) : (
                                    <div className="prose prose-invert max-w-none">
                                        <p className="text-lg leading-relaxed text-gray-100 font-light whitespace-pre-line">
                                            {displayedText}
                                            <motion.span
                                                animate={{ opacity: [0, 1, 0] }}
                                                transition={{ repeat: Infinity, duration: 0.8 }}
                                                className="inline-block w-2 H-5 bg-cyan-400 ml-1 align-middle"
                                            />
                                        </p>
                                    </div>
                                )}

                                {/* Action Footer */}
                                {!loading && (
                                    <div className="mt-6 pt-4 border-t border-white/5 flex gap-3">
                                        <input
                                            type="text"
                                            placeholder="Ask a follow up..."
                                            className="flex-1 bg-black/20 border border-white/10 rounded-full px-4 py-2 text-sm text-white focus:outline-none focus:border-cyan-500/50 transition-colors placeholder:text-gray-500"
                                        />
                                    </div>
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </motion.div>
    );
};

export default AIOverview;
