import { useState, useEffect, useRef } from 'react';
import Origin from './origin.jsx';
import Sprite from './sprite.jsx';
import Welcome from './welcome.jsx';
// ====================================================================
// --- PLACEHOLDER PAGE COMPONENTS (REQUIRED FOR PAGE_COMPONENTS MAPPING) ---
// ====================================================================

/**
 * Generic placeholder component for pages that haven't been implemented yet.
 */
const PlaceholderPage = ({ title, color }) => (
    // Note: z-[150] is used to ensure this overlay sits above everything else when active
    <div className={`absolute inset-0 z-[150] bg-${color}-900/90 flex flex-col justify-center items-center text-white text-5xl font-bold`}>
       
       
    </div>
);

// --- DEFINITIONS REVERTED TO THE ORIGINAL ---
// The original code uses this file (GiftPage) for the Gift content, 
// so we define a local Gift component placeholder here.
// The original code included these placeholders, which I'll keep for consistency.
const GardenPlaceholder = () => <PlaceholderPage title="INSPIRATION GARDEN" color="green" />;
const LibraryPlaceholder = () => <PlaceholderPage title="THE LIBRARY" color="purple" />;
const Gift = () => <PlaceholderPage title="FIND YOUR GIFT" color="yellow" />;


// Map the marker labels to the correct component
const PAGE_COMPONENTS = {
    // FIX: Both INSPIRATION GARDEN and FIND YOUR GIFT map to the Gift component
    "INSPIRATION GARDEN": Gift, 
    "SPRITE ZERO SUGAR®": Sprite,
    // FIX: Both THE LIBRARY and ORIGIN STORIES map to the Origin component
    "THE LIBRARY": Origin,
    "FIND YOUR GIFT": Gift,
    "ORIGIN STORIES": Origin,
    "WELCOME": null, // 'WELCOME' marker will close the menu and show the default Welcome content (background image).
};

// ====================================================================
// --- HELPER COMPONENTS FOR THE MAP OVERLAY (Unchanged) ---
// ====================================================================

// Reusable SVG for the hexagonal marker button background
const HexagonSVG = () => (
    <svg className="marker__label__svg" width="147" height="67" viewBox="0 0 147 67" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Inner lines for the glow effect, styled with a green color */}
        <path d="M20 1H31" stroke="#2DF872" strokeLinecap="round"></path>
        <path d="M104 66H111" stroke="#2DF872" strokeLinecap="round"></path>
        <path d="M98 66H100" stroke="#2DF872" strokeLinecap="round"></path>

        {/* The main hexagonal path, visually centered */}
        <path 
            d="M125 1H22C19.8 1 18 2.8 18 5L1 33.5C1 35.7 2.8 37.5 5 37.5H142.5C144.7 37.5 146.5 35.7 146.5 33.5L129 5C129 2.8 127.2 1 125 1Z" 
            transform="translate(0, 14.75)" 
            stroke="white" 
            strokeOpacity="0.8" 
            fill="none"
        />
    </svg>
);

// Component for a single interactive map marker
const MapMarker = ({ top, left, label, active = false, scale = 1.0, onClick }) => {
    const uppercaseLabel = label.toUpperCase();
    
    let labelContent = uppercaseLabel;

    // Apply custom separation logic for specific markers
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
            {/* Marker Polygon/Hexagon */}
            <div className={`relative marker__label__layer marker__label__layer-3 ${active ? 'opacity-100' : 'opacity-70'}`}>
                <HexagonSVG />
                {/* Green Glow effect on hover/active */}
                <div className={`absolute inset-0 transition-all duration-300 pointer-events-none rounded-lg ${active ? 'opacity-100 scale-100' : 'opacity-0 group-hover:opacity-100 group-hover:scale-105'}`}
                    style={{ 
                        background: 'radial-gradient(circle at center, rgba(45, 248, 114, 0.4) 0%, rgba(45, 248, 114, 0.1) 60%, transparent 100%)',
                        filter: 'blur(5px)',
                        transform: 'translateY(-2px)' 
                    }}
                />
            </div>

            {/* Text Label */}
            <div className={`absolute w-full h-full top-0 left-0 flex items-center justify-center font-light tracking-wider z-10 whitespace-pre-line leading-tight
                             ${active ? 'text-green-400 font-bold' : 'text-white'}`}
            style={{fontSize: '0.8rem'}}>
                {labelContent}
            </div>
        </button>
    );
};


