import { useEffect, useState, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import ResultCard from '../components/ResultCard';
import ServiceLinks from '../components/ServiceLinks';
import HologramWidget from '../components/HologramWidget';
import Background from '../components/Background';
import AIOverview from '../components/AIOverview';
import VideoWidget from '../components/VideoWidget';
import GameWidget from '../components/GameWidget';
import NewsWidget from '../components/NewsWidget';
import LoginModal from '../components/LoginModal';
import HeroKnowledge from '../components/HeroKnowledge';
import MatrixRain from '../components/MatrixRain';
import VRGallery from '../components/VRGallery';
import { LogOut, User, Search, Sparkles, ArrowLeft } from 'lucide-react';

const SearchPage = () => {
    const location = useLocation();
    const query = new URLSearchParams(location.search).get('q');
    const autoAI = new URLSearchParams(location.search).get('ai') === 'true';

    // Refs for Keyboard Navigation
    const heroRef = useRef(null);
    const widgetsRef = useRef(null);
    const resultsRef = useRef(null);

    const [data, setData] = useState(null);
    const [realData, setRealData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [user, setUser] = useState(null);

    // View Mode State: 'standard', 'cinematic', 'developer'
    const [viewMode, setViewMode] = useState('standard');

    useEffect(() => {
        const username = localStorage.getItem('username');
        if (username) setUser(username);
    }, []);

    // Main Data Fetcher
    useEffect(() => {
        if (!query) return;

        const fetchData = async () => {
            setLoading(true);
            try {
                // 1. Wikipedia Summary
                const wikiRes = await axios.get(`http://localhost:5000/api/search?q=${query}`);
                setData(wikiRes.data);

                // 2. Real Google Data (Images, News, Videos)
                try {
                    const realRes = await axios.get(`http://localhost:5000/api/real-search?q=${query}`);
                    console.log("Real Data:", realRes.data);
                    setRealData(realRes.data);
                } catch (e) {
                    console.error("Real Search Failed", e);
                }
            } catch (error) {
                console.error("Search Failed", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [query]);

    // Keyboard Navigation Effect
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.target.tagName === "INPUT") return; // Don't scroll if typing

            const scrollOptions = { behavior: 'smooth', block: 'start' };

            if (e.key === 'ArrowDown') {
                e.preventDefault();
                // Simple logic: If at top, go to Hero. If at Hero, go to Widgets. etc.
                const scrollY = window.scrollY;
                if (scrollY < 100 && heroRef.current) heroRef.current.scrollIntoView(scrollOptions);
                else if (scrollY < 500 && widgetsRef.current) widgetsRef.current.scrollIntoView(scrollOptions);
                else if (resultsRef.current) resultsRef.current.scrollIntoView(scrollOptions);
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                const scrollY = window.scrollY;
                if (scrollY > 1000 && widgetsRef.current) widgetsRef.current.scrollIntoView(scrollOptions);
                else if (scrollY > 400 && heroRef.current) heroRef.current.scrollIntoView(scrollOptions);
                else window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('username');
        setUser(null);
    };

    const saveHistory = async (searchQuery) => {
        const token = localStorage.getItem('token');
        if (!token) return;

        try {
            await fetch('http://localhost:5000/api/auth/history', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'x-auth-token': token
                },
                body: JSON.stringify({ query: searchQuery })
            });
        } catch (err) {
            console.error('Failed to save history', err);
        }
    };

    // VR View
    if (viewMode === 'vr') {
        const images = realData?.images || [];
        return <VRGallery images={images} query={query} onExit={() => setViewMode('standard')} />;
    }

    if (viewMode === 'developer') {
        return (
            <div className="min-h-screen bg-black text-green-500 font-mono p-8 overflow-auto relative">
                {/* Matrix Rain Background */}
                <MatrixRain />

                <div className="fixed top-4 right-4 z-50">
                    <button onClick={() => setViewMode('standard')} className="border border-green-500 px-4 py-2 hover:bg-green-500/10 bg-black/80 backdrop-blur">
                        [EXIT_TERMINAL]
                    </button>
                </div>

                <div className="relative z-10">
                    <h1 className="text-2xl mb-4 border-b border-green-800 pb-2">{`> SYSTEM_ACCESS: ${query?.toUpperCase()}_DATA_STREAM`}</h1>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <h2 className="text-xl mb-2 text-green-300">// RAW_SEARCH_RESULTS</h2>
                            <pre className="text-xs opacity-80 whitespace-pre-wrap breakdown-words bg-black/50 p-4 border border-green-900 rounded">
                                {JSON.stringify(realData, null, 2)}
                            </pre>
                        </div>
                        <div>
                            <h2 className="text-xl mb-2 text-green-300">// KNOWLEDGE_GRAPH_NODE</h2>
                            <pre className="text-xs opacity-80 whitespace-pre-wrap breakdown-words bg-black/50 p-4 border border-green-900 rounded">
                                {JSON.stringify(data, null, 2)}
                            </pre>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // Standard View
    return (
        <div className="min-h-screen relative overflow-hidden text-white p-4 md:p-8">
            <Background />
            <div className="max-w-7xl mx-auto space-y-6 relative z-10">
                {/* Header with Title and Visuals (No Search Bar) */}
                <header className="flex flex-col md:flex-row items-end gap-6 justify-between mb-8">
                    <div className="flex items-center gap-6">
                        <button onClick={() => window.location.href = '/'} className="group p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-cyan-500/50 transition-all">
                            <ArrowLeft className="w-6 h-6 text-gray-400 group-hover:text-cyan-400" />
                        </button>
                        <div>
                            <div className="flex items-center gap-2 mb-1">
                                <span className="text-xs font-bold text-cyan-500 tracking-widest uppercase">Search Result</span>
                                <div className="h-px w-12 bg-gray-700"></div>
                            </div>
                            <h1 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500 tracking-tight">
                                {query}
                            </h1>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        {/* Mode Switcher */}
                        <div className="flex bg-black/40 backdrop-blur-md rounded-full border border-white/10 p-1">
                            <button
                                onClick={() => setViewMode('standard')}
                                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${viewMode === 'standard' ? 'bg-white/10 text-white shadow-lg' : 'text-gray-500 hover:text-gray-300'}`}
                            >
                                STD
                            </button>
                            <button
                                onClick={() => setViewMode('vr')}
                                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${viewMode === 'vr' ? 'bg-cyan-500/20 text-cyan-300 shadow-lg' : 'text-gray-500 hover:text-cyan-400'}`}
                            >
                                VR
                            </button>
                            <button
                                onClick={() => setViewMode('developer')}
                                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${viewMode === 'developer' ? 'bg-green-500/20 text-green-300 shadow-lg' : 'text-gray-500 hover:text-green-400'}`}
                            >
                                DEV
                            </button>
                        </div>

                        {/* Mini Image Gallery Strip */}
                        {realData?.images?.length > 0 && (
                            <div className="hidden md:flex gap-3">
                                {realData.images.slice(0, 3).map((img, i) => (
                                    <div key={i} className="relative w-24 h-16 rounded-lg overflow-hidden border border-white/10 group">
                                        <div className="absolute inset-0 bg-blue-500/0 group-hover:bg-blue-500/20 transition-colors z-10" />
                                        <img src={img.url} alt="preview" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
                                    </div>
                                ))}
                                <div className="w-24 h-16 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center text-xs text-gray-500 font-medium">
                                    +More
                                </div>
                            </div>
                        )}

                        <div className="flex items-center gap-3">
                            {user ? (
                                <div className="flex items-center gap-3 bg-white/10 px-4 py-2 rounded-full border border-white/10">
                                    <span className="text-sm font-medium text-blue-200">Hi, {user}</span>
                                    <button onClick={handleLogout} className="text-gray-400 hover:text-white transition-colors">
                                        <LogOut className="w-4 h-4" />
                                    </button>
                                </div>
                            ) : (
                                <button
                                    onClick={() => setIsModalOpen(true)}
                                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full text-sm font-bold shadow-lg shadow-blue-500/20 hover:scale-105 transition-transform"
                                >
                                    <User className="w-4 h-4" /> Sign In
                                </button>
                            )}
                        </div>
                    </div>
                </header>

                {/* Login Modal with High Z-Index ensuring it stays on top */}
                <div className="relative z-[10000]">
                    <LoginModal
                        isOpen={isModalOpen}
                        onClose={() => setIsModalOpen(false)}
                        onLogin={(username) => setUser(username)}
                    />
                </div>

                {loading ? (
                    <div className="flex justify-center items-center h-64">
                        {/* Loading Spinner */}
                        <div className="relative w-24 h-24">
                            <div className="absolute top-0 left-0 w-full h-full border-4 border-blue-500/30 rounded-full animate-ping"></div>
                            <div className="absolute top-0 left-0 w-full h-full border-4 border-t-blue-500 rounded-full animate-spin"></div>
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col space-y-6">

                        {/* 1. Service Links (Horizontal) */}
                        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-md">
                            <ServiceLinks query={query} horizontal={true} />
                        </div>

                        {/* 2. Hero Knowledge Section (Top Priority) */}
                        <div ref={heroRef}>
                            {data && <HeroKnowledge data={data} realData={realData} query={query} />}
                        </div>

                        {/* 3. Multimedia Strip (Hologram, Games, Videos) */}
                        <div ref={widgetsRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {/* Hologram Widget (Replaces Map) */}
                            <div className="h-64">
                                <HologramWidget query={query} realData={realData} />
                            </div>

                            <GameWidget query={query} />
                            <VideoWidget query={query} realData={realData} />
                        </div>

                        {/* 4. AI Overview (Full Width) */}
                        {data && (
                            <AIOverview
                                query={query}
                                context={data.extract}
                            />
                        )}

                        {/* 5. Main Results & News (Vertical Stack) */}
                        <div ref={resultsRef} className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                            <div className="lg:col-span-2">
                                <ResultCard data={data} />
                            </div>
                            <div className="lg:col-span-1">
                                <NewsWidget query={query} realData={realData} />
                            </div>
                        </div>

                    </div>
                )}
            </div>
        </div>
    );
};

export default SearchPage;
