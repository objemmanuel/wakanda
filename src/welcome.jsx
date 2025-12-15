import { useState, useEffect, useRef } from 'react';
import Origin from './origin.jsx';
import Sprite from './sprite.jsx';
import Gift from './gift.jsx';


const PlaceholderPage = ({ title, color }) => (
    <div className={`absolute inset-0 z-[150] bg-${color}-900/90 flex flex-col justify-center items-center text-white text-5xl font-bold`}>
        <div className={`text-4xl text-${color}-400 mb-4`}>-- {title} --</div>
        <div className="text-xl font-light">Content from {title.toLowerCase().replace(/\s/g, '').replace(/®/g, '')}.jsx</div>
        <div className="text-sm mt-10">This component is a placeholder. Replace it with your actual page component import.</div>
    </div>
);

const Garden = () => <PlaceholderPage title="INSPIRATION GARDEN" color="green" />;
//const Sprite = () => <PlaceholderPage title="SPRITE ZERO SUGAR®" color="blue" />;
const Library = () => <PlaceholderPage title="THE LIBRARY" color="purple" />;
//const Gift = () => <PlaceholderPage title="FIND YOUR GIFT" color="yellow" />;
//const Origin = () => <PlaceholderPage title="ORIGIN STORIES" color="red" />;
// Welcome component is already defined, so it will be the default view.

// Map the marker labels to the correct component
const PAGE_COMPONENTS = {
    "INSPIRATION GARDEN": Garden,
    "SPRITE ZERO SUGAR®": Sprite,
    "THE LIBRARY": Library,
    "FIND YOUR GIFT": Gift,
    "ORIGIN STORIES": Origin,
    "WELCOME": null, // 'WELCOME' marker will close the menu and show the default Welcome content.
};

// ====================================================================
// --- HELPER COMPONENTS FOR THE MAP OVERLAY (Defined outside Welcome) ---
// ====================================================================

// Reusable SVG for the hexagonal marker button background
const HexagonSVG = () => (
    // Corrected dimensions: width="147" height="67" viewBox="0 0 147 67"
    <svg className="marker__label__svg" width="147" height="67" viewBox="0 0 147 67" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Inner lines for the glow effect, styled with a green color */}
        <path d="M20 1H31" stroke="#2DF872" strokeLinecap="round"></path>
        <path d="M104 66H111" stroke="#2DF872" strokeLinecap="round"></path>
        <path d="M98 66H100" stroke="#2DF872" strokeLinecap="round"></path>

        {/* The main hexagonal path, visually centered in the 67 height container */}
        <path 
            d="M125 1H22C19.8 1 18 2.8 18 5L1 33.5C1 35.7 2.8 37.5 5 37.5H142.5C144.7 37.5 146.5 35.7 146.5 33.5L129 5C129 2.8 127.2 1 125 1Z" 
            transform="translate(0, 14.75)" // Centering the original 37.5-tall path in the new 67-tall SVG
            stroke="white" 
            strokeOpacity="0.8" 
            fill="none"
        />
    </svg>
);