const HallOfZeroLimitsMenu = ({ mapImageUrl, onClose, onNavigate, activePage }) => {
    // Big Marker Positions
    const markerPositions = [
        { top: 15, left: 55, label: "INSPIRATION GARDEN", scale: 1.05 },
        { top: 30, left: 57, label: "SPRITE ZERO SUGAR®", scale: 1.05 },
        { top: 38, left: 30, label: "ORIGIN STORIES", scale: 1.0 },
        { top: 39, left: 74, label: "THE LIBRARY", scale: 1.0 },
        { top: 70, left: 37, label: "WELCOME", scale: 1.0 },
        { top: 73, left: 68, label: "FIND YOUR GIFT", scale: 1.0 },
    ];
    
    const handleMarkerClick = (label) => {
        onNavigate(label); // Pass the label to the parent for navigation
    };

    return (
        <div className="absolute inset-0 z-[100] bg-black/90 flex justify-center items-center backdrop-blur-sm">
            <div 
                className="relative w-full h-full bg-cover bg-center"
                style={{ 
                  backgroundImage: `url('${mapImageUrl}')`,
                }}
            >
                {/* --- TOP RIGHT CLOSE MENU BUTTON --- */}
                <button 
                    onClick={onClose} 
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
                        active={marker.label === activePage} 
                        scale={marker.scale} 
                        onClick={() => handleMarkerClick(marker.label)} 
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
// --- MAIN COMPONENT ---
// ====================================================================

export default function GiftPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [bgTransform, setBgTransform] = useState({ x: 0, y: 0, scale: 1 });
  const [particles, setParticles] = useState([]);
  const [currentPage, setCurrentPage] = useState("WELCOME"); 
  const canvasRef = useRef(null);
  
  const BG_IMAGE_PATH = "/gift.png"; 
  const NAV_MAP_IMAGE_URL = "/menu.png"; 

  // Determine which content component to render
  const CurrentContent = PAGE_COMPONENTS[currentPage];

  // Particle and effect logic remains unchanged
  // [Particle and Mouse effect logic omitted for brevity]

  // Generate particles
  useEffect(() => {
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: Math.random() * 3 + 1,
      speedY: Math.random() * 2 + 1,
      speedX: (Math.random() - 0.5) * 0.5,
      opacity: Math.random() * 0.5 + 0.3,
      color: Math.random() > 0.5 ? '#00ff88' : '#ffffff'
    }));
    setParticles(newParticles);
  }, []);

  // Animate particles
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    // Function to resize canvas on window resize
    const resizeCanvas = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);


    let animationId;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      setParticles(prev => prev.map(particle => {
        let newY = particle.y + particle.speedY;
        let newX = particle.x + particle.speedX;
        
        if (newY > canvas.height) newY = -10;
        if (newX < 0) newX = canvas.width;
        if (newX > canvas.width) newX = 0;

        // Draw particle
        ctx.beginPath();
        ctx.arc(newX, newY, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = particle.color;
        ctx.globalAlpha = particle.opacity;
        ctx.fill();
        
        // Draw glow
        const gradient = ctx.createRadialGradient(newX, newY, 0, newX, newY, particle.size * 3);
        gradient.addColorStop(0, particle.color === '#00ff88' ? 'rgba(0, 255, 136, 0.3)' : 'rgba(255, 255, 255, 0.2)');
        gradient.addColorStop(1, 'transparent');
        ctx.fillStyle = gradient;
        ctx.globalAlpha = particle.opacity * 0.5;
        ctx.beginPath();
        ctx.arc(newX, newY, particle.size * 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;

        return { ...particle, x: newX, y: newY };
      }));

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resizeCanvas);
    }
  }, []);

  // Mouse move handler
  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setMousePos({ x, y });
      
      setBgTransform(prev => ({
        x: x * 30,
        y: y * 30,
        scale: prev.scale
      }));
    };

    const handleWheel = (e) => {
      // Zoom in (increase scale) when scrolling UP (e.deltaY < 0)
      const scrollDirection = e.deltaY < 0 ? 0.05 : -0.05;

      setBgTransform(prev => ({
        ...prev,
        scale: Math.max(1, Math.min(1.3, prev.scale + scrollDirection))
      }));
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('wheel', handleWheel);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('wheel', handleWheel);
    };
  }, [bgTransform.scale]); 
  
  // FIX: Handler for navigation from the menu to close the menu on ANY click
  const handleNavigation = (label) => {
      setCurrentPage(label);
      
      // Close the menu immediately after selection for all pages, including "WELCOME"
      setMenuOpen(false);
  };


  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      
      {/* Particles Canvas */}
      <canvas 
        ref={canvasRef}
        className="absolute inset-0 z-10 pointer-events-none"
      />

      {/* Background Image with Parallax */}
      <div 
        className="absolute inset-0 z-0 transition-transform duration-500 ease-out"
        style={{
          transform: `translate(${bgTransform.x}px, ${bgTransform.y}px) scale(${bgTransform.scale})`,
          transformOrigin: 'center center'
        }}
      >
        <img 
          src={BG_IMAGE_PATH} 
          alt="Background"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Vignette Overlay */}
      <div className="absolute inset-0 z-5 pointer-events-none bg-gradient-radial from-transparent via-transparent to-black/60" />

      {/* --- RENDER CURRENT ACTIVE PAGE CONTENT --- */}
      {/* If current page is not 'WELCOME' AND the component exists, render the content component as an overlay */}
      {currentPage !== "WELCOME" && CurrentContent && <CurrentContent />}

      {/* Menu Button - Top Right */}
      <button 
        onClick={() => setMenuOpen(!menuOpen)}
        className="absolute top-6 right-6 z-30 p-3 hover:opacity-80 transition-opacity"
        aria-label="Menu"
      >
        <div className="relative w-14 h-14 border border-white/40 flex items-center justify-center rounded-sm backdrop-blur-sm bg-white/5">
          <svg className="icon-menu w-7 h-6" viewBox="0 0 33 28" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M6 6H27.3333V10H6V14H27.3333V18H6V22H27.3333" stroke="white" strokeWidth="1.5"/>
          </svg>
        </div>
      </button>

      {/* Take The Quiz Button - Center (Only visible on the default 'WELCOME' screen) */}
      {currentPage === "WELCOME" && (
          <button className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 group">
            <div className="relative flex items-center gap-2 px-5 py-2.5 border border-white/60 rounded-full hover:bg-white/10 hover:border-white transition-all backdrop-blur-sm bg-black/20">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white">
                <path d="M12 4.5C12 4.5 4.5 8.5 4.5 12C4.5 15.5 12 19.5 12 19.5C12 19.5 19.5 15.5 19.5 12C19.5 8.5 12 4.5 12 4.5Z" stroke="currentColor" strokeWidth="1.5"/>
                <circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.5"/>
              </svg>
              <div className="text-white text-xs font-normal tracking-wider leading-tight">
                <div className="text-[10px] opacity-90">TAKE</div>
                <div className="font-medium">THE QUIZ</div>
              </div>
            </div>
          </button>
      )}

      {/* Navigation Controls - Middle Left and Right (Only visible on the default 'WELCOME' screen) */}
      {currentPage === "WELCOME" && (
          <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 z-20 flex items-center justify-between px-12">
            {/* Previous Button - Middle Left */}
            <button className="group flex items-center gap-3 hover:opacity-80 transition-opacity">
              <div className="relative w-12 h-12">
                {/* Hexagon Path */}
                <svg width="48" height="48" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <path d="M29.7216 51.7455L43.5724 46.0083C44.6751 45.5516 45.5511 44.6755 46.0078 43.5729L51.745 29.7221C52.2017 28.6194 52.2017 27.3805 51.745 26.2779L46.0078 12.4271C45.5511 11.3245 44.675 10.4484 43.5724 9.99171L29.7216 4.25451C28.619 3.79778 27.3801 3.79778 26.2774 4.2545L12.4266 9.99171C11.324 10.4484 10.4479 11.3245 9.99122 12.4271L4.25401 26.2779C3.79729 27.3806 3.79729 28.6195 4.25401 29.7221L9.99122 43.5729C10.4479 44.6755 11.324 45.5516 12.4266 46.0083L26.2774 51.7455C27.3801 52.2022 28.619 52.2022 29.7216 51.7455Z" 
                    stroke="white" 
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                    className="group-hover:fill-white/5 transition-all"/>
                </svg>
                {/* Small green arrow inside hexagon */}
                <svg 
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 text-green-400" 
                  fill="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
                </svg>
              </div>
              <span className="text-white text-xs font-light tracking-[0.2em]">PREV</span>
            </button>

            {/* Next Button - Middle Right */}
            <button className="group flex items-center gap-3 hover:opacity-80 transition-opacity">
              <span className="text-white text-xs font-light tracking-[0.2em]">NEXT</span>
              <div className="relative w-12 h-12">
                {/* Hexagon Path */}
                <svg width="48" height="48" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <path d="M29.7216 51.7455L43.5724 46.0083C44.6751 45.5516 45.5511 44.6755 46.0078 43.5729L51.745 29.7221C52.2017 28.6194 52.2017 27.3805 51.745 26.2779L46.0078 12.4271C45.5511 11.3245 44.675 10.4484 43.5724 9.99171L29.7216 4.25451C28.619 3.79778 27.3801 3.79778 26.2774 4.2545L12.4266 9.99171C11.324 10.4484 10.4479 11.3245 9.99122 12.4271L4.25401 26.2779C3.79729 27.3806 3.79729 28.6195 4.25401 29.7221L9.99122 43.5729C10.4479 44.6755 11.324 45.5516 12.4266 46.0083L26.2774 51.7455C27.3801 52.2022 28.619 52.2022 29.7216 51.7455Z" 
                    stroke="white" 
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                    className="group-hover:fill-white/5 transition-all"/>
                </svg>
                {/* Small green arrow inside hexagon */}
                <svg 
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 text-green-400" 
                  fill="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
                </svg>
              </div>
            </button>
          </div>
      )}

      {/* Menu Overlay with HallOfZeroLimitsMenu Component */}
      {menuOpen && (
        <HallOfZeroLimitsMenu 
          mapImageUrl={NAV_MAP_IMAGE_URL} 
          onClose={() => setMenuOpen(false)}
          onNavigate={handleNavigation}
          activePage={currentPage}
        />
      )}
    </div>
  );
}