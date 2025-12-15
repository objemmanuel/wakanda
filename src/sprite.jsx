import React, { useState, useEffect, useRef } from 'react';

export default function Sprite() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [scrollZoom, setScrollZoom] = useState(1);
  const [particles, setParticles] = useState([]);
  const containerRef = useRef(null);

  // Initialize particles
  useEffect(() => {
    const newParticles = Array.from({ length: 80 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      speed: Math.random() * 3 + 2,
      opacity: Math.random() * 0.8 + 0.5,
      delay: Math.random() * 5
    }));
    setParticles(newParticles);
  }, []);

  // Mouse move handler
  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Scroll handler for zoom
  useEffect(() => {
    const handleWheel = (e) => {
      e.preventDefault();
      
      // Scroll up (negative deltaY) = zoom in, scroll down (positive deltaY) = zoom out
      setScrollZoom((prevZoom) => {
        const zoomChange = -e.deltaY * 0.001;
        const newZoom = prevZoom + zoomChange;
        return Math.max(1, Math.min(newZoom, 1.5));
      });
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWheel);
  }, []);

  return (
    <div 
      ref={containerRef}
      className="relative w-full min-h-screen overflow-hidden bg-black"
    >
      {/* Particle System */}
      <div className="absolute inset-0 pointer-events-none z-10">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute rounded-full bg-emerald-400"
            style={{
              left: `${particle.x}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              opacity: particle.opacity,
              animation: `fall ${particle.speed * 3}s linear infinite`,
              animationDelay: `${particle.delay}s`,
              boxShadow: `0 0 ${particle.size * 4}px rgba(16, 185, 129, 0.9), 0 0 ${particle.size * 8}px rgba(16, 185, 129, 0.5)`,
              filter: 'blur(0.3px)'
            }}
          />
        ))}
      </div>

      {/* Star-like particles */}
      <div className="absolute inset-0 pointer-events-none z-10">
        {particles.slice(0, 30).map((particle) => (
          <div
            key={`star-${particle.id}`}
            className="absolute"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              animation: `twinkle ${particle.speed * 2}s ease-in-out infinite`,
              animationDelay: `${particle.delay}s`
            }}
          >
            <div 
              className="relative"
              style={{
                width: `${particle.size * 3}px`,
                height: `${particle.size * 3}px`
              }}
            >
              <div className="absolute inset-0 bg-emerald-300 rounded-full blur-sm" 
                style={{ opacity: 0.9 }} 
              />
              <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-emerald-200 to-transparent" 
                style={{ transform: 'translateY(-50%)', opacity: 0.9 }} 
              />
              <div className="absolute left-1/2 top-0 h-full w-0.5 bg-gradient-to-b from-transparent via-emerald-200 to-transparent" 
                style={{ transform: 'translateX(-50%)', opacity: 0.9 }} 
              />
            </div>
          </div>
        ))}
      </div>

      {/* Background Image with Parallax */}
      <div 
        className="absolute inset-0 transition-transform duration-700 ease-out"
        style={{
          transform: `
            translate(${mousePos.x * 30}px, ${mousePos.y * 30}px) 
            scale(${scrollZoom})
          `,
          transformOrigin: 'center center'
        }}
      >
        {/* Replace 'YOUR_IMAGE_URL_HERE' with your actual image URL */}
        <div 
          className="w-full h-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/sprite-bg.png')`
          }}
        />
      </div>

      {/* Content Layer */}
      <div className="relative z-30 w-full h-screen flex flex-col">
        {/* Top Navigation */}
        <div className="absolute top-8 right-8 flex items-center gap-4">
          {/* Menu Button */}
          <button className="group relative">
            <div className="relative">
              <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M29.7216 51.7455L43.5724 46.0083C44.6751 45.5516 45.5511 44.6755 46.0078 43.5729L51.745 29.7221C52.2017 28.6194 52.2017 27.3805 51.745 26.2779L46.0078 12.4271C45.5511 11.3245 44.675 10.4484 43.5724 9.99171L29.7216 4.25451C28.619 3.79778 27.3801 3.79778 26.2774 4.2545L12.4266 9.99171C11.324 10.4484 10.4479 11.3245 9.99122 12.4271L4.25401 26.2779C3.79729 27.3806 3.79729 28.6195 4.25401 29.7221L9.99122 43.5729C10.4479 44.6755 11.324 45.5516 12.4266 46.0083L26.2774 51.7455C27.3801 52.2022 28.619 52.2022 29.7216 51.7455Z" 
                  stroke="white" 
                  strokeLinejoin="round"
                  className="transition-all group-hover:stroke-emerald-400"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-1">
                <div className="w-6 h-0.5 bg-white group-hover:bg-emerald-400 transition-colors"></div>
                <div className="w-6 h-0.5 bg-white group-hover:bg-emerald-400 transition-colors"></div>
                <div className="w-6 h-0.5 bg-white group-hover:bg-emerald-400 transition-colors"></div>
              </div>
            </div>
          </button>
        </div>

        {/* Watch Button - Center */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 translate-x-40 translate-y-8">
          <button className="group relative">
            {/* Main Button Container */}
            <div className="relative flex items-center gap-3 px-4 py-2 border border-white/40 rounded-full backdrop-blur-sm bg-transparent hover:border-emerald-400 transition-all">
              {/* Eye Icon */}
              <div className="flex items-center justify-center">
                <svg className="w-8 h-8" width="35" height="32" viewBox="0 0 35 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M7.78567 15.5386L7.55478 15.0951L6.8964 15.4378L7.46143 15.9192L7.78567 15.5386ZM17.5296 10.4658L17.7945 10.0418L17.5522 9.89037L17.2987 10.0223L17.5296 10.4658ZM25.6495 15.5386L26.0248 15.869L26.4141 15.4267L25.9144 15.1145L25.6495 15.5386ZM8.01656 15.9821L17.7605 10.9093L17.2987 10.0223L7.55478 15.0951L8.01656 15.9821ZM17.2647 10.8899L25.3846 15.9626L25.9144 15.1145L17.7945 10.0418L17.2647 10.8899ZM25.6495 15.5386C25.2742 15.2082 25.2743 15.2081 25.2743 15.2081C25.2743 15.2081 25.2742 15.2081 25.2742 15.2082C25.2741 15.2083 25.274 15.2084 25.2738 15.2087C25.2733 15.2092 25.2726 15.21 25.2715 15.2112C25.2695 15.2135 25.2663 15.2172 25.2619 15.2221C25.2532 15.2319 25.2399 15.2467 25.2223 15.2662C25.1871 15.3054 25.1346 15.3633 25.0663 15.4374C24.9296 15.5856 24.73 15.7981 24.4801 16.0536C23.9797 16.5651 23.2805 17.2458 22.4833 17.9249C21.6842 18.6056 20.7974 19.2756 19.9216 19.773C19.0358 20.2761 18.2131 20.5725 17.5296 20.5725V21.5725C18.4701 21.5725 19.4743 21.1771 20.4155 20.6426C21.3667 20.1024 22.3068 19.3889 23.1318 18.6861C23.9586 17.9818 24.6803 17.2789 25.1949 16.7529C25.4525 16.4895 25.6589 16.2698 25.8014 16.1153C25.8726 16.0381 25.9279 15.9771 25.9657 15.9352C25.9845 15.9142 25.999 15.898 26.009 15.8868C26.0139 15.8812 26.0177 15.8769 26.0204 15.874C26.0217 15.8725 26.0227 15.8713 26.0235 15.8705C26.0238 15.87 26.0241 15.8697 26.0244 15.8695C26.0245 15.8693 26.0246 15.8692 26.0246 15.8691C26.0247 15.869 26.0248 15.869 25.6495 15.5386ZM17.5296 20.5725C16.8358 20.5725 15.906 20.2695 14.8557 19.7582C13.8202 19.2541 12.7259 18.577 11.7212 17.8923C10.7183 17.2088 9.81428 16.5243 9.16048 16.0102C8.83384 15.7533 8.57027 15.5395 8.38876 15.3902C8.29802 15.3156 8.22782 15.2571 8.18055 15.2175C8.15691 15.1977 8.13901 15.1826 8.12714 15.1725C8.1212 15.1675 8.11677 15.1638 8.11389 15.1613C8.11245 15.1601 8.1114 15.1592 8.11073 15.1586C8.1104 15.1584 8.11016 15.1582 8.11003 15.1581C8.10996 15.158 8.10993 15.158 8.1099 15.1579C8.10989 15.1579 8.10992 15.158 7.78567 15.5386C7.46143 15.9192 7.4615 15.9192 7.46159 15.9193C7.46166 15.9194 7.46178 15.9195 7.46191 15.9196C7.46217 15.9198 7.46253 15.9201 7.46298 15.9205C7.46389 15.9213 7.4652 15.9224 7.46689 15.9238C7.47028 15.9267 7.47522 15.9309 7.48167 15.9363C7.49458 15.9472 7.51355 15.9632 7.53828 15.984C7.58775 16.0254 7.66029 16.0858 7.75351 16.1625C7.93994 16.3158 8.20924 16.5343 8.54234 16.7963C9.20803 17.3198 10.131 18.0187 11.1581 18.7187C12.1834 19.4175 13.322 20.1238 14.418 20.6574C15.4992 21.1837 16.5994 21.5725 17.5296 21.5725V20.5725Z" fill="white"/>
                  <path d="M13.1919 15.6844L12.9558 15.2436L12.4213 15.53L12.8043 16.0002L13.1919 15.6844ZM17.2171 13.5276L17.4875 13.107L17.2401 12.948L16.9809 13.0869L17.2171 13.5276ZM20.5713 15.6844L21.0132 15.9183L21.2282 15.5123L20.8417 15.2638L20.5713 15.6844ZM13.4281 16.1251L17.4532 13.9683L16.9809 13.0869L12.9558 15.2436L13.4281 16.1251ZM16.9466 13.9482L20.3009 16.1049L20.8417 15.2638L17.4875 13.107L16.9466 13.9482ZM20.5713 15.6844C20.1294 15.4504 20.1295 15.4502 20.1296 15.4501C20.1296 15.4501 20.1297 15.45 20.1297 15.4499C20.1298 15.4498 20.1298 15.4497 20.1299 15.4496C20.1299 15.4495 20.1299 15.4495 20.1298 15.4496C20.1297 15.45 20.1292 15.4508 20.1285 15.4522C20.127 15.455 20.1243 15.4598 20.1204 15.4667C20.1128 15.4804 20.1005 15.502 20.0837 15.5303C20.0501 15.5869 19.9986 15.6702 19.93 15.7712C19.7923 15.974 19.5891 16.2435 19.3273 16.5113C18.7949 17.0559 18.0776 17.5372 17.2171 17.5372V18.5372C18.4649 18.5372 19.4247 17.8421 20.0424 17.2103C20.3556 16.8899 20.5956 16.5711 20.7574 16.3328C20.8386 16.2132 20.9009 16.1127 20.9436 16.0407C20.965 16.0046 20.9816 15.9756 20.9932 15.9549C20.999 15.9445 21.0036 15.9362 21.0069 15.93C21.0086 15.927 21.0099 15.9244 21.011 15.9225C21.0115 15.9215 21.012 15.9207 21.0123 15.92C21.0125 15.9196 21.0127 15.9193 21.0128 15.9191C21.0129 15.9189 21.013 15.9187 21.013 15.9187C21.0131 15.9185 21.0132 15.9183 20.5713 15.6844ZM17.2171 17.5372C16.3353 17.5372 15.4411 17.0365 14.7243 16.4688C14.3746 16.1919 14.0857 15.9139 13.8843 15.705C13.7839 15.6008 13.7061 15.5147 13.654 15.4554C13.628 15.4258 13.6085 15.4031 13.596 15.3882C13.5897 15.3808 13.5852 15.3753 13.5824 15.372C13.581 15.3703 13.5801 15.3692 13.5796 15.3686C13.5794 15.3683 13.5793 15.3682 13.5793 15.3682C13.5793 15.3682 13.5793 15.3682 13.5793 15.3683C13.5794 15.3683 13.5794 15.3684 13.5794 15.3684C13.5795 15.3685 13.5796 15.3686 13.1919 15.6844C12.8043 16.0002 12.8044 16.0003 12.8045 16.0004C12.8045 16.0004 12.8046 16.0006 12.8047 16.0007C12.8049 16.0009 12.8051 16.0011 12.8053 16.0014C12.8058 16.002 12.8063 16.0027 12.807 16.0035C12.8084 16.0052 12.8103 16.0075 12.8126 16.0102C12.8172 16.0158 12.8237 16.0236 12.832 16.0334C12.8485 16.053 12.8723 16.0807 12.9028 16.1155C12.9638 16.1849 13.0522 16.2826 13.1644 16.399C13.3883 16.6313 13.7103 16.9415 14.1034 17.2528C14.8721 17.8615 15.9904 18.5372 17.2171 18.5372V17.5372Z" fill="white"/>
                  <circle cx="17.2931" cy="15.9869" r="0.819932" stroke="white"/>
                </svg>
              </div>
              
              {/* Hexagon with Dot */}
              <div className="flex items-center justify-center">
                <svg width="36" height="42" viewBox="0 0 36 42" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.5 17.2887C17.8094 17.11 18.1906 17.11 18.5 17.2887L20.9641 18.7113C21.2735 18.89 21.4641 19.2201 21.4641 19.5774V22.4226C21.4641 22.7799 21.2735 23.11 20.9641 23.2887L18.5 24.7113C18.1906 24.89 17.8094 24.89 17.5 24.7113L15.0359 23.2887C14.7265 23.11 14.5359 22.7799 14.5359 22.4226V19.5774C14.5359 19.2201 14.7265 18.89 15.0359 18.7113L17.5 17.2887Z" fill="white"/>
                </svg>
              </div>
              
              {/* Watch Text */}
              <span className="text-white text-sm font-semibold tracking-[0.2em] pr-2 group-hover:text-emerald-400 transition-colors">
                WATCH
              </span>
            </div>
            
            {/* Decorative Lines Layer */}
            <div className="absolute inset-0 pointer-events-none">
              <svg width="147" height="67" viewBox="0 0 147 67" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 1H31" stroke="#2DF872" strokeLinecap="round"></path>
                <path d="M104 66H111" stroke="#2DF872" strokeLinecap="round"></path>
                <path d="M98 66H100" stroke="#2DF872" strokeLinecap="round"></path>
              </svg>
            </div>
          </button>
        </div>

        {/* Navigation Buttons */}
        <div className="absolute top-1/2 left-12 transform -translate-y-1/2">
          <button className="group relative">
            <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M29.7216 51.7455L43.5724 46.0083C44.6751 45.5516 45.5511 44.6755 46.0078 43.5729L51.745 29.7221C52.2017 28.6194 52.2017 27.3805 51.745 26.2779L46.0078 12.4271C45.5511 11.3245 44.675 10.4484 43.5724 9.99171L29.7216 4.25451C28.619 3.79778 27.3801 3.79778 26.2774 4.2545L12.4266 9.99171C11.324 10.4484 10.4479 11.3245 9.99122 12.4271L4.25401 26.2779C3.79729 27.3806 3.79729 28.6195 4.25401 29.7221L9.99122 43.5729C10.4479 44.6755 11.324 45.5516 12.4266 46.0083L26.2774 51.7455C27.3801 52.2022 28.619 52.2022 29.7216 51.7455Z" 
                stroke="white" 
                strokeLinejoin="round"
                className="transition-all group-hover:stroke-emerald-400"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15 18L9 12L15 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:stroke-emerald-400 transition-colors"/>
              </svg>
            </div>
            <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 text-white text-sm font-bold tracking-wider whitespace-nowrap">
              PREV
            </div>
          </button>
        </div>

        <div className="absolute top-1/2 right-12 transform -translate-y-1/2">
          <button className="group relative">
            <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M29.7216 51.7455L43.5724 46.0083C44.6751 45.5516 45.5511 44.6755 46.0078 43.5729L51.745 29.7221C52.2017 28.6194 52.2017 27.3805 51.745 26.2779L46.0078 12.4271C45.5511 11.3245 44.675 10.4484 43.5724 9.99171L29.7216 4.25451C28.619 3.79778 27.3801 3.79778 26.2774 4.2545L12.4266 9.99171C11.324 10.4484 10.4479 11.3245 9.99122 12.4271L4.25401 26.2779C3.79729 27.3806 3.79729 28.6195 4.25401 29.7221L9.99122 43.5729C10.4479 44.6755 11.324 45.5516 12.4266 46.0083L26.2774 51.7455C27.3801 52.2022 28.619 52.2022 29.7216 51.7455Z" 
                stroke="white" 
                strokeLinejoin="round"
                className="transition-all group-hover:stroke-emerald-400"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 18L15 12L9 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:stroke-emerald-400 transition-colors"/>
              </svg>
            </div>
            <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 text-white text-sm font-bold tracking-wider whitespace-nowrap">
              NEXT
            </div>
          </button>
        </div>

        {/* Bottom Text Content */}
        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 text-center">
          <h1 
            className="text-white text-3xl font-bold tracking-[0.25em] mb-1"
            style={{
              textShadow: '0 0 20px rgba(45, 248, 114, 0.8), 0 0 40px rgba(45, 248, 114, 0.6), 0 0 60px rgba(45, 248, 114, 0.4), 0 0 80px rgba(45, 248, 114, 0.2)'
            }}>
            SPRITE
          </h1>
          <h2 
            className="text-white text-2xl font-bold tracking-[0.35em] mb-5"
            style={{
              textShadow: '0 0 20px rgba(45, 248, 114, 0.8), 0 0 40px rgba(45, 248, 114, 0.6), 0 0 60px rgba(45, 248, 114, 0.4), 0 0 80px rgba(45, 248, 114, 0.2)'
            }}>
            ZERO SUGAR<sup className="text-sm">®</sup>
          </h2>
          <p 
            className="text-white text-xs tracking-[0.35em] font-semibold"
            style={{
              textShadow: '0 0 15px rgba(45, 248, 114, 0.9), 0 0 30px rgba(45, 248, 114, 0.7), 0 0 45px rgba(45, 248, 114, 0.5)'
            }}>
            OPEN YOUR INFINITE POTENTIAL
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes fall {
          0% {
            transform: translateY(-10vh) rotate(0deg);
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

        @keyframes twinkle {
          0%, 100% {
            opacity: 0.4;
            transform: scale(0.8) rotate(0deg);
          }
          50% {
            opacity: 1;
            transform: scale(1.5) rotate(180deg);
          }
        }
      `}</style>
    </div>
  );
}