// Component for a single interactive map marker
const MapMarker = ({ top, left, label, active = false, scale = 1.0, onClick }) => {
    // 1. Convert label to uppercase
    const uppercaseLabel = label.toUpperCase();
    
    let labelContent = uppercaseLabel;

    // 2. Apply custom separation logic for specific markers
    if (uppercaseLabel === "SPRITE ZERO SUGAR®") {
        // "SPRITE" \n "ZERO SUGAR®"
        labelContent = "SPRITE\nZERO SUGAR®";
    } else if (uppercaseLabel === "FIND YOUR GIFT") {
        // "FIND YOUR" \n "GIFT"
        labelContent = "FIND YOUR\nGIFT";
    } else {
        // For all other labels (like "INSPIRATION GARDEN", "ORIGIN STORIES", etc.), 
        // we revert to the word-by-word stacking 
        labelContent = uppercaseLabel.replace(/\s/g, '\n');
    }
    
    return (
        <button
            onClick={onClick}
            // Add persistent white glow (adjust opacity for active/inactive state)
            className={`absolute group text-white text-center transition-transform duration-300 hover:scale-[${scale * 1.05}]`} 
            style={{ 
                top: `${top}%`, 
                left: `${left}%`, 
                transform: `translate(-50%, -50%) scale(${scale})`,
                // Applying the white glow effect
                boxShadow: `0 0 8px rgba(255, 255, 255, ${active ? 0.8 : 0.4}), 
                             0 0 15px rgba(255, 255, 255, ${active ? 0.4 : 0.1})`,
                borderRadius: '5px' // To contain the glow slightly
            }}
        >
            {/* Marker Polygon/Hexagon */}
            <div className={`relative marker__label__layer marker__label__layer-3 ${active ? 'opacity-100' : 'opacity-70'}`}>
                <HexagonSVG />
                {/* Green Glow effect on hover/active */}
                <div className={`absolute inset-0 transition-all duration-300 pointer-events-none rounded-lg ${active ? 'opacity-100 scale-100' : 'opacity-0 group-hover:opacity-100 group-hover:scale-105'}`}
                    style={{ 
                        background: 'radial-gradient(circle at center, rgba(45, 248, 114, 0.4) 0%, rgba(45, 248, 114, 0.1) 60%, transparent 100%)',
                        filter: 'blur(5px)',
                        transform: 'translateY(-2px)' // Slight lift for depth
                    }}
                />
            </div>

            {/* Text Label: Use whitespace-pre-line to respect the \n line breaks and stack words */}
            <div className={`absolute w-full h-full top-0 left-0 flex items-center justify-center font-light tracking-wider z-10 whitespace-pre-line leading-tight
                             ${active ? 'text-green-400 font-bold' : 'text-white'}`}
            style={{fontSize: '0.8rem'}}>
                {labelContent}
            </div>
        </button>
    );
};


const HallOfZeroLimitsMenu = ({ mapImageUrl, onClose, onNavigate }) => {
    // Big Marker Positions - These are the END points for the lines
    const markerPositions = [
        // top, left, label, scale (for big marker)
        { top: 15, left: 55, label: "INSPIRATION GARDEN", scale: 1.05 },
        { top: 30, left: 57, label: "SPRITE ZERO SUGAR®", scale: 1.05 },
        { top: 38, left: 30, label: "ORIGIN STORIES", scale: 1.0 },
        { top: 39, left: 74, label: "THE LIBRARY", scale: 1.0 },
        { top: 70, left: 37, label: "WELCOME", active: true, scale: 1.0 },
        { top: 73, left: 68, label: "FIND YOUR GIFT", scale: 1.0 },
    ];
    
    const handleMarkerClick = (label) => {
        onNavigate(label); // Pass the label to the parent for navigation
    };

    return (
        // Menu overlay must have the highest z-index
        <div className="absolute inset-0 z-[100] bg-black/90 flex justify-center items-center backdrop-blur-sm">
            <div 
                // Ensures the background image covers the entire screen
                className="relative w-full h-full bg-cover bg-center"
                style={{ 
                  backgroundImage: `url('${mapImageUrl}')`,
                }}
            >
                {/* --- TOP RIGHT CLOSE MENU BUTTON --- */}
                <button 
                    onClick={onClose} // This button closes the menu
                    className="absolute top-8 right-8 z-30 text-white text-xs tracking-widest flex items-center gap-1 opacity-70 hover:opacity-100 transition-opacity"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    CLOSE MENU
                </button>
                
                {/* --- MAP MARKERS --- */}
                {markerPositions.map((marker, index) => (
                    <MapMarker 
                        key={index}
                        top={marker.top} 
                        left={marker.left} 
                        label={marker.label} 
                        active={marker.active} 
                        scale={marker.scale} 
                        onClick={() => handleMarkerClick(marker.label)} // Pass label to the click handler
                    />
                ))}

                {/* --- BOTTOM RIGHT LOGOS/FOOTER --- */}
                <div className="absolute bottom-4 right-4 z-30 flex items-center gap-4 text-xs">
                    <div className="text-green-400 text-sm">Sprite Zero Sugar® | © MARVEL</div>
                </div>
            </div>
        </div>
    );
}


// ====================================================================
// --- MAIN WELCOME COMPONENT (Integrated with Menu Logic & Pages) ---
// ====================================================================

