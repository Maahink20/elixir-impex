import { motion } from 'framer-motion';

/**
 * GlobalReachMap
 * High-elegance minimalist vector world map with glowing trade route arcs
 * and destination nodes radiating from India across global pharmaceutical hubs.
 */
const GlobalReachMap = () => {
  // Hub coordinates (viewBox 0 0 1000 500)
  // India hub: (660, 240)
  const india = { x: 660, y: 240 };

  const destinations = [
    { name: 'North America (US)', x: 220, y: 170, curve: 'M660,240 Q440,110 220,170' },
    { name: 'South America (Brazil)', x: 330, y: 340, curve: 'M660,240 Q480,360 330,340' },
    { name: 'Europe (Germany/UK)', x: 505, y: 155, curve: 'M660,240 Q575,150 505,155' },
    { name: 'Middle East (UAE)', x: 590, y: 225, curve: 'M660,240 Q625,220 590,225' },
    { name: 'Africa (Kenya/SA)', x: 560, y: 320, curve: 'M660,240 Q620,310 560,320' },
    { name: 'Asia Pacific (Singapore)', x: 750, y: 285, curve: 'M660,240 Q710,250 750,285' },
    { name: 'Australia (Sydney)', x: 860, y: 380, curve: 'M660,240 Q800,340 860,380' },
    { name: 'Japan', x: 830, y: 185, curve: 'M660,240 Q760,175 830,185' },
  ];

  return (
    <div className="relative w-full h-[320px] sm:h-[380px] lg:h-[440px] flex items-center justify-center select-none overflow-hidden">
      <svg
        viewBox="0 0 1000 500"
        className="w-full h-full object-contain filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.2)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Subtle gold radial glow for nodes */}
          <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#E5AC48" stopOpacity="0.9" />
            <stop offset="40%" stopColor="#C98E2E" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#C98E2E" stopOpacity="0" />
          </radialGradient>

          {/* Golden arc stroke gradient */}
          <linearGradient id="arcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C98E2E" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#E5AC48" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#C98E2E" stopOpacity="0.3" />
          </linearGradient>

          {/* India epicenter pulse */}
          <radialGradient id="indiaPulse" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="50%" stopColor="#E5AC48" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#C98E2E" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* ── Background Subtle Latitude/Longitude Grid Lines ── */}
        <g stroke="#3C6355" strokeWidth="0.5" strokeDasharray="3 5" opacity="0.35">
          <line x1="60" y1="125" x2="940" y2="125" />
          <line x1="60" y1="250" x2="940" y2="250" />
          <line x1="60" y1="375" x2="940" y2="375" />
          <line x1="250" y1="40" x2="250" y2="460" />
          <line x1="500" y1="40" x2="500" y2="460" />
          <line x1="750" y1="40" x2="750" y2="460" />
        </g>

        {/* ── Minimalist Vector Continents in Muted Sage (#3C6355) ── */}
        <g fill="#274F41" stroke="#3C6355" strokeWidth="1" opacity="0.95">
          {/* North America */}
          <path d="M110,90 Q150,60 220,70 Q280,85 300,120 Q310,160 280,210 Q240,230 200,240 Q160,250 145,210 Q120,180 95,140 Z" />
          {/* Greenland */}
          <path d="M330,50 Q360,40 380,55 Q370,85 340,80 Z" />
          {/* Central America & Caribbean */}
          <path d="M200,240 Q225,260 240,290 Q225,300 215,280 Q205,260 195,250 Z" />
          {/* South America */}
          <path d="M250,295 Q300,290 350,330 Q370,380 340,440 Q305,470 285,440 Q265,390 245,340 Z" />
          {/* Europe */}
          <path d="M470,110 Q520,95 560,115 Q565,160 520,180 Q480,185 460,150 Z" />
          {/* United Kingdom & Scandinavia */}
          <path d="M465,115 Q485,90 495,115 Z M510,70 Q540,60 545,95 Q520,105 510,70 Z" />
          {/* Africa */}
          <path d="M465,195 Q540,190 575,240 Q585,300 560,380 Q515,420 485,380 Q445,310 440,250 Z" />
          {/* Asia Mainland */}
          <path d="M570,110 Q660,80 810,95 Q890,130 870,220 Q820,250 780,280 Q740,270 705,240 Q670,280 635,260 Q600,230 570,180 Z" />
          {/* Indian Subcontinent (prominently refined) */}
          <path d="M635,220 Q660,205 685,225 Q680,265 660,305 Q640,265 635,220 Z" fill="#2C594A" stroke="#4A7566" strokeWidth="1.2" />
          {/* Japan */}
          <path d="M850,155 Q865,150 860,190 Q845,195 850,155 Z" />
          {/* Southeast Asia Islands & Indonesia */}
          <path d="M750,295 Q785,290 820,310 Q790,325 755,305 Z" />
          {/* Australia */}
          <path d="M790,340 Q860,325 900,360 Q910,420 850,440 Q800,420 780,380 Z" />
          {/* New Zealand */}
          <path d="M925,415 Q945,410 935,445 Z" />
        </g>

        {/* ── Trade Route Arcs (Glowing Animated Curves) ── */}
        <g fill="none">
          {destinations.map((dest, i) => (
            <g key={dest.name}>
              {/* Soft blurred background halo for arc */}
              <path
                d={dest.curve}
                stroke="#C98E2E"
                strokeWidth="2.5"
                strokeOpacity="0.3"
                className="filter blur-[1px]"
              />
              {/* Sharp primary arc line */}
              <motion.path
                d={dest.curve}
                stroke="url(#arcGrad)"
                strokeWidth="1.4"
                strokeDasharray="6 4"
                initial={{ pathOffset: 0 }}
                animate={{ pathOffset: 1 }}
                transition={{
                  duration: 4.5 + i * 0.4,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />
            </g>
          ))}
        </g>

        {/* ── Destination Nodes (Glowing Amber Hubs) ── */}
        {destinations.map((dest) => (
          <g key={dest.name}>
            {/* Outer halo */}
            <circle cx={dest.x} cy={dest.y} r="10" fill="url(#nodeGlow)" />
            {/* Core dot */}
            <circle cx={dest.x} cy={dest.y} r="3" fill="#E5AC48" stroke="#FFFFFF" strokeWidth="0.8" />
          </g>
        ))}

        {/* ── Epicenter Hub: INDIA (Warm Golden Radiant Core) ── */}
        <g>
          {/* Outward pulsing rings */}
          <motion.circle
            cx={india.x}
            cy={india.y}
            r="16"
            fill="none"
            stroke="#C98E2E"
            strokeWidth="1.5"
            initial={{ scale: 0.5, opacity: 0.9 }}
            animate={{ scale: [0.5, 1.8], opacity: [0.9, 0] }}
            style={{ transformOrigin: `${india.x}px ${india.y}px` }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
          />
          <motion.circle
            cx={india.x}
            cy={india.y}
            r="12"
            fill="none"
            stroke="#E5AC48"
            strokeWidth="1.2"
            initial={{ scale: 0.5, opacity: 0.8 }}
            animate={{ scale: [0.5, 1.6], opacity: [0.8, 0] }}
            style={{ transformOrigin: `${india.x}px ${india.y}px` }}
            transition={{ duration: 2.2, delay: 0.7, repeat: Infinity, ease: 'easeOut' }}
          />
          {/* Amber epicenter glow */}
          <circle cx={india.x} cy={india.y} r="14" fill="url(#indiaPulse)" />
          {/* Solid white/gold center pin */}
          <circle cx={india.x} cy={india.y} r="4.5" fill="#FFFFFF" stroke="#C98E2E" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
};

export default GlobalReachMap;