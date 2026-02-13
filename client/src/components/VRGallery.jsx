import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { BadgeCheck } from 'lucide-react';

const VRGallery = ({ images, query, onExit }) => {
    // Ensure we have enough images for a cylinder (repeat if necessary)
    const baseImages = images && images.length > 0 ? images : [
        { url: `https://tse2.mm.bing.net/th?q=${encodeURIComponent(query + ' wallpaper')}&w=800&h=600&c=7&rs=1&p=0` },
        { url: `https://tse2.mm.bing.net/th?q=${encodeURIComponent(query + ' aesthetic')}&w=800&h=600&c=7&rs=1&p=0` },
        { url: `https://tse2.mm.bing.net/th?q=${encodeURIComponent(query + ' futuristic')}&w=800&h=600&c=7&rs=1&p=0` }
    ];

    // Create a larger array for the cylinder effect
    const galleryImages = [...baseImages, ...baseImages, ...baseImages].slice(0, 12);
    const radius = 800; // Distance from center
    const angleStep = 360 / galleryImages.length;

    return (
        <div className="fixed inset-0 z-50 bg-black text-white overflow-hidden perspective-2000 flex flex-col items-center justify-center">

            {/* HUD / Header */}
            <div className="absolute top-8 left-0 right-0 flex justify-between px-12 z-50 pointer-events-none">
                <div className="flex items-center gap-2">
                    <BadgeCheck className="w-6 h-6 text-cyan-400" />
                    <span className="text-xl font-bold tracking-widest text-cyan-400">VR MODE // 360_VIEW</span>
                </div>
                <div className="pointer-events-auto">
                    <button onClick={onExit} className="px-6 py-2 border border-red-500/50 text-red-400 hover:bg-red-500/10 rounded-full font-mono transition-colors">
                        [EXIT_SIMULATION]
                    </button>
                </div>
            </div>

            {/* 3D Scene */}
            <div className="relative w-full h-full flex items-center justify-center perspective-[1000px] overflow-hidden">
                <motion.div
                    animate={{ rotateY: 360 }}
                    transition={{ duration: 60, ease: "linear", repeat: Infinity }}
                    className="relative w-0 h-0 transform-style-3d"
                >
                    {galleryImages.map((img, i) => (
                        <div
                            key={i}
                            className="absolute top-1/2 left-1/2 w-[300px] h-[200px] -mt-[100px] -ml-[150px] bg-black/50 border border-cyan-500/30 rounded-xl overflow-hidden backdrop-blur-sm shadow-[0_0_30px_rgba(0,255,255,0.2)]"
                            style={{
                                transform: `rotateY(${i * angleStep}deg) translateZ(${radius}px)`
                            }}
                        >
                            <img src={img.url} alt={`VR View ${i}`} className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity" />
                            <div className="absolute bottom-0 left-0 right-0 p-2 bg-black/60 text-[10px] text-cyan-200 font-mono">
                                IMG_{i + 1}_{query?.toUpperCase()}
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>

            {/* Instructions */}
            <div className="absolute bottom-12 text-center text-cyan-500/50 text-sm font-mono pointer-events-none">
                AUTO_ROTATION_ENABLED | IMMERSIVE_DISPLAY_ACTIVE
            </div>

            {/* CSS for 3D Transform */}
            <style>{`
                .perspective-2000 { perspective: 2000px; }
                .transform-style-3d { transform-style: preserve-3d; }
            `}</style>
        </div>
    );
};

export default VRGallery;
