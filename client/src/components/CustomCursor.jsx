import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const CustomCursor = () => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);

    useEffect(() => {
        const mouseMove = (e) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };

        const handleMouseOver = (e) => {
            if (e.target.tagName === 'BUTTON' || e.target.tagName === 'A' || e.target.closest('.cursor-pointer')) {
                setIsHovering(true);
            } else {
                setIsHovering(false);
            }
        };

        window.addEventListener('mousemove', mouseMove);
        window.addEventListener('mouseover', handleMouseOver);

        return () => {
            window.removeEventListener('mousemove', mouseMove);
            window.removeEventListener('mouseover', handleMouseOver);
        };
    }, []);

    return (
        <>
            {/* Sword Trail (Light) */}
            <motion.div
                className="fixed top-0 left-0 w-4 h-4 rounded-full bg-cyan-400 blur-md pointer-events-none z-[9998] hidden lg:block opacity-50"
                animate={{
                    x: mousePosition.x - 8,
                    y: mousePosition.y - 8,
                }}
                transition={{ type: 'tween', ease: 'linear', duration: 0.1 }}
            />

            {/* The Sword Itself */}
            <motion.div
                className="fixed top-0 left-0 pointer-events-none z-[9999] hidden lg:block origin-bottom-left"
                style={{
                    width: '32px',
                    height: '32px',
                    // Using an SVG sword icon inline for cool effect
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2300ffff' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M14.5 17.5L3 6V3h3l11.5 11.5'%3E%3C/path%3E%3Cpath d='M13 19l6-6'%3E%3C/path%3E%3Cpath d='M16 16l4 4'%3E%3C/path%3E%3Cpath d='M19 21l2-2'%3E%3C/path%3E%3C/svg%3E")`,
                    backgroundSize: 'contain',
                    backgroundRepeat: 'no-repeat',
                }}
                animate={{
                    x: mousePosition.x,
                    y: mousePosition.y,
                    rotate: isHovering ? 45 : 0,
                    scale: isHovering ? 1.2 : 1,
                    filter: isHovering ? 'drop-shadow(0 0 8px cyan)' : 'drop-shadow(0 0 2px cyan)'
                }}
                transition={{ type: 'spring', stiffness: 800, damping: 20 }}
            />
        </>
    );
};

export default CustomCursor;
