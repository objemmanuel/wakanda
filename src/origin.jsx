import { useState, useEffect, useRef } from 'react';
import Sprite from './sprite.jsx';
import Gift from './gift.jsx';
import Welcome from './welcome.jsx';

// --- CONFIGURATION ---
const BACKGROUND_IMAGE_URL = '/origin.png';
const mapImageUrl = "/menu.png"; 
const PARALLAX_STRENGTH_Y = 15;
const PARALLAX_STRENGTH_X = 15;
const SCROLL_ZOOM_MAX = 1.3;
const SCROLL_ZOOM_MIN = 1.0;



// --- VIDEO POPUP COMPONENT (UNCHANGED) ---
function VideoHexagonOverlay({ 
    videoUrl = "your-video-url.mp4",
    posterImage = "/hannah-poster.png",
    name = "HANNAH",
    lastName = "BEACHLER",
    title = "PRODUCTION DESIGNER",
    tagline = "Bringing your whole self to every project",
    onClose 
}) {
    const [isHovered, setIsHovered] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);

    const handlePlayClick = () => {
        setIsPlaying(true);
    };

    const handleClose = () => {
        setIsPlaying(false);
        onClose();
    };

    return (
        <div className="fixed inset-0 z-[1000] bg-black/80 flex items-center justify-center backdrop-blur-sm">
            <div className="relative w-11/12 max-w-5xl aspect-[16/9] overflow-hidden rounded-lg shadow-2xl border-2 border-green-400/50">
                <div className="absolute inset-0">
                    {!isPlaying ? (
                        <img 
                            src={posterImage} 
                            alt="Video poster"
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <video 
                            src={videoUrl}
                            className="w-full h-full object-cover"
                            controls
                            autoPlay
                        />
                    )}
                </div>
                {!isPlaying && (
                    <>
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div className="relative">
                                <svg width="400" height="400" viewBox="0 0 496 496" fill="none" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                                    <path d="M246.278 370.745L162.424 336.012C161.321 335.555 160.445 334.679 159.988 333.576L125.254 249.722C124.798 248.619 124.798 247.381 125.254 246.278L159.988 162.424C160.445 161.321 161.321 160.445 162.424 159.988L246.278 125.255C247.381 124.798 248.619 124.798 249.722 125.255L333.576 159.988C334.679 160.445 335.555 161.321 336.012 162.424L370.746 246.278C371.202 247.381 371.202 248.619 370.746 249.722L336.012 333.576C335.555 334.679 334.679 335.555 333.576 336.012L249.722 370.745C248.619 371.202 247.381 371.202 246.278 370.745Z" stroke="white" strokeOpacity="0.1" strokeLinejoin="round"/>
                                    <path d="M246.278 494.745L74.7423 423.693C73.6397 423.236 72.7636 422.36 72.3069 421.258L1.25451 249.722C0.797782 248.619 0.797782 247.381 1.25451 246.278L72.3069 74.7422C72.7636 73.6396 73.6397 72.7636 74.7423 72.3069L246.278 1.25453C247.381 0.797799 248.619 0.797799 249.722 1.25453L421.258 72.3069C422.36 72.7636 423.236 73.6397 423.693 74.7423L494.746 246.278C495.202 247.381 495.202 248.619 494.746 249.722L423.693 421.258C423.236 422.36 422.36 423.236 421.258 423.693L249.722 494.745C248.619 495.202 247.381 495.202 246.278 494.745Z" stroke="white" strokeOpacity="0.05" strokeLinejoin="round"/>
                                </svg>
                                <div 
                                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer pointer-events-auto"
                                    onMouseEnter={() => setIsHovered(true)}
                                    onMouseLeave={() => setIsHovered(false)}
                                    onClick={handlePlayClick}
                                >
                                    <svg 
                                        width="80" 
                                        height="80" 
                                        viewBox="0 0 106 106" 
                                        fill="none"
                                        className="transition-all duration-300"
                                        style={{
                                            filter: isHovered ? 'drop-shadow(0 0 20px rgba(74, 222, 128, 0.8))' : 'drop-shadow(0 0 10px rgba(74, 222, 128, 0.4))'
                                        }}
                                    >
                                        <path 
                                            d="M54.5327 96.7282L82.1328 85.2958C83.1129 84.8899 83.8916 84.1112 84.2976 83.1311L95.73 55.5309C96.1359 54.5508 96.1359 53.4496 95.73 52.4695L84.2976 24.8693C83.8916 23.8892 83.1123 23.1105 82.1328 22.7045L54.5327 11.2722C53.5526 10.8662 52.4513 10.8662 51.4712 11.2722L23.8711 22.7045C22.891 23.1105 22.1123 23.8892 21.7063 24.8693L10.2739 52.4695C9.86796 53.4496 9.86796 54.5508 10.2739 55.5309L21.7063 83.1311C22.1123 84.1112 22.891 84.8899 23.8711 85.2958L51.4712 96.7282C52.4513 97.1342 53.5526 97.1342 54.5327 96.7282Z" 
                                            stroke="white" 
                                            strokeWidth="2" 
                                            strokeLinejoin="round"
                                            fill={isHovered ? "rgba(74, 222, 128, 0.1)" : "transparent"}
                                            className="transition-all duration-300"
                                        />
                                    </svg>

                                    <svg 
                                        width="20" 
                                        height="20" 
                                        viewBox="0 0 24 24" 
                                        fill="none"
                                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-300"
                                        style={{
                                            filter: isHovered ? 'drop-shadow(0 0 8px rgba(74, 222, 128, 0.8))' : 'none'
                                        }}
                                    >
                                        <path 
                                            d="M8 5v14l11-7L8 5z" 
                                            fill={isHovered ? "#4ade80" : "#ffffff"}
                                            className="transition-all duration-300"
                                        />
                                    </svg>
                                </div>
                            </div>
                        </div>

                        <div className="absolute bottom-4 left-4 text-white">
                            <h1 className="text-3xl font-bold tracking-tight"> 
                                {name}
                                <br />
                                {lastName}
                            </h1>
                            <p className="text-sm uppercase tracking-wider mt-1 opacity-80"> 
                                {title}
                            </p>
                            <p className="text-green-400 mt-2 text-base"> 
                                {tagline}
                            </p>
                        </div>

                        <button 
                            onClick={handleClose}
                            className="absolute top-4 right-4 text-white text-sm flex items-center gap-2 hover:text-green-400 transition-colors pointer-events-auto z-50"
                        >
                            <span className="text-green-400">✕</span> CLOSE
                        </button>

                        <div 
                            className="absolute bottom-0 left-0 h-px bg-gradient-to-r from-green-400 to-transparent"
                            style={{ width: '100px' }}
                        />
                    </>
                )}
            </div>
        </div>
    );
}

