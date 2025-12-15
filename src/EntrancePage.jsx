import React, { useEffect, useRef, useState } from 'react';
// ----------------------------------------------------

import FirstScene from './FirstScene.jsx'; 
// ----------------------------------------------------


// --- Sub-Component: The Bigger and Better "Enter" Button (UNCHANGED) ---
const EnterButton = ({ onClick, disabled }) => {
  return (
    <div 
      className={`relative group cursor-pointer transform transition-transform ${
        disabled ? 'pointer-events-none opacity-50' : 'hover:scale-105'
      }`}
      onClick={onClick}
      aria-disabled={disabled}
    >
      {/* ... (EnterButton SVG and content JSX remains the same) ... */}
      <div className="relative w-[240px] h-[75px] flex items-center justify-center">
        
        {/* Layer 1: Top Dashed Decoration */}
        <div className="absolute top-0 left-0 w-full -mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <svg width="100%" height="4" viewBox="0 0 240 4" fill="none">
            <path d="M2 2H238" stroke="#2DF872" strokeWidth="1" strokeDasharray="15 3 3 219" strokeLinecap="round" />
          </svg>
        </div>

        {/* Layer 2: Main Outer Border/Glow Container */}
        <div className="absolute inset-0">
          <svg className="w-full h-full overflow-visible" viewBox="0 0 240 75" fill="none">
            <defs>
              {/* Filter for the default white border subtle glow */}
              <filter id="white-glow-filter" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
              
              {/* Filter for the hover green radiant glow */}
              <filter id="green-glow-filter" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="5" result="coloredBlur"/>
                <feFlood floodColor="#2DF872" floodOpacity="0.8" result="color"/>
                <feComposite operator="in" in="color" in2="coloredBlur" result="glow"/>
                <feMerge>
                  <feMergeNode in="glow"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>
            
            {/* The main parallelogram path, adjusted for 240x75 viewBox */}
            {/* The White Border (Default State) */}
            <path 
              d="m165 54.5h-156c-.5 0-1-.2-1.4-.6l-6.3-6.3c-.4-.4-.6-.9-.6-1.4v-37-2.6c0-1.6 1.4-3 3-3h156c.5 0 1 .199 1.4.6l6.3 6.3c.4.4.6.9.6 1.4v37 2.6c0 1.6-1.4 3-3 3"
              stroke="white" 
              strokeWidth="2" 
              strokeOpacity="0.9"
              filter="url(#white-glow-filter)"
              className="transition-all duration-300"
            />

            {/* The Green Glow Border (Visible on Hover) */}
            <path 
              d="m165 54.5h-156c-.5 0-1-.2-1.4-.6l-6.3-6.3c-.4-.4-.6-.9-.6-1.4v-37-2.6c0-1.6 1.4-3 3-3h156c.5 0 1 .199 1.4.6l6.3 6.3c.4.4.6.9.6 1.4v37 2.6c0 1.6-1.4 3-3 3"
              stroke="#2DF872" 
              strokeWidth="3" 
              className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              filter="url(#green-glow-filter)"
            />
          </svg>
        </div>

        {/* Layer 3: Inner Background Fill (Subtle) */}
        <div className="absolute inset-0 bg-black/30"></div> 

        {/* Layer 4: Text and Icon Content - ENTER BUTTON TEXT MADE SMALLER */}
        <div className="relative z-10 flex items-center gap-4">
          <span className="text-white font-bold tracking-[0.3em] text-xl sm:text-2xl group-hover:text-[#2DF872] transition-colors duration-300">
            ENTER
          </span>
          
          {/* Arrow Icon - Reduced icon size */}
          <div className="text-white group-hover:text-[#2DF872] group-hover:translate-x-1 transition-all duration-300">
            <svg width="24" height="18" viewBox="0 0 18 13" fill="none">
              <path d="M5 2.26904C6.32172 3.2154 10.0474 6.27714 9.99954 6.55548C9.82715 7.5575 6.03439 10.2296 5 10.7306" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M11.5008 1.5C13.087 2.62923 17.0002 6.27996 17.0002 6.51812C17.0002 7.15217 12.2416 10.9022 11.0002 11.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M16 6.88464L1 6.88464" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};


// --- Original MainScene Component Logic ---
// Renamed to DisplayScene to be clearer, and takes onZoomOutComplete prop
function DisplayScene({ onZoomOutComplete }) {
  const canvasRef = useRef(null);
  
  // State for the mouse position, which will be the TARGET for the easing effect
  const [targetPosition, setTargetPosition] = useState({ x: 0, y: 0 }); 
  
  // Ref for the smoothly eased position, updated by requestAnimationFrame
  const easedPositionRef = useRef({ x: 0, y: 0 }); 
  
  // State to force re-render when the eased position changes
  const [easedPosition, setEasedPosition] = useState({ x: 0, y: 0 });

  // --- TRANSITION STATE ---
  const [isTransitioning, setIsTransitioning] = useState(false);
  const TRANSITION_DURATION_MS = 400; // Match this to the CSS transition duration
  
  // ----------------------------------------------------
  // The 'handleEnter' function is now responsible for:
  // 1. Starting the visual transition (zoom out).
  // 2. Calling the PARENT's onZoomOutComplete function via setTimeout.
  // ----------------------------------------------------
  const handleEnter = () => {
    if (isTransitioning) return;

    // 2. START THE VISUAL TRANSITION
    setIsTransitioning(true);

    // 3. After the transition completes, call the prop function to switch views
    setTimeout(() => {
      // ----------------------------------------------------
      // CALLS THE PARENT FUNCTION TO SWITCH TO FirstScene
      // ----------------------------------------------------
      onZoomOutComplete(); 
    }, TRANSITION_DURATION_MS);
  };


  // Mouse tracking and Easing Effect for smoothness (UNCHANGED)
  useEffect(() => {
    let animationFrameId;
    const easingFactor = 0.1; 

    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setTargetPosition({ x, y });
    };

    const animate_corrected = () => {
        const current = easedPositionRef.current;
        const target = targetPosition;

        const dx = target.x - current.x;
        const dy = target.y - current.y;

        current.x += dx * easingFactor;
        current.y += dy * easingFactor;

        if (Math.abs(dx) > 0.001 || Math.abs(dy) > 0.001) {
          setEasedPosition({ x: current.x, y: current.y });
        }

        animationFrameId = requestAnimationFrame(animate_corrected);
    };

    window.addEventListener('mousemove', handleMouseMove);
    animate_corrected();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [targetPosition]);

  // Particle animation overlay (UNCHANGED)
  useEffect(() => {
    // ... (Particle logic remains the same) ...
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    
    const updateSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    updateSize();
    window.addEventListener('resize', updateSize);

    const particles = [];
    const particleCount = 100;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width - canvas.width / 2,
        y: Math.random() * canvas.height - canvas.height / 2,
        z: Math.random() * 2000,
        size: Math.random() * 2 + 0.5,
        speedZ: Math.random() * 2 + 1,
      });
    }

    let animationId;
    
    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;

      particles.forEach(p => {
        p.z -= p.speedZ;
        
        if (p.z <= 1) {
          p.z = 2000;
          p.x = Math.random() * canvas.width - centerX;
          p.y = Math.random() * canvas.height - centerY;
        }

        const scale = 1000 / p.z;
        const x2d = p.x * scale + centerX;
        const y2d = p.y * scale + centerY;
        const size = p.size * scale;

        const opacity = Math.min(0.6, (2000 - p.z) / 3000);
        const green = Math.floor(100 + (opacity * 150));
        
        ctx.shadowBlur = 8;
        ctx.shadowColor = `rgba(${Math.floor(opacity * 80)}, ${green}, ${Math.floor(opacity * 80)}, ${opacity * 0.8})`;
        ctx.fillStyle = `rgba(${Math.floor(opacity * 120)}, ${green}, ${Math.floor(opacity * 100)}, ${opacity * 0.6})`;
        ctx.beginPath();
        ctx.arc(x2d, y2d, size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      animationId = requestAnimationFrame(animate);
    }

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', updateSize);
    };
  }, []);

  // --- TRANSFORMATION LOGIC (UNCHANGED) ---
  const parallaxShift = 40;
  const zoomFactor = 0.05;

  const distance = Math.sqrt(easedPosition.x * easedPosition.x + easedPosition.y * easedPosition.y);
  const smoothScale = 1.0 + Math.min(distance * zoomFactor, zoomFactor);

  const shiftX = -easedPosition.x * parallaxShift;
  const shiftY = -easedPosition.y * (parallaxShift / 1.5);

  // --- Transition Styles (Based on isTransitioning) ---
  const backgroundTransitionStyles = {
    // Default parallax and initial scale[1.1]
    transform: `
      translate(${shiftX}px, ${shiftY}px) 
      scale(${smoothScale * 1.1})
    `,
    // Apply massive scale-up and downward shift on transition
    ...(isTransitioning && {
      transform: 'translate(0px, 30vh) scale(15)', // Zoom way in and slightly down towards the door
      filter: `brightness(0.3)`, // Darken the scene
    }),
    transition: isTransitioning 
      ? `transform ${TRANSITION_DURATION_MS}ms ease-in, filter ${TRANSITION_DURATION_MS}ms ease-in` 
      : 'none', 
    transformOrigin: 'center center',
    filter: `brightness(1)`,
  };

  const contentTransitionStyles = {
    transition: `opacity ${TRANSITION_DURATION_MS}ms ease-out, transform ${TRANSITION_DURATION_MS}ms ease-out`,
    // Fade out and scale down the content during the transition
    ...(isTransitioning && {
      opacity: 0,
      transform: 'translate(-50%, -20%) scale(0.8)',
    }),
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black font-sans">
      
      {/* BACKGROUND IMAGE - Modified to use backgroundTransitionStyles */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat scale-[1.1]" 
        style={{
          backgroundImage: `url('/background-image.png')`, 
          ...backgroundTransitionStyles,
        }}
      />

      {/* Particle Canvas Overlay (UNCHANGED) */}
      <canvas 
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ opacity: 0.7 }}
      />

      {/* Green glow effect that follows mouse (UNCHANGED) */}
      <div 
        className="absolute pointer-events-none"
        style={{
          left: `${(easedPosition.x + 1) * 50}%`,
          top: `${(easedPosition.y + 1) * 50}%`,
          transform: 'translate(-50%, -50%)',
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle, rgba(45, 248, 114, 0.15) 0%, transparent 70%)',
          filter: 'blur(50px)',
          transition: 'left 0.3s ease-out, top 0.3s ease-out', 
        }}
      />

      {/* === VERTICAL GREEN LINES (Parallax Effect) (UNCHANGED) === */}
      <div 
        className="absolute inset-0 pointer-events-none flex items-center justify-center"
        style={{
             transform: `translate(${easedPosition.x * 15}px, ${easedPosition.y * 10}px)`,
             transition: 'none', 
        }}
      >
        {/* Line Group */}
        <div className="relative w-[600px] h-full"> 
          {/* Left Line */}
          <div className="absolute left-0 bottom-0 h-[60%] w-[3px] bg-[#2DF872]" 
              style={{ 
                  boxShadow: '0 0 12px #2DF872, 0 0 25px #2DF872', 
                  background: 'linear-gradient(to top, #2DF872, transparent)'
              }}>
          </div>
          
          {/* Right Line */}
          <div className="absolute right-0 bottom-0 h-[60%] w-[3px] bg-[#2DF872]" 
              style={{ 
                  boxShadow: '0 0 12px #2DF872, 0 0 25px #2DF872', 
                  background: 'linear-gradient(to top, #2DF872, transparent)'
              }}>
          </div>
        </div>
      </div>

      {/* Content Layer - Modified to use contentTransitionStyles and pointer-events control */}
      <div 
        className="relative z-10 flex items-center justify-center h-full"
        style={contentTransitionStyles}
      >
        
        {/* LOGOS (Sprite/Wakanda) - REDUCED WAKANDA SIZE (UNCHANGED) */}
        <div className="absolute top-20 sm:top-28 left-1/2 transform -translate-x-1/2 scale-100 sm:scale-125 origin-top pointer-events-none">
          {/* ... (Logo JSX remains the same) ... */}
          <div className="flex items-center justify-center gap-6">
            {/* SPRITE LOGO */}
            <div className="flex flex-col items-center">
             <svg fill="none" height="49" viewBox="0 0 70 49" width="70" xmlns="http://www.w3.org/2000/svg">
             <g fill="#fff">
              <path d="m37.0427 29.8124 3.3721-.4837 3.9746-10.1798-3.3776.4865z"></path>
              <path d="m21.2523 28.7925c.3372-.6744.5224-1.2963.586-1.8713.1962-1.7661-.7546-3.1039-1.9155-4.2676-.6937-.6992-1.0171-1.4179-.9508-1.9983.0166-.1576.0636-.3041.1382-.4395.3925-.7159 1.3018-.9757 2.0702-.937.0664.0028.1327.0083.1963.0166.011 0 .0193 0 .0304.0028 1.2825.1575 1.9569.9646 2.3411 1.5008l.0746.105 1.1885-3.068-.0718-.0359c-.633-.2709-1.3461-.4588-2.0979-.5528-1.5257-.188-3.2007.0138-4.6103.7214 0 0-.0037.0018-.0111.0055-1.288.6219-2.4213 1.7247-2.9243 3.5075-.0691.2432-.1161.4782-.141.7104-.1326 1.1829.3151 2.2139 1.3516 3.0652.8596.7048 1.7662 1.6142 1.6418 2.717-.0414.3732-.199.7739-.5224 1.2051-.2542.34-.7628.727-1.1995.8817-.0056 0-.0166.0056-.0249.0083-.5417.2129-1.1609.293-1.7745.2184-.8126-.0995-1.6142-.4727-2.2167-1.1692l-.141-.1548-1.5672 4.0051.0636.0221c.4616.163.9647.2543 1.4345.3316.1078.0166.2211.0332.3317.047 1.6252.2018 3.4882-.0691 5.0913-.8844h.0027.0056c.0055 0 0 0 .011-.0056.0056-.0055.0166-.0083.0277-.0165.3869-.2018.7546-.434 1.1001-.7049.995-.7435 1.8435-1.7247 2.4599-2.9547z"></path>
              <path d="m31.5094 26.0036c.1575-.3538.2957-.8928.3676-1.2521.1465-.7545.0857-1.4953-.2322-2.0923-.3178-.597-.8955-1.042-1.7551-1.2079-.4063-.0774-.8762-.0939-1.4152-.0359l-3.8447.5638-5.1161 13.1014 3.372-.4837 3.9774-10.1881c.2598-.6468.5418-1.0393.8347-1.2438.2986-.1631.5086-.1658.6634-.1354.0138.0027.0276.0055.0415.0083.362.0884.5942.4533.5611.948-.0056.0967-.0277.3013-.083.586-.1105.5638-1.0779 3.6595-3.0348 5.5694-.2626.246-.4782.4395-.7297.6468-.1189.0995-.2377.1962-.3262.2681-.0442.0359-.0801.0663-.1078.0884-.0138.0111-.0221.0194-.0304.0249-.0027 0-.0055.0055-.0083.0055-.0055.0028-.0083.0083-.0138.0139-.0857.0635-.2487.1658-.3759.257-.0387.0332-.0691.0277-.0912.094-.0028.0166 0 .0276 0 .0387 0 .0276.0387.0636.0636.0636.0387.0055.058-.0028.0884-.0083 1.9155-.3234 3.9028-1.0448 5.6192-3.0598l.2764-.3455c.7491-.8872 1.0227-1.6169 1.2991-2.2305z"></path>
              <path d="m57.3775 23.8588.3013.4975-.0221.0359c-.4892.7463-1.0448 1.371-1.6308 1.8795 0 0 0 0-.0027.0028-1.1775 1.0835-3.1482 1.9403-4.7486 1.6363-.3648-.0691-.7131-.2018-1.0226-.4063-.2903-.1825-.4754-.3649-.6634-.6413-.3483-.5141-.5804-1.299-.3621-2.4212.0995-.5169.2958-1.1084.6192-1.78.6329-1.3185 1.5533-2.518 2.8137-3.4108 1.4539-1.0503 3.0404-1.4953 4.2621-1.3875.0995.0083.1934.0221.2847.0387.5168.0995.9093.3399 1.147.691.2377.3482.3151.8015.2184 1.3073-.036.1797-.0912.3621-.1686.5528-.2516.6109-.6468 1.1139-1.1167 1.523-.9287.9674-2.9657 1.5699-4.1349 1.6998-.0359.0027-.0608.0111-.1023.0056-.0166-.0028-.0414-.0138-.058-.036-.0138-.0193-.0194-.0497-.0138-.0663.0276-.0801.0773-.0884.1188-.1216.0442-.0249.0829-.0415.0829-.0415.0056-.0027.3206-.1686.4146-.2266 1.1692-.7878 2.0592-1.8298 2.5844-3.0902.0608-.1464.1105-.2764.1354-.398.047-.2349.011-.4146-.0636-.5058-.0525-.0636-.1105-.0995-.1852-.1161-.105-.0193-.2487.0083-.4173.094-.633.3179-1.6336 1.487-2.6673 4.1018-.1244.2957-.21.5749-.2598.8402-.1879.9812.105 1.6722.7021 1.8768.058.0193.1188.0359.1824.047.8015.1547 2.1697-.3013 3.7065-2.109l.0608-.0718z"></path>
              <path d="m35.9235 21.9572.6688-1.6861-.8651.1189-1.5395.2128-3.9719 10.1908 3.3721-.4947 2.2941-5.8763c.5777-1.6086 2.0232-1.874 3.1095-1.6667l1.2079-3.0901c-1.7552-.105-2.9188.6385-4.2787 2.2886z"></path>
              <path d="m45.4454 15.2766c-.0829-.1244-.1963-.2322-.3483-.3096-.3842-.199-.8734-.1106-1.2603.0415-.2267.0856-.4589.2073-.6828.3703-.4698.3317-.8126.7822-1.0475 1.2742-.1189.2516-.1935.4727-.2322.6661-.0553.2764-.047.5805.0885.8348.1354.2543.409.4229.6965.4699.3206.0525.6606-.0194.9619-.1327.2266-.0857.4588-.2073.6827-.3704.4698-.3317.8126-.7822 1.0475-1.2742.1189-.2515.1935-.4726.2322-.6661.0636-.3206.0276-.6468-.1382-.9011z"></path>
              <path d="m51.6175 18.1069-1.6474.2405 1.1167-2.9022-3.8364 1.6971-.6606 1.6915-.843.1217-.6634.0967-1.0089 2.5871 1.5037-.2073-2.9603 7.5816 3.3721-.4864 2.9602-7.5651 1.6418-.2294z"></path>
              <path d="m69.6525 13.0873c-.8789.5252-9.9863 3.2035-12.6839-.3399-2.7447-3.60703.5445-12.74477549.5445-12.74477549-25.8986 29.00257549-45.8021 6.74136549-45.8021 6.74136549 6.1692 20.35121-9.45006 25.26291-11.711 25.85991 1.72473-.3704 11.3047-1.5617 15.1273 16.3987 0 0 8.3224-12.5098 18.0046-15.868-2.6506.6136-9.9945 3.2808-16.9515 10.1908-1.0448-6.1665-6.3406-10.9454-12.86085-11.1389-.57491-.0166-1.13876.0055-1.69709.0581 7.38262-2.062 12.89404-8.7011 13.13444-16.7332.0636-2.1421-.2542-4.2096-.89-6.13609 4.7541 4.24549 10.9897 6.56169 17.8748 6.76629 9.4113.2791 17.1588-3.9774 23.1539-10.69392-.4118.74352-.6993 1.57271-.8347 2.45995-.6136 4.04377 2.1808 7.81657 6.2438 8.43017 1.5561.2349 3.0736-.0304 4.3865-.6716 0 0-9.6077 7.7364-3.3196 17.3633-6.0863-11.4761 8.2837-19.9449 8.2837-19.9449z"></path>
             </g>
             </svg>
            </div>

            {/* X DIVIDER */}
            <div className="opacity-100">
              <svg width="10" height="11" viewBox="0 0 8 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                <line x1="0.35453" y1="0.75631" x2="7.35453" y2="7.75631" stroke="white" strokeWidth="1.5"></line>
                <line x1="7.35526" y1="0.686073" x2="0.355262" y2="7.68607" stroke="white" strokeWidth="1.5"></line>
              </svg>
            </div>

            {/* WAKANDA FOREVER LOGO */}
            <div>
              <div className="text-white text-center" style={{ fontFamily: 'serif' }}>
                <div className="text-[5px] tracking-[0.3em] font-light mb-0.5">MARVEL STUDIOS</div>
                <div className="text-[7px] tracking-[0.25em] font-normal mb-0.5">BLACK PANTHER</div>
                <div className="text-[14px] font-bold tracking-[0.15em] leading-tight">WAKANDA</div>
                <div className="text-[14px] font-bold tracking-[0.15em] leading-tight">FOREVER</div>
                <div className="text-[5px] tracking-[0.3em] font-light mt-1">ONLY IN THEATERS</div>
              </div>
            </div>
          </div>
        </div>

        {/* CENTER CONTENT - POSITION ADJUSTED */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-[20%] flex flex-col items-center gap-16 sm:gap-14 w-full px-4"> 
          
          {/* TITLE GROUP - The HALL OF ZERO LIMITS */}
          <div className="flex items-center gap-4 sm:gap-8 transform relative pointer-events-none">
            
            {/* LEFT POLYGON DOT */}
            <div className="w-4 h-4 bg-white rotate-45 opacity-80 animate-pulse"></div>

            {/* MAIN TITLE SVG */}
            <svg 
              enableBackground="new 0 0 268.8 75.4" 
              viewBox="0 0 268.8 75.4" 
              xmlns="http://www.w3.org/2000/svg"
              className="w-[500px] h-auto max-w-[90vw]"
              style={{
                filter: 'drop-shadow(0 0 25px rgba(126, 232, 126, 0.8)) drop-shadow(0 0 50px rgba(126, 232, 126, 0.4))',
              }}
            >
              <defs>
                <filter id="greenGlow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur in="SourceAlpha" stdDeviation="4"/>
                  <feOffset dx="0" dy="0" result="offsetblur"/>
                  <feFlood floodColor="#7ce87c" floodOpacity="0.8"/>
                  <feComposite in2="offsetblur" operator="in"/>
                  <feMerge>
                    <feMergeNode/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>
              <g filter="url(#greenGlow)">
                <g fill="#fff">
                  <path d="m202.5 24.9h-.3l-.1.2c-1.3 2.5-2.6 4.4-4.1 5.7-1.6 1.3-3.5 2-6 2h-6.2v-23.9c0-1.5.1-2.5.5-3.3.3-.8.9-1.4 1.9-1.9l.2-.1v-.2-.1-.3h-.4-10.4-.3v.3.1.2l.2.1.1-.3-.1.3c1 .5 1.6 1.1 1.9 1.9s.5 1.9.5 3.3v19.8c0 1.5-.1 2.5-.5 3.3-.3.8-.9 1.4-1.9 1.9l.1.3-.1-.3-.2.1v.2.1.3h.3 23.4.3v-.3h-.3.3l1.5-9h-.3.3l.1-.4z"></path>
                  <path d="m102.7 3h-.3v.3.1.2l.2.1.1-.3-.1.3c1 .5 1.6 1.1 1.9 1.9s.5 1.9.5 3.3v8.6h-15.9v-8.6c0-1.5.1-2.5.5-3.3.3-.8.9-1.4 1.9-1.9l.2-.1v-.2-.1-.3h-.3-10.4-.3v.3.1.2l.2.1c1 .5 1.6 1.1 1.9 1.9s.5 1.9.5 3.3v19.8c0 1.5-.1 2.5-.5 3.3-.3.8-.9 1.4-1.9 1.9l-.2.1v.2.1.3h.3 10.4.3v-.3-.1-.2l-.2-.1c-1-.5-1.6-1.1-1.9-1.9s-.5-1.9-.5-3.3v-9.3h15.8v9.3c0 1.5-.1 2.5-.5 3.3-.3.8-.9 1.4-1.9 1.9l.1.3-.1-.3-.2.1v.2.1.3h.3 10.4.3v-.3-.1-.2l-.2-.1-.1.3.1-.3c-1-.5-1.6-1.1-1.9-1.9s-.5-1.9-.5-3.3v-19.8c0-1.5.1-2.5.5-3.3.3-.8.9-1.4 1.9-1.9l.2-.1v-.2-.1-.3h-.3z"></path>
                  <path d="m147.7 34.2.1-.3c-1.6-.9-2.1-1.9-3.5-4.7l-12.2-26.5-.1-.1h-.2-.2-.2l-.1.2.3.1-.3-.1-11.3 25.6c-1.3 2.9-2.4 4.7-4 5.6l.1.3-.1-.3-.2.1v.2.1.3h.3 7.2.3v-.3-.1-.3l-.2-.1c-1.2-.5-2-1.6-2-2.8 0-1 .3-1.9.7-2.8l-.3-.1.3.1 1.6-3.8h12.2l2.1 4.7c.4 1 .7 1.8.7 2.5 0 .9-.6 1.6-1.8 2.1l.1.3-.1-.3-.2.1v.2.1.3h.3 10.7.3v-.3-.1-.1l-.2-.1zm-12.6-11.4h-10.6l5.2-12z"></path>
                  <path d="m175.5 24.9h-.2l-.1.2c-1.3 2.5-2.6 4.4-4.1 5.7-1.6 1.3-3.5 2-6 2h-6.2v-23.9c0-1.5.1-2.5.5-3.3.3-.8.9-1.4 1.9-1.9l.2-.1v-.2-.1-.3h-.3-10.4-.3v.3.1.2l.2.1c1 .5 1.6 1.1 1.9 1.9s.5 1.9.5 3.3v19.8c0 1.5-.1 2.5-.5 3.3-.3.8-.9 1.4-1.9 1.9l-.2.1v.2.1.3h.3 23.4.3v-.3h-.3.3l1.5-9 .1-.4z"></path>
                  <path d="m23.5 1.8h-.3v.3 1.9.3h.3 4.1v10.3.3h.3 2.4.3v-.3-10.3h4.2.3v-.3-1.9-.3h-.3z"></path>
                  <path d="m69.9 12.4h-5.5v-2.9h5.1.3v-.3-1.9-.3h-.3-5.1v-2.7h5.3.3v-.3-1.9-.3h-.3-8-.3v.3 12.5.3h.3 8.2.3v-.3-1.9-.3z"></path>
                  <path d="m51 1.8h-.3v.3 5h-5.9v-5-.3h-.3-2.4-.3v.3 12.5.3h.3 2.4.3v-.3-5h5.9v5 .3h.3 2.4.3v-.3-12.5-.3h-.3z"></path>
                  <path d="m224.8 24.5c-.6-1.1-1.5-1.9-2.6-2.4-1.1-.6-2.3-.8-3.6-.8-1.4 0-2.6.3-3.7.9s-1.9 1.4-2.6 2.5c-.6 1.1-.9 2.2-.9 3.4s.3 2.4.9 3.4l.3-.2-.3.2c.6 1 1.5 1.8 2.6 2.4l.1-.2v-.1l-.1.3c1.1.6 2.3.9 3.7.9s2.6-.3 3.7-.9v-.1.1c1.1-.6 2-1.4 2.6-2.4s.9-2.2.9-3.4c0-1.4-.4-2.5-1-3.6zm-3.1 6.6-.2-.2c-.8.7-1.7 1.1-2.9 1.1-.8 0-1.5-.2-2.1-.5s-1.1-.8-1.4-1.4-.5-1.3-.5-2.1.2-1.5.5-2.1l-.3-.1.2.1c.3-.6.8-1.1 1.4-1.4l-.1-.3.1.3c.6-.3 1.3-.5 2.1-.5s1.5.2 2.1.5l.1-.3-.1.3c.6.3 1.1.8 1.5 1.4l.2-.1-.2.1c.3.6.5 1.3.5 2.1 0 1.2-.4 2.2-1.1 2.9zm2.9.1.1.1z"></path>
                  <path d="m240.8 21.4h-7.6-.3v.3 12.5.3h.3 2.4.3v-.3-5.1h4.9.3v-.3-1.9-.3h-.3-4.9v-2.7h4.9.3v-.3-1.9-.3z"></path>
                  <path d="m30.9 41.7-18.2 26.5h18.3v4.8h-28.7l18.2-26.5h-17.1v-4.7zm24.8 0v4.7h-14.1v8.2h13.5v4.7h-13.5v8.9h14.5v4.8h-20.5v-31.3zm15.9 0c2.9 0 5.3.8 7.2 2.4 1.8 1.6 2.8 3.7 2.8 6.3 0 1.8-.5 3.3-1.4 4.6s-2.3 2.3-4.1 3.1c1 .5 1.9 1.3 2.7 2.2s1.7 2.5 2.9 4.7c1.9 3.8 3.3 6.4 4.2 7.8h-6.7c-.5-.7-1.1-1.8-1.9-3.3-1.7-3.3-3-5.6-3.8-6.7-.8-1.2-1.6-2-2.3-2.5s-1.6-.7-2.6-.7h-2.2v13.4h-6v-31.3zm-1.4 13.4c1.6 0 2.8-.4 3.7-1.2s1.4-1.9 1.4-3.2c0-1.4-.4-2.5-1.3-3.2s-2.2-1.1-3.8-1.1h-3.8v8.7zm32.4-13.8c3.2 0 6.1.7 8.7 2s4.7 3.2 6.2 5.8c1.5 2.5 2.3 5.3 2.3 8.2s-.8 5.6-2.3 8.1-3.5 4.4-6.2 5.8c-2.6 1.4-5.6 2.1-8.8 2.1s-6.2-.7-8.8-2.1-4.7-3.3-6.2-5.8-2.2-5.2-2.2-8.1.7-5.6 2.2-8.1 3.5-4.5 6.1-5.9c2.7-1.3 5.7-2 9-2zm-11 16.1c0 2.1.5 3.9 1.4 5.6s2.2 2.9 3.9 3.8 3.6 1.4 5.7 1.4c3.2 0 5.8-1 7.9-3s3.1-4.6 3.1-7.8c0-2.1-.5-3.9-1.4-5.6s-2.2-3-3.9-3.9-3.6-1.4-5.7-1.4-4 .5-5.7 1.4-3 2.2-3.9 3.8c-.9 1.7-1.4 3.6-1.4 5.7zm46.7-15.7v26.5h15.2v4.8h-21.2v-31.3zm25.5 0v31.3h-6v-31.3zm10.2 0 10.3 12.3 10.3-12.3h5.4v31.3h-6v-22h-.2l-9 11h-.9l-9-11h-.2v22h-6v-31.3zm37.1 0v31.3h-6v-31.3zm32 0v4.7h-11.1v26.6h-6v-26.5h-11.1v-4.7zm13.2-.4c3 0 6 .8 8.8 2.3v5.4c-3.2-2-6.1-2.9-8.6-2.9-1.5 0-2.7.3-3.6.9-.8.6-1.3 1.4-1.3 2.3 0 1.2.8 2.3 2.4 3.3.4.3 2.2 1.1 5.2 2.5 2.6 1.2 4.4 2.5 5.5 4s1.7 3.2 1.7 5.3c0 2.7-1 4.8-2.9 6.5-1.9 1.6-4.4 2.5-7.5 2.5-2 0-3.7-.2-5.2-.6-1.4-.4-3-1.2-4.8-2.3v-5.9c3.3 2.8 6.5 4.2 9.4 4.2 1.5 0 2.7-.3 3.6-1 .9-.6 1.4-1.5 1.4-2.5 0-1.4-.8-2.6-2.4-3.5-1.3-.7-3-1.6-5.1-2.6-2.5-1.1-4.3-2.4-5.5-3.9s-1.8-3.2-1.8-5.2c0-2.6 1-4.7 2.9-6.3 2-1.7 4.6-2.5 7.8-2.5z"></path>
                  <path d="m102.5 53.3 4.6 4.6-4.6 4.6-4.6-4.6z"></path>
                </g>
              </g>
            </svg>
            
            {/* RIGHT POLYGON DOT */}
            <div className="w-4 h-4 bg-white rotate-45 opacity-80 animate-pulse" style={{ animationDelay: '1s' }}></div>
          </div>

          {/* SUBTITLE */}
          <div 
            className="text-center tracking-[0.35em] text-base sm:text-lg font-black pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(circle at center, #FFFFFF 20%, #2DF872 100%)', 
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
              textShadow: '0 0 5px rgba(45, 248, 114, 0.5)'
            }}
          >
              <p className="mb-3">EXPLORE NEW PATHS.</p>
              <p>FIND YOUR GIFT.</p>
          </div>

          {/* ENTER BUTTON - ADDED onClick AND disabled */}
          <div className="pointer-events-auto">
            <EnterButton onClick={handleEnter} disabled={isTransitioning} />
          </div>

        </div>

      </div>

      {/* ACCESSIBLE VERSION BUTTON (Top Right) (UNCHANGED) */}
      <div className="absolute top-8 right-8 pointer-events-auto z-20">
        <a 
          href="https://www.youtube.com/playlist?list=PLDjMP4ry31tvJnmVnYLWRF3w99vWym5Uf" 
          target="_blank" 
          rel="noopener noreferrer"
          className="block group"
        >
          <div className="relative">
            {/* SVG Background (UNCHANGED) */}
            <svg width="220" height="75" viewBox="0 0 201 63" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute inset-0 w-full h-full">
              <g filter="url(#filter0_f_1040_17652)">
                <path d="M8.92908 46.1445L15.3062 54.2378C15.6855 54.7191 16.2644 55 16.8772 55H188.5C190.709 55 192.5 53.2091 192.5 51V47.5789V18.0933C192.5 17.6442 192.349 17.2082 192.071 16.8555L185.694 8.76218C185.315 8.28089 184.736 8 184.123 8H12.5C10.2909 8 8.5 9.79086 8.5 12V15.4211V44.9067C8.5 45.3558 8.65114 45.7918 8.92908 46.1445Z" fill="#08110A" fillOpacity="0.8"></path>
              </g>
              <path d="M51.5 8H182.172C182.702 8 183.211 8.21071 183.586 8.58579L191.914 16.9142C192.289 17.2893 192.5 17.798 192.5 18.3284V48V51.5C192.5 53.7091 190.709 55.5 188.5 55.5H176.5M28 8H16.5C14.2909 8 12.5 9.79086 12.5 12V15.5V45.1414C12.5 45.6896 12.725 46.2138 13.1225 46.5914L21.9211 54.95C22.2928 55.3031 22.7859 55.5 23.2986 55.5H68.5M81 55.5H168.5" stroke="white" strokeLinecap="round" strokeLinejoin="round"></path>
              <path d="M9.15937 49.5694L18.3264 58.8162C19.0775 59.5738 20.1001 60 21.167 60H177.658C178.735 60 179.767 59.5652 180.52 58.7942L196.363 42.5655C197.092 41.8183 197.5 40.8155 197.5 39.7713V18.2043C197.5 17.1746 197.103 16.1846 196.392 15.4403L185.682 4.23607C184.927 3.44658 183.882 3 182.79 3H28.0317C27.0456 3 26.0943 3.36425 25.3603 4.02283L9.3288 18.4079C8.48327 19.1666 8.00022 20.249 8.00021 21.385L8.00001 46.7533C8 47.8081 8.41669 48.8203 9.15937 49.5694Z" stroke="white" strokeOpacity="0.2"></path>
              <defs>
                <filter id="filter0_f_1040_17652" x="0.5" y="0" width="200" height="63" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                  <feFlood floodOpacity="0" result="BackgroundImageFix"></feFlood>
                  <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"></feBlend>
                  <feGaussianBlur stdDeviation="4" result="effect1_foregroundBlur_1040_17652"></feGaussianBlur>
                </filter>
              </defs>
            </svg>
            
            {/* Button Content (UNCHANGED) */}
            <div className="relative flex items-center justify-center gap-4 px-10 py-6 h-[75px]">
              <span className="text-white text-lg font-medium tracking-wide group-hover:text-green-400 transition-colors">
                Accessible version
              </span>
              <svg width="24" height="23" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="group-hover:translate-x-1 transition-transform">
                <path d="M11.5 5L16.5 10L11.5 15" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                <path d="M4.5 7L7.5 10L4.5 13" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
              </svg>
            </div>
          </div>
        </a>
      </div>
    </div>
  );
}

// --- NEW PARENT/WRAPPER COMPONENT ---
function AppWrapper() {
  // State to determine which component is currently rendered
  const [showMainScene, setShowMainScene] = useState(true);

  // Function passed to DisplayScene to trigger the view switch
  const handleZoomOutComplete = () => {
    setShowMainScene(false);
  };
  
  // ----------------------------------------------------
  // CONDITIONAL RENDERING: Render based on state
  // ----------------------------------------------------
  return (
    // If showMainScene is true, display the zoomable scene, 
    // passing the function to switch the view on completion.
    // If showMainScene is false, display the FirstScene component.
    showMainScene 
      ? <DisplayScene onZoomOutComplete={handleZoomOutComplete} /> 
      : <FirstScene />
  );
}

// Export the wrapper component
export default AppWrapper;