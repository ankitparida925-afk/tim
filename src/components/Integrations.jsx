import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import newLogo from '../assets/new_logo.svg';
import airtableLogo from '../assets/airtable_logo.jpg';
import logo3 from '../assets/logo3.webp';
import logo4 from '../assets/logo4.png';
import pipedriveLogo from '../assets/pipedrive_logo.png';
import unnamedLogo from '../assets/unnamed_logo.webp';
import unnamedLogo2 from '../assets/unnamed_logo_2.png';
import imagesLogo from '../assets/images_logo.png';
import unnamedLogo3 from '../assets/unnamed_logo_3.png';

const Integrations = () => {
  const sectionRef = useRef(null);
  
  // Track vertical scroll progress of this section as it moves through the viewport
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  // Apply a spring physics smoothing to the raw scroll value
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 50,
    damping: 20,
    mass: 0.5,
    restDelta: 0.001
  });

  // Map the SMOOTHED scroll progress to horizontal translation
  // Use fixed pixels so it scrolls a consistent, satisfying amount on both mobile and desktop
  const x = useTransform(smoothProgress, [0, 1], ["0px", "-800px"]);

  return (
    <section ref={sectionRef} className="w-full relative min-h-[600px] lg:min-h-[800px] flex flex-col items-center font-sans overflow-hidden bg-[#f1f5f9] py-20">
      
      {/* Moving Background & Logos Layer */}
      <motion.div 
        style={{ x }}
        className="absolute top-0 left-0 h-full w-[3500px] z-0 pointer-events-none"
      >
        {/* SVG Tile Grid Pattern */}
        <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="tile-shadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="3" dy="4" stdDeviation="4" floodColor="#cbd5e1" floodOpacity="0.5" />
            </filter>
            <pattern id="grid-pattern" width="142" height="142" patternUnits="userSpaceOnUse" style={{ overflow: 'visible' }}>
              <rect x="1" y="1" width="140" height="140" rx="32" fill="#f8fafc" filter="url(#tile-shadow)"/>
              <rect x="1" y="1" width="140" height="140" rx="32" fill="none" stroke="#ffffff" strokeWidth="2" opacity="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-pattern)" />
        </svg>

        {/* Logos Overlay */}
        <div className="absolute inset-0 w-full h-full">
          {[0, 3, 1, 4, 2, 0, 1, 3, 4, 2, 3, 0, 4, 1, 2, 0, 4, 3, 1, 2, 4, 0, 3, 2].map((logoIndex, i) => {
            const row4LogosData = [
              { src: pipedriveLogo, className: "w-24 h-24 drop-shadow-md object-contain" },
              { src: unnamedLogo, className: "w-24 h-24 rounded-2xl drop-shadow-md object-contain mix-blend-multiply" },
              { src: unnamedLogo2, className: "w-24 h-24 drop-shadow-md object-contain" },
              { src: imagesLogo, className: "w-24 h-24 rounded-2xl drop-shadow-md object-contain mix-blend-multiply" },
              { src: unnamedLogo3, className: "w-24 h-24 scale-[1.75] rounded-2xl drop-shadow-md object-contain" }
            ];
            const logo = row4LogosData[logoIndex];
            
            return (
              <div 
                key={`row4-${i}`}
                className="absolute top-[426px] w-[142px] h-[142px] flex items-center justify-center"
                style={{ left: `${i * 142}px` }}
              >
                <img src={logo.src} alt="Integration Logo" className={logo.className} />
              </div>
            );
          })}

          {[0, 2, 3, 1, 0, 3, 2, 0, 1, 3, 1, 2, 0, 3, 1, 2, 3, 0, 2, 1, 3, 0, 1, 2].map((logoIndex, i) => {
            const logosData = [
              { src: newLogo, className: "w-24 h-24 drop-shadow-md" },
              { src: airtableLogo, className: "w-24 h-24 rounded-2xl mix-blend-multiply drop-shadow-md object-contain" },
              { src: logo3, className: "w-24 h-24 rounded-2xl mix-blend-multiply drop-shadow-md object-contain" },
              { src: logo4, className: "w-24 h-24 scale-[3] rounded-2xl mix-blend-multiply drop-shadow-md object-contain" }
            ];
            const logo = logosData[logoIndex];
            
            return (
              <div 
                key={`row3-${i}`}
                className="absolute top-[284px] w-[142px] h-[142px] flex items-center justify-center"
                style={{ left: `${i * 142}px` }}
              >
                <img src={logo.src} alt="Integration Logo" className={logo.className} />
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Ambient Gradient Blooms (Static on screen, scaled for mobile) */}
      <div className="absolute top-[-10%] right-[10%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-purple-300 rounded-full blur-[80px] md:blur-[100px] opacity-40 mix-blend-multiply pointer-events-none z-0"></div>
      <div className="absolute top-[0%] right-[-10%] w-[350px] md:w-[600px] h-[350px] md:h-[600px] bg-orange-200 rounded-full blur-[90px] md:blur-[120px] opacity-50 mix-blend-multiply pointer-events-none z-0"></div>

      {/* Content overlay */}
      <motion.div 
        initial={{ opacity: 0, y: 70 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.0, ease: "easeOut" }}
        className="w-full relative z-10 flex flex-col items-center flex-grow pt-[10%] md:pt-[4%] px-4 sm:px-8"
      >
        <div className="bg-white border border-gray-100/50 text-[#7c3aed] px-4 md:px-5 py-1.5 rounded-full text-[12px] md:text-[13px] font-semibold mb-6 shadow-sm backdrop-blur-sm">
          Automate from Meetings
        </div>

        <h2 className="text-[28px] sm:text-[36px] lg:text-[48px] font-bold text-[#111827] mb-12 tracking-tight text-center max-w-3xl drop-shadow-sm leading-tight px-2">
          Yep, Meetmind support's that
        </h2>
        
        <div className="flex-grow"></div>

        <button className="bg-[#7c3aed] hover:bg-[#6d28d9] transition-colors text-white px-7 py-3.5 rounded-xl font-semibold text-[14px] shadow-[0_10px_30px_rgba(124,58,237,0.3)] mt-20">
          Explore all integrations
        </button>
      </motion.div>

    </section>
  );
};

export default Integrations;