// --- PAGE COMPONENTS AND MAPPING (SIMPLIFIED) ---
const PlaceholderPage = ({ title, color }) => (
    <div className={`absolute inset-0 z-[150] bg-${color}-900/90 flex flex-col justify-center items-center text-white text-5xl font-bold`}>
        <div className={`text-4xl text-${color}-400 mb-4`}>-- {title} --</div>
        <div className="text-xl font-light">Content from {title.toLowerCase().replace(/\s/g, '').replace(/®/g, '')}.jsx</div>
        <div className="text-sm mt-10">This component is a placeholder. Replace it with your actual page component import.</div>
    </div>
);
const Garden = () => <PlaceholderPage title="INSPIRATION GARDEN" color="green" />;
const Library = () => <PlaceholderPage title="THE LIBRARY" color="purple" />;
//const Gift = () => <PlaceholderPage title="FIND YOUR GIFT" color="yellow" />;
//const Sprite = () => <PlaceholderPage title="SPRITE ZERO SUGAR®" color="blue" />;
const OriginPage = () => {
    // This page is implicitly rendered via the background and UI overlay
    return null; 
};

// Removed 'SPRITE ZERO SUGAR®' from the map
const PAGE_COMPONENTS = {
    "INSPIRATION GARDEN": Gift,
    "THE LIBRARY": OriginPage,
    "SPRITE ZERO SUGAR®": Sprite,
    "FIND YOUR GIFT": Gift,
    "ORIGIN STORIES": OriginPage,
    "WELCOME": Welcome,
};

