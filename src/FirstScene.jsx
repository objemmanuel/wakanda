import React, { useEffect, useRef, useState } from 'react';
// 1. IMPORT Welcome component as requested
import Welcome from './welcome.jsx';

// NOTE: The component is renamed/repurposed to manage the view state (FirstScene or Welcome)
// We are keeping the original export name FirstScene for minimum impact on where it's imported, 
// but functionally it is now a Scene Manager.
export default function FirstScene() {
  // NEW STATE: Tracks which scene is currently active.
  const [currentScene, setCurrentScene] = useState('firstScene');

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [contentStep, setContentStep] = useState(0);
  const [showPopup, setShowPopup] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);
  
  // Existing states for initial animation
  const [contentVisible, setContentVisible] = useState(false);
  const [isMouseControlEnabled, setIsMouseControlEnabled] = useState(false); 

  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const animationRef = useRef(null);

  // Content for different steps (keeping existing content)
  const contentData = [
    {
      text: "You have entered the ",
      highlight: "Hall of Zero Limits",
      continuation: ". ",
      emphasis: "Great things lie ahead for all who open themselves to finding their gift."
    },
    {
      text: "Your journey begins now. ",
      highlight: "Embrace the possibilities",
      continuation: " that await. ",
      emphasis: "The path forward is yours to discover and shape."
    }
  ];

  // --- EFFECT: Initial Background Loop & Content Reveal (UNCHANGED) ---
  useEffect(() => {
    const timer = setTimeout(() => {
      setContentVisible(true);
      setIsMouseControlEnabled(true);
    }, 3000); 

    return () => clearTimeout(timer);
  }, []); 
  
  // Handle next/prev button click (UNCHANGED)
  const handleNext = () => {
    if (contentStep === 0) {
      setFadeOut(true);
      setTimeout(() => {
        setContentStep(1);
        setFadeOut(false);
      }, 300);
    } else if (contentStep === 1) {
      setShowPopup(true);
    }
  };

  const handlePrev = () => {
    if (contentStep > 0) {
      setFadeOut(true);
      setTimeout(() => {
        setContentStep(prev => prev - 1);
        setFadeOut(false);
      }, 300);
    }
  };

  // --- CRITICAL CHANGE: Handle Begin Journey Click (Transition + Local State Change) ---
  const handleBeginJourney = () => {
    // 2. Start a fade-out effect for the entire screen
    const overlay = document.getElementById('transition-overlay');
    if (overlay) {
      // The fade-out-scroll class triggers the CSS animation that removes the scene
      overlay.classList.add('fade-out-scroll');
      overlay.classList.remove('opacity-0', 'pointer-events-none');
      overlay.style.pointerEvents = 'all'; 
    }
    
    // 3. Wait for the transition animation to complete (e.g., 500ms)
    setTimeout(() => {
      // *** Set local state to render the Welcome component ***
      setCurrentScene('welcome');
      
      // Clean up the First Scene state/popups
      setShowPopup(false); 

      // OPTIONAL: Reset the transition overlay for the next time (if the user navigates back)
      if (overlay) {
        overlay.classList.remove('fade-out-scroll');
        overlay.classList.add('opacity-0', 'pointer-events-none');
        overlay.style.pointerEvents = 'none';
      }

    }, 500); // This delay should match the 'fade-out-scroll' animation duration
  };


  // Mouse move handler for parallax (UNCHANGED)
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isMouseControlEnabled || currentScene !== 'firstScene') return; // Only enable if on firstScene
      
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setMousePos({ x, y });
    };

    const handleWheel = (e) => {
      if (!isMouseControlEnabled || currentScene !== 'firstScene') return; // Only enable if on firstScene
      
      setMousePos(prev => ({
        x: prev.x + (e.deltaX * 0.001),
        y: prev.y + (e.deltaY * 0.001)
      }));
    };

    // Only attach listeners if we are on 'firstScene'
    if (currentScene === 'firstScene') {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('wheel', handleWheel);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('wheel', handleWheel);
    };
  }, [isMouseControlEnabled, currentScene]); // Depend on control flag AND scene state

  // Particle animation system (UNCHANGED, but should ideally only run for FirstScene)
  useEffect(() => {
    if (currentScene !== 'firstScene') {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      return;
    }
    
    // ... (rest of particle logic remains the same)
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particleCount = 200; 
    particlesRef.current = Array.from({ length: particleCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 3 + 1, 
      speedY: Math.random() * 0.7 + 0.3, 
      speedX: (Math.random() - 0.5) * 0.5,
      opacity: Math.random() * 0.6 + 0.4, 
      twinkle: Math.random() * Math.PI * 2,
      twinkleSpeed: Math.random() * 0.03 + 0.015
    }));

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current.forEach(particle => {
        particle.y += particle.speedY;
        particle.x += particle.speedX;
        particle.twinkle += particle.twinkleSpeed;

        if (particle.y > canvas.height) {
          particle.y = -10;
          particle.x = Math.random() * canvas.width;
        }
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.x < 0) particle.x = canvas.width;

        const twinkleOpacity = particle.opacity * (0.5 + Math.sin(particle.twinkle) * 0.5);

        ctx.save();
        
        // Green glow (lines/trails)
        ctx.beginPath();
        ctx.moveTo(particle.x, particle.y);
        ctx.lineTo(particle.x + particle.speedX * 5, particle.y + particle.speedY * 5);
        ctx.strokeStyle = `rgba(16, 185, 129, ${twinkleOpacity * 0.4})`;
        ctx.lineWidth = particle.size * 2;
        ctx.stroke();


        // White dot (particle core)
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${twinkleOpacity})`;
        ctx.fill();
        
        ctx.restore();
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [currentScene]); // IMPORTANT: Re-run when currentScene changes

  const currentContent = contentData[contentStep];

  // --- RENDER LOGIC: Switch between FirstScene and Welcome ---
  if (currentScene === 'welcome') {
    return <Welcome />;
  }

  // Renders FirstScene when currentScene is 'firstScene'
  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      
      {/* --- Full-Screen Overlay for Transition to Welcome.jsx (Initial state: invisible) --- */}
      {/* This MUST be rendered even on the FirstScene so handleBeginJourney can use it */}
      <div 
        id="transition-overlay"
        // ADDED: Ensuring the overlay is the top layer
        className="fixed inset-0 z-[100] bg-black opacity-0 pointer-events-none"
      />

      {/* Particle Canvas - Always active (until unmounted by Welcome) */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-20 pointer-events-none"
      />

      {/* Background Image with Initial Loop Animation or Mouse Parallax */}
      <div 
        className={`absolute inset-0 bg-cover bg-center transition-transform ease-out ${
          isMouseControlEnabled 
            ? 'duration-700'
            : 'animate-bg-loop' 
        }`}
        style={{
          backgroundImage: `url('/firstscene.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transform: isMouseControlEnabled 
            ? `translate(${mousePos.x * 30}px, ${mousePos.y * 30}px) scale(1.15)`
            : undefined
        }}
      />
      
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/30 z-10" />
      
      {/* Content Layer - Controls fade/scroll-in after 3 seconds */}
      <div 
        className={`relative z-30 w-full h-full transition-all duration-700 ${
          contentVisible 
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-10'
        }`}
      >
        
        {/* Top Left Logo with Individual Letter Glow (Existing) */}
        <div className="absolute top-6 left-8">
          <div className="text-white font-bold leading-tight">
            <div className="text-xs tracking-widest opacity-90">THE</div>
            
            <div className="text-2xl tracking-wide leading-none flex items-center gap-[0.05em]">
              {['H','A','L','L'].map((letter, i) => (
                <span 
                  key={`hall-${i}`} 
                  className="inline-block"
                  style={{ 
                    filter: 'drop-shadow(0 0 4px rgba(16, 185, 129, 0.6)) drop-shadow(0 0 8px rgba(16, 185, 129, 0.3))'
                  }}
                >
                  {letter}
                </span>
              ))}
              <span className="text-xs mx-1" style={{ 
                filter: 'drop-shadow(0 0 3px rgba(16, 185, 129, 0.5))'
              }}>OF</span>
            </div>
            
            <div className="text-2xl tracking-wide leading-none font-black flex gap-[0.05em]">
              {['Z','E','R','O',' ','L','I','M','I','T','S'].map((letter, i) => (
                <span 
                  key={`zero-${i}`} 
                  className="inline-block"
                  style={{ 
                    filter: letter !== ' ' ? 'drop-shadow(0 0 5px rgba(16, 185, 129, 0.7)) drop-shadow(0 0 10px rgba(16, 185, 129, 0.4))' : 'none'
                  }}
                >
                  {letter === ' ' ? '\u00A0' : letter}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Left - Wisdom Guide Circle and Text (Existing) */}
        <div className="absolute bottom-16 left-8 flex flex-col items-center gap-4">
          <div className="relative w-24 h-24 flex-shrink-0">
            <div className="absolute inset-0 rounded-full bg-emerald-500/20 blur-xl animate-pulse"></div>
            
            <div className="absolute inset-0 rounded-full border-2 border-emerald-500/60 bg-gradient-to-br from-emerald-900/40 to-black/60 backdrop-blur-sm shadow-lg shadow-emerald-500/30 animate-spin" style={{ animationDuration: '8s' }}>
              <div className="absolute inset-2 rounded-full border border-emerald-400/40 overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-emerald-500/20 via-transparent to-transparent animate-spin" style={{ animationDuration: '6s', animationDirection: 'reverse' }}></div>
                <div className="absolute inset-0 opacity-30 animate-pulse" style={{
                  backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(16, 185, 129, 0.1) 2px, rgba(16, 185, 129, 0.1) 4px), repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(16, 185, 129, 0.1) 2px, rgba(16, 185, 129, 0.1) 4px)'
                }}></div>
              </div>
            </div>
            
            <div className="absolute inset-0 rounded-full animate-ping opacity-20 bg-emerald-500/40" style={{ animationDuration: '3s' }}></div>
            
            <div className="absolute -top-1 left-1/2 w-0.5 h-2 bg-emerald-400/70 -translate-x-1/2 animate-pulse"></div>
            <div className="absolute -bottom-1 left-1/2 w-0.5 h-2 bg-emerald-400/70 -translate-x-1/2 animate-pulse"></div>
          </div>
          
          <div className="text-white whitespace-nowrap text-center"> 
            <div className="text-sm font-bold tracking-wider leading-tight">WISDOM</div>
            <div className="text-sm font-bold tracking-wider leading-tight">GUIDE</div>
          </div>
        </div>

        {/* Left Side - Welcome Message Box (Existing) */}
        <div className="absolute left-[200px] bottom-32">
          <div className="relative w-[380px]">
            <div className="relative bg-black/50 backdrop-blur-md border-2 border-emerald-500/40 rounded-xl p-6 shadow-2xl">
              <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-emerald-400/60 rounded-tl-xl"></div>
              <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-emerald-400/60 rounded-tr-xl"></div>
              <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-emerald-400/60 rounded-bl-xl"></div>
              <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-emerald-400/60 rounded-br-xl"></div>
              
              <div className="absolute inset-0 rounded-xl bg-emerald-500/5 blur-md"></div>
              
              <p className={`relative text-emerald-400 text-base leading-relaxed transition-opacity duration-300 ${fadeOut ? 'opacity-0' : 'opacity-100'}`}>
                {currentContent.text}
                <span className="text-white font-semibold">{currentContent.highlight}</span>
                {currentContent.continuation}
                <span className="text-emerald-300 font-medium">{currentContent.emphasis}</span>
              </p>
            </div>

            {/* Navigation Arrows - Below Content Box (Existing) */}
            <div className="flex gap-3 mt-4 justify-center">
              <button 
                onClick={handlePrev}
                disabled={contentStep === 0}
                className={`w-11 h-11 rounded-full border-2 backdrop-blur-sm flex items-center justify-center transition-all shadow-lg ${
                  contentStep === 0 
                    ? 'border-emerald-500/20 bg-black/30 opacity-50 cursor-not-allowed' 
                    : 'border-emerald-500/40 bg-black/50 hover:bg-emerald-500/20 hover:border-emerald-400 shadow-emerald-500/20 hover:scale-110'
                }`}
              >
                <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button 
                onClick={handleNext}
                className="w-11 h-11 rounded-full border-2 border-emerald-500/60 bg-emerald-900/30 backdrop-blur-sm flex items-center justify-center hover:bg-emerald-500/30 transition-all hover:border-emerald-400 shadow-lg shadow-emerald-500/30 hover:scale-110"
              >
                <svg className="w-5 h-5 text-emerald-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Center Bottom - Main Title (Existing) */}
        <div className="absolute bottom-[5%] left-1/2 -translate-x-1/2 text-center">
          <div className="relative">
            <div className="relative flex items-center justify-center mb-2 gap-2">
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full shadow-lg shadow-emerald-400/80 animate-pulse"></div>
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full shadow-lg shadow-emerald-400/80 animate-pulse" style={{ animationDelay: '0.2s' }}></div>
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full shadow-lg shadow-emerald-400/80 animate-pulse" style={{ animationDelay: '0.4s' }}></div>
            </div>
            
            <div className="relative">
              <h1 className="text-white font-bold drop-shadow-2xl">
                <div className="text-2xl tracking-[0.25em] mb-1 font-semibold flex justify-center gap-[0.25em]">
                  {['T','H','E',' ','H','A','L','L',' ','O','F'].map((letter, i) => (
                    <span 
                      key={i} 
                      className="inline-block"
                      style={{ 
                        filter: letter !== ' ' ? 'drop-shadow(0 0 6px rgba(16, 185, 129, 0.7)) drop-shadow(0 0 12px rgba(16, 185, 129, 0.4)) drop-shadow(0 0 20px rgba(16, 185, 129, 0.2))' : 'none'
                      }}
                    >
                      {letter === ' ' ? '\u00A0' : letter}
                    </span>
                  ))}
                </div>
                
                <div className="text-3xl tracking-[0.3em] font-black flex justify-center gap-[0.3em]">
                  {['Z','E','R','O',' ','L','I','M','I','T','S'].map((letter, i) => (
                    <span 
                      key={i} 
                      className="inline-block"
                      style={{ 
                        filter: letter !== ' ' ? 'drop-shadow(0 0 8px rgba(16, 185, 129, 0.8)) drop-shadow(0 0 16px rgba(16, 185, 129, 0.5)) drop-shadow(0 0 25px rgba(16, 185, 129, 0.3))' : 'none'
                      }}
                    >
                      {letter === ' ' ? '\u00A0' : letter}
                    </span>
                  ))}
                </div>
              </h1>
            </div>
            
            <div className="relative mt-3 text-white text-sm tracking-[0.4em] font-light" style={{ 
              filter: 'drop-shadow(0 0 8px rgba(16, 185, 129, 0.5)) drop-shadow(0 0 15px rgba(16, 185, 129, 0.3))'
            }}>
              WELCOME
            </div>
            
            <div className="relative flex justify-center mt-2">
              <div className="relative w-5 h-5">
                <div className="absolute top-1/2 left-0 w-full h-0.5 bg-emerald-400/80 -translate-y-1/2 shadow-lg shadow-emerald-400/60" />
                <div className="absolute left-1/2 top-0 w-0.5 h-full bg-emerald-400/80 -translate-x-1/2 shadow-lg shadow-emerald-400/60" />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Right - Sprite Logos (Existing) */}
        <div className="absolute bottom-8 right-8 flex items-end gap-4">
          <div className="w-20 h-20 bg-emerald-900/20 backdrop-blur-sm rounded-lg flex items-center justify-center border border-emerald-500/30 shadow-lg shadow-emerald-500/20 hover:scale-105 transition-transform">
            <span className="text-emerald-400 font-bold text-xl italic drop-shadow-lg">Sprite</span>
          </div>
          
          <div className="w-20 h-20 bg-emerald-900/20 backdrop-blur-sm rounded-lg flex items-center justify-center border border-emerald-500/30 shadow-lg shadow-emerald-500/20 hover:scale-105 transition-transform">
            <div className="text-center leading-tight">
              <div className="text-emerald-400 text-[7px] font-bold">BLACK</div>
              <div className="text-emerald-400 text-[7px] font-bold">PANTHER</div>
              <div className="text-emerald-400 text-[7px] font-bold">WAKANDA</div>
              <div className="text-emerald-400 text-[7px] font-bold">FOREVER</div>
            </div>
          </div>
          
          <div className="text-emerald-400/80 text-[10px] font-light tracking-wide mb-1" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
            Sprite Zero Sugar® | © MARVEL
          </div>
        </div>

        {/* Tutorial Popup Modal (Existing) */}
        {showPopup && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4" style={{ background: 'rgba(0, 0, 0, 0.75)' }}>
            <div className="relative w-full max-w-4xl animate-in zoom-in duration-500">
              
              {/* Title outside and above the box */}
              <div className="text-center mb-6">
                <div className="text-emerald-400 text-[10px] tracking-[0.4em] mb-1 opacity-70">A G A M T X V 3</div>
                <h2 className="text-3xl font-bold text-white tracking-wider" style={{ 
                  filter: 'drop-shadow(0 0 8px rgba(16, 185, 129, 0.5))'
                }}>
                  TUTORIAL
                </h2>
                <div className="flex justify-center mt-1">
                  <div className="w-8 h-0.5 bg-emerald-500/60"></div>
                </div>
              </div>

              {/* Main Tutorial Container (The box itself) */}
              <div className="relative bg-black/60 backdrop-blur-xl rounded-3xl shadow-2xl shadow-emerald-500/30 overflow-hidden" style={{
                border: '2px solid rgba(16, 185, 129, 0.4)',
                clipPath: 'polygon(40px 0, calc(100% - 40px) 0, 100% 40px, 100% calc(100% - 40px), calc(100% - 40px) 100%, 40px 100%, 0 calc(100% - 40px), 0 40px)'
              }}>
                
                {/* Decorative Corner Cuts with Glow */}
                <div className="absolute top-0 left-0 w-24 h-1 bg-gradient-to-r from-emerald-500 via-emerald-400 to-transparent"></div>
                <div className="absolute top-0 right-0 w-24 h-1 bg-gradient-to-l from-emerald-500 via-emerald-400 to-transparent"></div>
                <div className="absolute bottom-0 left-0 w-24 h-1 bg-gradient-to-r from-emerald-500 via-emerald-400 to-transparent"></div>
                <div className="absolute bottom-0 right-0 w-24 h-1 bg-gradient-to-l from-emerald-500 via-emerald-400 to-transparent"></div>
                
                {/* Corner dots */}
                <div className="absolute top-2 left-2 w-2 h-2 bg-emerald-400 rounded-full shadow-lg shadow-emerald-400/80"></div>
                <div className="absolute top-2 right-2 w-2 h-2 bg-emerald-400 rounded-full shadow-lg shadow-emerald-400/80"></div>

                {/* Icons Section (Existing) */}
                <div className="grid grid-cols-3 gap-6 px-8 py-12"> 
                  
                  {/* Icon 1 - Mouse */}
                  <div className="flex flex-col items-center text-center">
                    <div className="relative w-24 h-24 mb-4">
                      <div className="absolute inset-0 bg-emerald-500/10 blur-lg rounded-full"></div>
                      <div className="relative w-full h-full border-2 border-emerald-500/50 bg-black/40 backdrop-blur-sm flex items-center justify-center" style={{
                        clipPath: 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)'
                      }}>
                        <svg className="w-10 h-10 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <rect x="9" y="5" width="6" height="12" rx="3" strokeWidth={1.5} />
                          <path strokeLinecap="round" strokeWidth={1.5} d="M12 8v3" />
                        </svg>
                      </div>
                      <div className="absolute -top-0.5 left-1/2 w-0.5 h-1.5 bg-emerald-400 -translate-x-1/2"></div>
                    </div>
                    <p className="text-white text-sm leading-relaxed">
                      Scroll up and down to<br />explore the Hall
                    </p>
                  </div>

                  {/* Icon 2 - Tap */}
                  <div className="flex flex-col items-center text-center">
                    <div className="relative w-24 h-24 mb-4">
                      <div className="absolute inset-0 bg-emerald-500/10 blur-lg rounded-full"></div>
                      <div className="relative w-full h-full border-2 border-emerald-500/50 bg-black/40 backdrop-blur-sm flex items-center justify-center" style={{
                        clipPath: 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)'
                      }}>
                        <div className="relative">
                          <div className="absolute inset-0 bg-emerald-400/20 blur-sm rounded-full animate-ping"></div>
                          <svg className="w-10 h-10 text-emerald-400 relative" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <circle cx="12" cy="12" r="7" strokeWidth={1.5} />
                            <circle cx="12" cy="12" r="2.5" fill="currentColor" />
                          </svg>
                        </div>
                      </div>
                      <div className="absolute -top-0.5 left-1/2 w-0.5 h-1.5 bg-emerald-400 -translate-x-1/2"></div>
                    </div>
                    <p className="text-white text-sm leading-relaxed">
                      Tap on this icon to<br />access the content
                    </p>
                  </div>

                  {/* Icon 3 - Menu */}
                  <div className="flex flex-col items-center text-center">
                    <div className="relative w-24 h-24 mb-4">
                      <div className="absolute inset-0 bg-emerald-500/10 blur-lg rounded-full"></div>
                      <div className="relative w-full h-full border-2 border-emerald-500/50 bg-black/40 backdrop-blur-sm flex items-center justify-center" style={{
                        clipPath: 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)'
                      }}>
                        <svg className="w-10 h-10 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                        
                      </div>
                      <div className="absolute -top-0.5 left-1/2 w-0.5 h-1.5 bg-emerald-400 -translate-x-1/2"></div>
                    </div>
                    <p className="text-white text-sm leading-relaxed">
                      This menu will help<br />track your progress
                    </p>
                  </div>

                </div>
                
              </div>

              {/* Begin Journey Button (Now calls the state-switching function) */}
              <div className="flex justify-center pt-6">
                <button 
                  onClick={handleBeginJourney}
                  className="relative px-10 py-3 bg-transparent border-2 border-emerald-500/50 rounded-lg text-white font-bold tracking-wider hover:bg-emerald-500/20 transition-all duration-300 flex items-center gap-2 group overflow-hidden shadow-xl shadow-emerald-500/20"
                >
                  <div className="absolute inset-0 bg-emerald-500/10 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500"></div>
                  <span className="relative">BEGIN JOURNEY</span>
                  <svg className="w-5 h-5 text-emerald-400 relative group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}