export default function Welcome() {
    // 'currentPage' holds the component to display (e.g., Garden, Sprite, or null for default Welcome view)
    const [currentPage, setCurrentPage] = useState(null); 
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [particles, setParticles] = useState([]);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const bgRef = useRef(null);

    // Replace these with your actual image URLs
    const backgroundImage = "/firstscene.png"; // Your welcome scene background
    const mapImageUrl = "/menu.png"; // The map background image
    
    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    // Handler to navigate to a new page component
    const handleNavigation = (label) => {
        const PageComponent = PAGE_COMPONENTS[label];
        setCurrentPage(() => PageComponent); // Set the page component function itself
        setIsMenuOpen(false); // Close the menu automatically
    };
    
    // Determine which component to render
    const CurrentPageContent = currentPage;
    
    // Parallax and particles logic remains the same
    useEffect(() => {
        const handleMouseMove = (e) => {
            if (!isMenuOpen && !currentPage) { // Only do parallax on the default Welcome page
                const x = (e.clientX / window.innerWidth - 0.5) * 2;
                const y = (e.clientY / window.innerHeight - 0.5) * 2;
                setMousePosition({ x, y });
            }
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [isMenuOpen, currentPage]);

    useEffect(() => {
        const generateParticles = () => {
            const newParticles = [];
            for (let i = 0; i < 50; i++) {
                newParticles.push({
                    id: Math.random(),
                    x: Math.random() * 100,
                    delay: Math.random() * 5,
                    duration: 3 + Math.random() * 4,
                    size: 2 + Math.random() * 3,
                });
            }
            setParticles(newParticles);
        };

        generateParticles();
    }, []);

    // If a specific page is selected, render it and nothing else from the main scene
    if (CurrentPageContent) {
        return <CurrentPageContent />;
    }
    
    // Default Welcome Scene Render
    return (
        <div className="relative w-full h-screen overflow-hidden bg-black">
            {/* Animated Background with Parallax */}
            <div
                ref={bgRef}
                className="absolute inset-0 transition-transform duration-500 ease-out"
                style={{
                    // Freeze parallax when menu is open for smoother transition
                    transform: isMenuOpen ? 'translate(0px, 0px) scale(1.0)' : `translate(${mousePosition.x * 20}px, ${mousePosition.y * 20}px) scale(1.1)`,
                    backgroundImage: `url('${backgroundImage}')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                }}
            />

            {/* Green Particle Rain Effect - MUST HAVE pointer-events-none */}
            <div className="absolute inset-0 pointer-events-none">
                {particles.map((particle) => (
                    <div
                        key={particle.id}
                        className="absolute animate-fall"
                        style={{
                            left: `${particle.x}%`,
                            top: '-10px',
                            width: `${particle.size}px`,
                            height: `${particle.size}px`,
                            background: 'radial-gradient(circle, rgba(34, 197, 94, 0.9) 0%, rgba(34, 197, 94, 0.3) 50%, transparent 100%)',
                            borderRadius: '50%',
                            boxShadow: '0 0 10px rgba(34, 197, 94, 0.8), 0 0 20px rgba(34, 197, 94, 0.4)',
                            animation: `fall ${particle.duration}s linear ${particle.delay}s infinite`,
                        }}
                    />
                ))}
            </div>

            {/* Overlay gradient for depth - MUST HAVE pointer-events-none */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40 pointer-events-none" />

            {/* Top Left Logo (Retained for the main scene) */}
            <div className="absolute top-6 left-6 z-10">
                <div className="font-bold">
                    <div className="text-[10px] tracking-widest mb-0.5 text-white">THE</div>
                    <div className="text-xl tracking-tight leading-none">
                        <span className="text-white" style={{ textShadow: '0 0 20px rgba(34, 197, 94, 0.8), 0 0 40px rgba(34, 197, 94, 0.5), 0 0 60px rgba(34, 197, 94, 0.3)' }}>HALL</span>
                        <span className="text-[10px] font-light mx-1.5 text-white">OF</span>
                    </div>
                    <div className="text-xl tracking-tight leading-none text-white" style={{ textShadow: '0 0 20px rgba(34, 197, 94, 0.8), 0 0 40px rgba(34, 197, 94, 0.5), 0 0 60px rgba(34, 197, 94, 0.3)' }}>
                        ZERO LIMITS
                    </div>
                </div>
            </div>

            {/* Top Right Menu Icon (Navigation) - Z-INDEX z-50 for guaranteed clickability */}
            <div className="absolute top-8 right-8 z-50"> 
                <button 
                    onClick={toggleMenu} 
                    className="relative w-14 h-14 border-2 border-white/30 rounded-xl flex items-center justify-center bg-black/20 transition-all duration-300 group hover:bg-black/40 hover:border-transparent hover:shadow-[0_0_20px_rgba(34,197,94,0.9),_0_0_40px_rgba(34,197,94,0.4)]"
                    style={{ transition: 'all 300ms ease-in-out' }}
                >
                    <div 
                        className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                        style={{ 
                            background: 'radial-gradient(circle at center, rgba(34, 197, 94, 0.8) 0%, rgba(34, 197, 94, 0.3) 60%, transparent 100%)',
                            filter: 'blur(7px)',
                        }}
                    >
                    </div>
                    <div className="flex flex-col gap-1.5 z-20 transition-all duration-300 group-hover:drop-shadow-[0_0_15px_rgba(34,197,94,1)]">
                        <div className="w-6 h-0.5 bg-green-400"></div>
                        <div className="w-6 h-0.5 bg-green-400"></div>
                        <div className="w-6 h-0.5 bg-green-400"></div>
                    </div>
                </button>
            </div>

            {/* Center Title */}
            <div className="absolute inset-0 flex items-end justify-center pb-5 z-10">
                <div className="text-center">
                    <h1 className="text-3xl font-bold tracking-wide mb-2 leading-tight text-white" style={{ textShadow: '0 0 20px rgba(34, 197, 94, 0.8), 0 0 40px rgba(34, 197, 94, 0.5), 0 0 60px rgba(34, 197, 94, 0.3)' }}>
                        THE HALL OF<br />ZERO LIMITS
                    </h1>
                    <p className="text-white text-sm tracking-[0.3em] font-light mt-2">WELCOME</p>
                </div>
            </div>

            {/* Right Side Next Button */}
            <div className="absolute right-8 top-1/2 -translate-y-1/2 z-10">
                <button className="flex flex-col items-center gap-2 group">
                    <div className="text-white text-xs tracking-[0.3em] font-light transition-colors duration-300 group-hover:text-green-400">NEXT</div>
                    <div className="relative w-[110px] h-[110px]">
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            style={{ background: 'radial-gradient(circle at center, rgba(34, 197, 94, 0.5) 0%, rgba(34, 197, 94, 0.1) 60%, transparent 100%)', clipPath: 'polygon(50% 0%, 85% 15%, 100% 50%, 85% 85%, 50% 100%, 15% 85%, 0% 50%, 15% 15%)', filter: 'blur(10px)' }}>
                        </div>
                        <svg className="absolute inset-0 w-full h-full opacity-40 transition-all duration-300 group-hover:stroke-green-400 group-hover:drop-shadow-[0_0_15px_rgba(34,197,94,0.6)]" width="218" height="218" viewBox="0 0 218 218" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M107.278 216.745L34.0301 186.405C32.9275 185.949 32.0515 185.072 31.5947 183.97L1.2545 110.722C0.797769 109.619 0.79777 108.381 1.2545 107.278L31.5947 34.0301C32.0515 32.9275 32.9275 32.0515 34.0301 31.5947L107.278 1.25451C108.381 0.797781 109.619 0.797781 110.722 1.25451L183.97 31.5948C185.073 32.0515 185.949 32.9275 186.405 34.0301L216.746 107.278C217.202 108.381 217.202 109.619 216.746 110.722L186.405 183.97C185.949 185.073 185.073 185.949 183.97 186.405L110.722 216.745C109.619 217.202 108.381 217.202 107.278 216.745Z" stroke="white" vectorEffect="non-scaling-stroke" strokeLinejoin="round"/>
                        </svg>
                        <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14" width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M29.9134 52.2074C28.6883 52.7149 27.3117 52.7149 26.0866 52.2074L12.2357 46.4702C11.0106 45.9628 10.0372 44.9894 9.52976 43.7642L3.79256 29.9134C3.28509 28.6883 3.28509 27.3117 3.79256 26.0866L9.52977 12.2357C10.0372 11.0106 11.0106 10.0372 12.2357 9.52977L26.0866 3.79257C27.3117 3.2851 28.6883 3.2851 29.9134 3.79257L43.7643 9.52977C44.9894 10.0372 45.9628 11.0106 46.4702 12.2358L52.2074 26.0866C52.7149 27.3117 52.7149 28.6883 52.2074 29.9134L46.4702 43.7643C45.9628 44.9894 44.9894 45.9628 43.7643 46.4702L29.9134 52.2074Z" fill="#08110A" fillOpacity="0.6"/>
                            <path d="M29.7216 54.7455L45.6938 48.1296C46.7964 47.6729 47.6724 46.7969 48.1291 45.6942L54.745 29.7221C55.2017 28.6194 55.2017 27.3805 54.745 26.2779L48.1291 10.3058C47.6724 9.20314 46.7964 8.32711 45.6937 7.87038L29.7216 1.2545C28.619 0.79778 27.3801 0.797781 26.2774 1.2545L10.3053 7.87039C9.20265 8.32711 8.32662 9.20314 7.86989 10.3058L1.25401 26.2779C0.797288 27.3806 0.79729 28.6195 1.25401 29.7221L7.8699 45.6942C8.32662 46.7969 9.20265 47.6729 10.3053 48.1296L26.2774 54.7455C27.3801 55.2022 28.619 55.2022 29.7216 54.7455Z" stroke="white" strokeOpacity="0.2" strokeLinejoin="round"/>
                        </svg>
                        <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 transition-all duration-300 group-hover:stroke-green-400 group-hover:drop-shadow-[0_0_15px_rgba(34,197,94,0.6)]" width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M29.7216 51.7455L43.5724 46.0083C44.6751 45.5516 45.5511 44.6755 46.0078 43.5729L51.745 29.7221C52.2017 28.6194 52.2017 27.3805 51.745 26.2779L46.0078 12.4271C45.5511 11.3245 44.675 10.4484 43.5724 9.99171L29.7216 4.25451C28.619 3.79778 27.3801 3.79778 26.2774 4.2545L12.4266 9.99171C11.324 10.4484 10.4479 11.3245 9.99122 12.4271L4.25401 26.2779C3.79729 27.3806 3.79729 28.6195 4.25401 29.7221L9.99122 43.5729C10.4479 44.6755 11.324 45.5516 12.4266 46.0083L26.2774 51.7455C27.3801 52.2022 28.619 52.2022 29.7216 51.7455Z" stroke="white" strokeLinejoin="round"/>
                        </svg>
                        <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[18px] h-[13px] text-white transition-all duration-300 group-hover:text-green-400 group-hover:drop-shadow-[0_0_15px_rgba(34,197,94,1)]" width="18" height="13" viewBox="0 0 18 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M5 2.26904C6.32172 3.2154 10.0474 6.27714 9.99954 6.55548C9.82715 7.5575 6.03439 10.2296 5 10.7306" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M11.5008 1.5C13.087 2.62923 17.0002 6.27996 17.0002 6.51812C17.0002 7.15217 12.2416 10.9022 11.0002 11.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M16 6.88464L1 6.88464" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                        </svg>
                    </div>
                    <div className="text-white text-xs tracking-[0.2em] font-light opacity-50 transition-opacity duration-300 group-hover:opacity-0">NEXT</div>
                </button>
            </div>

            {/* Bottom Right Logos */}
            <div className="absolute bottom-8 right-8 z-10 flex items-center gap-6">
                <div className="text-white text-2xl font-bold">Sprite</div>
                <div className="text-white text-xs">
                    <div className="font-bold">BLACK PANTHER</div>
                    <div className="font-light">WAKANDA FOREVER</div>
                </div>
                <div className="text-green-400 text-sm">Sprite Zero Sugar® | © MARVEL</div>
            </div>

            {/* --- CONDITIONAL MENU OVERLAY --- */}
            {isMenuOpen && <HallOfZeroLimitsMenu mapImageUrl={mapImageUrl} onClose={toggleMenu} onNavigate={handleNavigation} />}

            {/* CSS Animations */}
            <style>{`
                @keyframes fall {
                    0% {
                        transform: translateY(0) rotate(0deg);
                        opacity: 0;
                    }
                    10% {
                        opacity: 1;
                    }
                    90% {
                        opacity: 1;
                    }
                    100% {
                        transform: translateY(110vh) rotate(360deg);
                        opacity: 0;
                    }
                }

                .animate-fall {
                    will-change: transform, opacity;
                }
            `}</style>
        </div>
    );
}