// --- HELPER COMPONENTS (UNCHANGED) ---
const HexagonSVG = () => (
    <svg className="marker__label__svg" width="147" height="67" viewBox="0 0 147 67" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 1H31" stroke="#2DF872" strokeLinecap="round"></path>
        <path d="M104 66H111" stroke="#2DF872" strokeLinecap="round"></path>
        <path d="M98 66H100" stroke="#2DF872" strokeLinecap="round"></path>
        <path 
            d="M125 1H22C19.8 1 18 2.8 18 5L1 33.5C1 35.7 2.8 37.5 5 37.5H142.5C144.7 37.5 146.5 35.7 146.5 33.5L129 5C129 2.8 127.2 1 125 1Z" 
            transform="translate(0, 14.75)" 
            stroke="white" 
            strokeOpacity="0.8" 
            fill="none"
        />
    </svg>
);
const MapMarker = ({ top, left, label, active = false, scale = 1.0, onClick }) => {
    const uppercaseLabel = label.toUpperCase();
    let labelContent = uppercaseLabel;

    if (uppercaseLabel === "SPRITE ZERO SUGAR®") {
        labelContent = "SPRITE\nZERO SUGAR®";
    } else if (uppercaseLabel === "FIND YOUR GIFT") {
        labelContent = "FIND YOUR\nGIFT";
    } else {
        labelContent = uppercaseLabel.replace(/\s/g, '\n');
    }
    
    return (
        <button
            onClick={onClick}
            className={`absolute group text-white text-center transition-transform duration-300 hover:scale-[${scale * 1.05}]`} 
            style={{ 
                top: `${top}%`, 
                left: `${left}%`, 
                transform: `translate(-50%, -50%) scale(${scale})`,
                boxShadow: `0 0 8px rgba(255, 255, 255, ${active ? 0.8 : 0.4}), 
                             0 0 15px rgba(255, 255, 255, ${active ? 0.4 : 0.1})`,
                borderRadius: '5px' 
            }}
        >
            <div className={`relative marker__label__layer marker__label__layer-3 ${active ? 'opacity-100' : 'opacity-70'}`}>
                <HexagonSVG />
                <div className={`absolute inset-0 transition-all duration-300 pointer-events-none rounded-lg ${active ? 'opacity-100 scale-100' : 'opacity-0 group-hover:opacity-100 group-hover:scale-105'}`}
                    style={{ 
                        background: 'radial-gradient(circle at center, rgba(45, 248, 114, 0.4) 0%, rgba(45, 248, 114, 0.1) 60%, transparent 100%)',
                        filter: 'blur(5px)',
                        transform: 'translateY(-2px)' 
                    }}
                />
            </div>
            <div className={`absolute w-full h-full top-0 left-0 flex items-center justify-center font-light tracking-wider z-10 whitespace-pre-line leading-tight
                             ${active ? 'text-green-400 font-bold' : 'text-white'}`}
            style={{fontSize: '0.8rem'}}>
                {labelContent}
            </div>
        </button>
    );
};
const HallOfZeroLimitsMenu = ({ mapImageUrl, onClose, onNavigate, currentPage }) => {
    const markerPositions = [
        { top: 15, left: 55, label: "INSPIRATION GARDEN", scale: 1.05 },
        { top: 30, left: 57, label: "SPRITE ZERO SUGAR®", scale: 1.05 },
        { top: 38, left: 30, label: "ORIGIN STORIES", scale: 1.0 },
        { top: 39, left: 74, label: "THE LIBRARY", scale: 1.0 },
        { top: 70, left: 37, label: "WELCOME", scale: 1.0 },
        { top: 73, left: 68, label: "FIND YOUR GIFT", scale: 1.0 },
    ];
    
    const handleMarkerClick = (label) => {
        onNavigate(label);
    };

    return (
        <div className="absolute inset-0 z-[100] bg-black/90 flex justify-center items-center backdrop-blur-sm">
            <div 
                className="relative w-full h-full bg-cover bg-center"
                style={{ 
                    backgroundImage: `url('${mapImageUrl}')`,
                }}
            >
                <button 
                    onClick={onClose}
                    className="absolute top-8 right-8 z-30 text-white text-xs tracking-widest flex items-center gap-1 opacity-70 hover:opacity-100 transition-opacity pointer-events-auto"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    CLOSE MENU
                </button>
                
                {markerPositions.map((marker, index) => (
                    // Note: 'SPRITE ZERO SUGAR®' marker is kept but will navigate to OriginPage placeholder or a no-op since the component is removed.
                    <MapMarker 
                        key={index}
                        top={marker.top} 
                        left={marker.left} 
                        label={marker.label} 
                        active={marker.label === currentPage} 
                        scale={marker.scale} 
                        onClick={() => handleMarkerClick(marker.label)}
                    />
                ))}
                <div className="absolute bottom-4 right-4 z-30 flex items-center gap-4 text-xs">
                    <div className="text-green-400 text-sm">Sprite Zero Sugar® | © MARVEL</div>
                </div>
            </div>
        </div>
    );
};
const SmallHexagon = ({ className = '' }) => {
    const [isHovered, setIsHovered] = useState(false);
    return (
        <div 
            className={`relative w-10 h-10 flex items-center justify-center pointer-events-auto ${className}`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <svg 
                width="30" 
                height="35" 
                viewBox="0 0 30 35" 
                className="cursor-pointer"
            >
                <defs>
                    <radialGradient id="shineGradient">
                        <stop offset="0%" stopColor="#ffffff" />
                        <stop offset="70%" stopColor="#e0e0e0" />
                        <stop offset="100%" stopColor="#b0b0b0" />
                    </radialGradient>
                    <filter id="innerGlow">
                        <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                        <feMerge>
                            <feMergeNode in="coloredBlur"/>
                            <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                    </filter>
                </defs>
                <polygon
                    points="15,2 28,9 28,26 15,33 2,26 2,9"
                    fill={isHovered ? "rgba(255,255,255,0.15)" : "transparent"}
                    stroke="#ffffff"
                    strokeWidth="1"
                    className="transition-all duration-300"
                    style={{
                        filter: isHovered ? 'url(#innerGlow)' : 'none'
                    }}
                />
                <circle 
                    cx="15" 
                    cy="17.5" 
                    r="3" 
                    fill="url(#shineGradient)"
                    className="transition-all duration-300"
                />
            </svg>
        </div>
    );
};
const WatchButton = ({ className = '', onClick }) => {
    return (
        <button 
            onClick={onClick}
            className={`relative group transition-all duration-300 pointer-events-auto ${className} 
            hover:shadow-[0_0_10px_rgba(255,255,255,0.8),_0_0_20px_rgba(255,255,255,0.4)]`} 
        >
            <svg className="w-[147px] h-[67px]" width="147" height="67" viewBox="0 0 147 67" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path 
                    d="M2.11712 51.5614L10.9772 60.7729C11.7313 61.5569 12.7722 62 13.8601 62H125.22C126.261 62 127.260 61.5946 128.007 60.8699L144.786 44.5783C145.562 43.8251 146 42.7898 146 41.7084V21.0152C146 20.0995 145.686 19.2116 145.11 18.4997L136.201 7.48452C135.441 6.54558 134.298 6 133.091 6H20.6398C19.6834 6 18.7586 6.34271 18.0331 6.96599L2.39333 20.4029C1.50885 21.1628 1 22.2709 1 23.4369V48.7885C1 49.8225 1.40036 50.8162 2.11712 51.5614Z" 
                    stroke="white" 
                    strokeDasharray="370 370" 
                    style={{ strokeDashoffset: 0 }} 
                    className="group-hover:animate-[dashAnimation_2s_linear_infinite]"
                />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center text-white text-sm tracking-[0.3em] font-light group-hover:text-green-400">
                <span className="mr-2">❋</span> WATCH
            </div>
        </button>
    );
};
const NavControlSVG = ({ className = '', direction = 'next' }) => (
    <div className={`ui__control__polygon__layer-3 w-14 h-14 relative group ${className} pointer-events-auto cursor-pointer`}>
        <svg className="absolute inset-0 w-full h-full transition-all duration-300 group-hover:stroke-green-400" width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M29.7216 51.7455L43.5724 46.0083C44.6751 45.5516 45.5511 44.6755 46.0078 43.5729L51.745 29.7221C52.2017 28.6194 52.2017 27.3805 51.745 26.2779L46.0078 12.4271C45.5511 11.3245 44.675 10.4484 43.5724 9.99171L29.7216 4.25451C28.619 3.79778 27.3801 3.79778 26.2774 4.2545L12.4266 9.99171C11.324 10.4484 10.4479 11.3245 10.4479 11.3245L4.25401 26.2779C3.79729 27.3806 3.79729 28.6195 4.25401 29.7221L9.99122 43.5729C10.4479 44.6755 11.324 45.5516 12.4266 46.0083L26.2774 51.7455C27.3801 52.2022 28.619 52.2022 29.7216 51.7455Z" stroke="white" strokeLinejoin="round"/>
        </svg>
        <div className={`absolute inset-0 flex items-center justify-center text-white transition-colors duration-300 group-hover:text-green-400`}>
             <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" 
                 style={{ transform: direction === 'prev' ? 'translateX(-1px) rotate(180deg)' : 'translateX(1px)' }}>
                 <path d="M4 1 L9 6 L4 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
             </svg>
        </div>
    </div>
);
const generateParticles = (count) => {
    const newParticles = [];
    for (let i = 0; i < count; i++) {
        newParticles.push({
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * 4 + 2,
            speed: Math.random() * 3 + 2,
            delay: Math.random() * 5,
            opacity: Math.random() * 0.6 + 0.5
        });
    }
    return newParticles;
};

// --- MAIN COMPONENT (REVERTED TO SINGLE PAGE) ---
export default function Origin() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [currentPage, setCurrentPage] = useState('ORIGIN STORIES');
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [particles, setParticles] = useState([]);
    const containerRef = useRef(null);
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const [videoProps, setVideoProps] = useState(null);
    // Simplified state: true when scrolled up/zoomed in, false when scrolled down/zoomed out
    const [isZoomed, setIsZoomed] = useState(false); 
    const isScrollingRef = useRef(false);

    useEffect(() => {
        setParticles(generateParticles(60));
    }, []);

    const handleMouseMove = (e) => {
        if (!containerRef.current || isMenuOpen || isPopupOpen) return; 
        const rect = containerRef.current.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        setMousePos({ x, y });
    };

    // --- SCROLL ZOOM HANDLER (NEW LOGIC) ---
    const handleWheel = (e) => {
        if (isMenuOpen || isPopupOpen) return;
        
        // Use throttling to prevent jittery zoom
        if (isScrollingRef.current) return;
        isScrollingRef.current = true;
        setTimeout(() => { isScrollingRef.current = false; }, 150); 
        
        // Scroll up (deltaY < 0) zooms in (towards me)
        if (e.deltaY < 0) {
            setIsZoomed(true);
        } 
        // Scroll down (deltaY > 0) zooms out (away from me)
        else if (e.deltaY > 0) {
            setIsZoomed(false);
        }
    };
    
    const handleMenuToggle = () => {
        setIsMenuOpen(prev => !prev);
    };

    const handleNavigate = (label) => {
        setCurrentPage(label);
        
        // Close menu after navigation unless it's the current page
        if (label === 'WELCOME' || PAGE_COMPONENTS[label] === null || label === currentPage) {
            setIsMenuOpen(false);
            if (label === 'WELCOME') {
                setCurrentPage('ORIGIN STORIES');
            }
        }
    };
    
    // --- POPUP HANDLERS (UNCHANGED) ---
    const handleWatchClick = (props) => {
        setVideoProps(props);
        setIsPopupOpen(true);
    };

    const handlePopupClose = () => {
        setIsPopupOpen(false);
        setVideoProps(null);
    };

    // --- CALCULATE DYNAMIC STYLES ---

    // 1. Zoom Level (Only affected by the new isZoomed state)
    const currentZoom = isZoomed ? SCROLL_ZOOM_MAX : SCROLL_ZOOM_MIN;
    
    // 2. Parallax calculation (The "dangle left or right" effect)
    const backgroundParallaxX = `${50 - (mousePos.x * 100 * (PARALLAX_STRENGTH_X / 100))}%`;
    const backgroundParallaxY = `${50 - (mousePos.y * 100 * (PARALLAX_STRENGTH_Y / 100))}%`;
    const backgroundPositionStyle = `${backgroundParallaxX} ${backgroundParallaxY}`;
    
    const zoomStyle = `scale(${currentZoom})`;

    return (
        <div
            ref={containerRef}
            className="relative w-full h-screen overflow-hidden bg-black"
            onMouseMove={handleMouseMove}
            onWheel={handleWheel} // New scroll handler
        >
            
            {/* --- 1. BACKGROUND LAYER (Parallax & Zoom) --- */}
            <div 
                className="absolute inset-0"
            >
                <div
                    className="w-full h-full bg-center"
                    style={{
                        backgroundImage: `url('${BACKGROUND_IMAGE_URL}')`,
                        backgroundSize: 'contain', 
                        backgroundRepeat: 'no-repeat',
                        // Smooth Parallax/Dangle applied here
                        backgroundPosition: backgroundPositionStyle, 
                        // Added transform for smooth zoom and kept position transition for smooth dangle
                        transition: 'background-position 0.3s ease-out, transform 0.3s ease-out', 
                        transform: zoomStyle,
                        transformOrigin: 'center center',
                    }}
                />
            </div>
            
            {/* --- 2. ORIGIN UI OVERLAY LAYER --- */}
            {currentPage === 'ORIGIN STORIES' && !isMenuOpen && !isPopupOpen && (
                <div className="absolute inset-0 pointer-events-none z-30 font-sans text-white">
                    {/* ... (UI elements like logo, title, buttons) ... */}
                    <div className="absolute top-6 left-6 z-20">
                        <div className="font-bold">
                            <div className="text-[10px] tracking-widest mb-0.5 text-white">THE</div>
                            <div className="text-xl tracking-tight leading-none">
                                <span className="text-white" style={{ textShadow: '0 0 20px rgba(34, 197, 94, 0.8), 0 0 40px rgba(34, 197, 94, 0.5)' }}>HALL</span>
                                <span className="text-[10px] font-light mx-1.5 text-white">OF</span>
                            </div>
                            <div className="text-xl tracking-tight leading-none text-white" style={{ textShadow: '0 0 20px rgba(34, 197, 94, 0.8), 0 0 40px rgba(34, 197, 94, 0.5)' }}>
                                ZERO LIMITS
                            </div>
                        </div>
                    </div>
                    <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-center pointer-events-auto">
                        <h2 
                            className="text-xl md:text-2xl font-extrabold tracking-widest uppercase mb-1" 
                            style={{
                                color: 'white',
                                textShadow: '0 0 30px rgba(34, 197, 94, 1), 0 0 60px rgba(34, 197, 94, 0.8), 0 0 90px rgba(34, 197, 94, 0.5)'
                            }}
                        >
                            ORIGIN<br/>STORIES
                        </h2>
                        <p 
                            className="text-xs md:text-sm font-mono tracking-widest text-white opacity-90"
                            style={{
                                textShadow: '0 0 5px rgba(34, 197, 94, 0.7)' 
                            }}
                        >
                            FIND YOUR INSPIRATION
                        </p>
                    </div>
                    <div className="absolute left-8 top-1/2 -translate-y-1/2 z-20 flex items-center gap-2">
                        <span className="text-white text-sm tracking-wider font-light transition-colors duration-300 group-hover:text-green-400">PREV</span>
                        <NavControlSVG direction="prev" />
                    </div>
                    <div className="absolute right-8 top-1/2 -translate-y-1/2 z-20 flex items-center gap-2">
                        <NavControlSVG direction="next" />
                        <span className="text-white text-sm tracking-wider font-light transition-colors duration-300 group-hover:text-green-400">NEXT</span>
                    </div>
                    <div className="absolute flex items-center gap-2 z-20" style={{ left: '21.5%', top: '48%' }}> 
                        <SmallHexagon />
                        <div className="w-12 h-[1px] bg-white/50" />
                        <WatchButton 
                            onClick={() => handleWatchClick({ 
                                videoUrl: "/video1.mp4", 
                                posterImage: "/hannah-poster.png", 
                                name: "HANNAH", 
                                lastName: "BEACHLER", 
                                title: "PRODUCTION DESIGNER",
                                tagline: "Bringing your whole self to every project"
                            })} 
                        />
                    </div>
                    <div className="absolute flex items-center gap-2 z-20" style={{ left: '38%', top: '53%' }}> 
                        <SmallHexagon />
                        <div className="w-12 h-[1px] bg-white/50" />
                        <WatchButton 
                            onClick={() => handleWatchClick({ 
                                videoUrl: "/video2.mp4", 
                                posterImage: "/hannah-poster.png", 
                                name: "CHLOE", 
                                lastName: "CAO", 
                                title: "FILM DIRECTOR",
                                tagline: "The journey is the story."
                            })}
                        />
                    </div>
                    <div className="absolute flex items-center gap-2 z-20" style={{ left: '57%', top: '55%' }}> 
                        <SmallHexagon />
                        <div className="w-12 h-[1px] bg-white/50" />
                        <WatchButton 
                            onClick={() => handleWatchClick({ 
                                videoUrl: "/video3.mp4", 
                                posterImage: "/hannah-poster.png", 
                                name: "ANNA", 
                                lastName: "AKANA", 
                                title: "ACTOR & CREATOR",
                                tagline: "Inspiring action through narrative."
                            })}
                        />
                    </div>
                    <div className="absolute bottom-8 right-8 z-20 flex items-center gap-4 text-white text-xs">
                        <div className="text-green-400">Sprite Zero Sugar® | © MARVEL</div>
                    </div>
                </div>
            )}
            
            {/* --- PARTICLE LAYERS (UNCHANGED) --- */}
            <div className="absolute inset-0 pointer-events-none z-10">
                {particles.map((particle) => (
                    <div
                        key={particle.id}
                        className="absolute rounded-full bg-green-400"
                        style={{
                            left: `${particle.x}%`,
                            width: `${particle.size}px`,
                            height: `${particle.size}px`,
                            opacity: particle.opacity,
                            animation: `particleFall ${particle.speed}s linear infinite`,
                            animationDelay: `${particle.delay}s`,
                            boxShadow: `0 0 ${particle.size * 3}px rgba(34, 197, 94, 1), 0 0 ${particle.size * 6}px rgba(34, 197, 94, 0.8), 0 0 ${particle.size * 9}px rgba(34, 197, 94, 0.4)`,
                            filter: 'brightness(1.5)'
                        }}
                    />
                ))}
            </div>

            <div className="absolute inset-0 pointer-events-none z-10">
                {particles.slice(0, 30).map((particle) => (
                    <div
                        key={`star-${particle.id}`}
                        className="absolute"
                        style={{
                            left: `${particle.x}%`,
                            top: `${particle.y}%`,
                            animation: `particleTwinkle 5s ease-in-out infinite`,
                            animationDelay: `${particle.delay}s`,
                            filter: 'drop-shadow(0 0 3px rgba(34, 197, 94, 1)) drop-shadow(0 0 6px rgba(34, 197, 94, 0.8))'
                        }}
                    >
                        <svg width="12" height="12" viewBox="0 0 12 12" className="text-green-400">
                            <path d="M6 0 L6.8 4.2 L11 5 L7.5 6.5 L6 11 L4.5 6.5 L1 5 L5.2 4.2 Z" fill="currentColor" opacity={particle.opacity} />
                        </svg>
                    </div>
                ))}
            </div>
            
            {/* --- CONDITIONAL PAGE CONTENT LAYER --- */}
            {/* Show other placeholder pages only if navigated via menu */}
            {
                PAGE_COMPONENTS[currentPage] && currentPage !== 'ORIGIN STORIES' && (
                    <div className="absolute inset-0 z-[150]">
                        {(() => {
                            const Component = PAGE_COMPONENTS[currentPage];
                            return <Component />;
                        })()}
                    </div>
                )
            }

            {/* Top Right Menu Button */}
            <div className="absolute top-8 right-8 z-50 pointer-events-auto">
                <button 
                    onClick={handleMenuToggle}
                    className="relative w-14 h-14 border-2 border-white/30 rounded-xl flex items-center justify-center bg-black/20 transition-all duration-300 group hover:bg-black/40 hover:border-transparent hover:shadow-[0_0_20px_rgba(34,197,94,0.9)]">
                    <div className="flex flex-col gap-1.5 z-20">
                        <div className="w-6 h-0.5 bg-green-400"></div>
                        <div className="w-6 h-0.5 bg-green-400"></div>
                        <div className="w-6 h-0.5 bg-green-400"></div>
                    </div>
                </button>
            </div>
            
            {/* --- CONDITIONAL MENU OVERLAY --- */}
            {isMenuOpen && (
                <HallOfZeroLimitsMenu
                    mapImageUrl={mapImageUrl}
                    onClose={() => handleNavigate(currentPage)}
                    onNavigate={handleNavigate}
                    currentPage={currentPage}
                />
            )}
            
            {/* --- CONDITIONAL VIDEO POPUP OVERLAY --- */}
            {isPopupOpen && videoProps && (
                <VideoHexagonOverlay
                    {...videoProps}
                    onClose={handlePopupClose}
                />
            )}

            {/* CSS Animations (UNCHANGED) */}
            <style>{`
                @keyframes particleFall {
                    0% { transform: translateY(-100vh) translateX(0) rotate(0deg); opacity: 0; }
                    10% { opacity: 1; }
                    90% { opacity: 1; }
                    100% { transform: translateY(100vh) translateX(30px) rotate(360deg); opacity: 0; }
                }
                @keyframes particleTwinkle {
                    0%, 100% { opacity: 0.4; transform: scale(1) rotate(0deg); }
                    50% { opacity: 1; transform: scale(1.8) rotate(180deg); }
                }
                @keyframes dashAnimation {
                    from { stroke-dashoffset: 0; }
                    to { stroke-dashoffset: 740; }
                }
            `}</style>
        </div>
    );
}