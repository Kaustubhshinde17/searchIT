import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Mic, Sparkles } from 'lucide-react';

const SearchBar = ({ initialQuery = '' }) => {
    const [query, setQuery] = useState(initialQuery);
    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchSuggestions = async () => {
            if (query.trim().length < 2) {
                setSuggestions([]);
                return;
            }

            try {
                const response = await fetch(`https://en.wikipedia.org/w/api.php?origin=*&action=opensearch&search=${encodeURIComponent(query)}&limit=5`);
                const data = await response.json();
                // API returns [query, [titles], [descriptions], [urls]]
                // We just want titles for the dropdown
                if (data && data[1]) {
                    setSuggestions(data[1]);
                }
            } catch (error) {
                console.error("Error fetching suggestions:", error);
            }
        };

        const debounceTimer = setTimeout(() => {
            fetchSuggestions();
        }, 300);

        return () => clearTimeout(debounceTimer);
    }, [query]);

    const startListening = () => {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            const recognition = new SpeechRecognition();

            recognition.continuous = false;
            recognition.interimResults = false;
            recognition.lang = 'en-US';

            recognition.onstart = () => setIsListening(true);
            recognition.onend = () => setIsListening(false);

            recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                setQuery(transcript);
                navigate(`/search?q=${encodeURIComponent(transcript)}`);
                setShowSuggestions(false);
            };

            recognition.start();
        } else {
            alert("Voice search is not supported in this browser.");
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (query.trim()) {
            navigate(`/search?q=${encodeURIComponent(query)}`);
            setShowSuggestions(false);
        }
    };

    const handleSuggestionClick = (suggestion) => {
        setQuery(suggestion);
        navigate(`/search?q=${encodeURIComponent(suggestion)}`);
        setShowSuggestions(false);
    };

    return (
        <motion.div className="w-full max-w-2xl relative group z-50">
            <form
                onSubmit={handleSubmit}
                className="relative"
            >
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Search className="h-6 w-6 text-gray-400 group-focus-within:text-primary transition-colors" />
                </div>
                <input
                    type="text"
                    value={query}
                    onChange={(e) => {
                        setQuery(e.target.value);
                        setShowSuggestions(true);
                    }}
                    onFocus={() => setShowSuggestions(true)}
                    onBlur={() => setTimeout(() => setShowSuggestions(false), 200)} // Delay to allow click
                    className="w-full pl-12 pr-32 py-4 rounded-full bg-white/5 border border-white/10 focus:border-primary/50 focus:bg-white/10 focus:ring-2 focus:ring-primary/20 backdrop-blur-xl text-lg text-white placeholder-gray-400 outline-none transition-all shadow-lg shadow-black/50"
                    placeholder="Search anything (History, Math, Movies...)"
                />

                <div className="absolute inset-y-0 right-0 pr-4 flex items-center gap-2">
                    {/* Voice Search */}
                    <button
                        type="button"
                        onClick={startListening}
                        className={`p-2 rounded-full transition-colors hover:bg-white/10 ${isListening ? 'text-red-500 animate-pulse' : 'text-gray-400 hover:text-white'}`}
                        title="Voice Search"
                    >
                        <Mic className="h-5 w-5" />
                    </button>

                    {/* AI Chatbot Trigger */}
                    <button
                        type="button"
                        onClick={() => {
                            if (query.trim()) {
                                navigate(`/search?q=${encodeURIComponent(query)}&ai=true`);
                            } else {
                                alert("Type something to ask AI!");
                            }
                        }}
                        className="p-2 rounded-full transition-colors text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10 hover:shadow-[0_0_15px_rgba(6,182,212,0.3)]"
                        title="Ask AI Genius"
                    >
                        <Sparkles className="h-5 w-5" />
                    </button>
                </div>

                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 blur-xl -z-10 opacity-0 group-focus-within:opacity-100 transition-opacity duration-500" />
            </form>

            <AnimatePresence>
                {showSuggestions && suggestions.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute w-full mt-2 bg-gray-900/90 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-50"
                    >
                        {suggestions.map((suggestion, index) => (
                            <div
                                key={index}
                                onClick={() => handleSuggestionClick(suggestion)}
                                className="px-6 py-3 cursor-pointer hover:bg-white/10 text-gray-300 hover:text-white transition-colors border-b border-white/5 last:border-0 flex items-center gap-3"
                            >
                                <Search className="w-4 h-4 text-gray-500" />
                                <span>{suggestion}</span>
                            </div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

export default SearchBar;
