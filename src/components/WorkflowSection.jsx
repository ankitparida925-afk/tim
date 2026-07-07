import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';

const Page1 = () => (
  <motion.div 
    key="page1"
    initial={{ opacity: 0, y: 20 }} 
    animate={{ opacity: 1, y: 0 }} 
    exit={{ opacity: 0, y: -20 }} 
    transition={{ duration: 0.4 }}
    className="absolute inset-0 w-full h-full flex flex-col items-center bg-gradient-to-br from-[#ffe6b3] via-[#ff95d5] to-[#c782ff] p-6 lg:p-12 overflow-hidden"
  >
    <h3 className="text-white text-[32px] font-bold tracking-tight mb-3 text-center">AI-Powered Search</h3>
    <p className="text-white/90 text-[15px] text-center max-w-[80%] leading-relaxed mb-12">
      Quickly find specific details in your meeting transcriptions with advanced AI filters.
    </p>

    <div className="relative w-full max-w-[95%] h-full">
      <div className="w-full h-full bg-white rounded-t-2xl shadow-[0_-10px_40px_rgba(0,0,0,0.1)] flex flex-col overflow-y-auto pb-10 scrollbar-hide">
        <div className="sticky top-0 bg-white/95 backdrop-blur-sm p-5 z-10 border-b border-gray-50">
          <div className="flex items-center gap-3 bg-gray-50/80 rounded-xl px-4 py-3 border border-gray-100 text-[13px] text-gray-400 font-medium">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            Search
          </div>
        </div>
        <div className="p-6 pt-2">
          {/* Chat Item 1 */}
          <div className="flex gap-4 mb-5">
            <img src="https://i.pravatar.cc/100?img=11" className="w-8 h-8 rounded-full border border-orange-100 shadow-sm" alt="avatar" />
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-bold text-gray-900">John Doe</span>
                <span className="text-[9px] text-gray-400 font-medium">3:26 PM</span>
              </div>
              <p className="text-[11px] text-gray-600 leading-[1.6]">
                The new color palette looks amazing. Can we <span className="bg-[#f4effc] text-[#7c3aed] px-1 rounded">clarify why we chose those specific shades?</span>
              </p>
            </div>
          </div>
          {/* Chat Item 2 */}
          <div className="flex gap-4 mb-5">
            <img src="https://i.pravatar.cc/100?img=5" className="w-8 h-8 rounded-full border border-pink-100 shadow-sm" alt="avatar" />
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-bold text-gray-900">Jane Smith</span>
                <span className="text-[9px] text-gray-400 font-medium">4:12 PM</span>
              </div>
              <p className="text-[11px] text-gray-600 leading-[1.6]">
                User feedback has been crucial in shaping our designs. <span className="bg-[#f4effc] text-[#7c3aed] px-1 rounded">What are the main user feedback points that led to these design changes?</span>
              </p>
            </div>
          </div>
          {/* Chat Item 3 */}
          <div className="flex gap-4 mb-5">
            <img src="https://i.pravatar.cc/100?img=11" className="w-8 h-8 rounded-full border border-orange-100 shadow-sm" alt="avatar" />
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-bold text-gray-900">John Doe</span>
                <span className="text-[9px] text-gray-400 font-medium">4:17 PM</span>
              </div>
              <p className="text-[11px] text-gray-600 leading-[1.6]">
                The choice of icons can impact the overall aesthetic and usability. <span className="bg-[#f4effc] text-[#7c3aed] px-1 rounded">What data do we have to support the decision to use this specific icon set?</span>
              </p>
            </div>
          </div>
          {/* Chat Item 4 */}
          <div className="flex gap-4 mb-5">
            <img src="https://i.pravatar.cc/100?img=12" className="w-8 h-8 rounded-full border border-blue-100 shadow-sm" alt="avatar" />
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-bold text-gray-900">Michael Johnson</span>
                <span className="text-[9px] text-gray-400 font-medium">4:25 PM</span>
              </div>
              <p className="text-[11px] text-gray-600 leading-[1.6]">
                <span className="bg-[#f4effc] text-[#7c3aed] px-1 rounded">How does this design impact the load time of the application?</span>
              </p>
            </div>
          </div>
          {/* Chat Item 5 */}
          <div className="flex gap-4 mb-5">
            <img src="https://i.pravatar.cc/100?img=9" className="w-8 h-8 rounded-full border border-purple-100 shadow-sm" alt="avatar" />
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-bold text-gray-900">Sarah Lee</span>
                <span className="text-[9px] text-gray-400 font-medium">4:30 PM</span>
              </div>
              <p className="text-[11px] text-gray-600 leading-[1.6]">
                I agree with Michael, performance is key here. <span className="bg-[#f4effc] text-[#7c3aed] px-1 rounded">Can we get some metrics on the impact?</span>
              </p>
            </div>
          </div>
          {/* Chat Item 6 */}
          <div className="flex gap-4 mb-2">
            <img src="https://i.pravatar.cc/100?img=33" className="w-8 h-8 rounded-full border border-green-100 shadow-sm" alt="avatar" />
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-bold text-gray-900">David Kim</span>
                <span className="text-[9px] text-gray-400 font-medium">4:45 PM</span>
              </div>
              <p className="text-[11px] text-gray-600 leading-[1.6]">
                The current tests show minimal impact, but we are running further benchmarks just to be entirely sure.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute top-10 -right-6 lg:-right-14 bg-white rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] p-3 border border-gray-50 z-20 w-[240px]">
        <div className="flex items-center gap-2 mb-2.5 px-1">
          <span className="text-[10px] font-bold text-[#9ca3af]">Meeting Filters</span>
          <span className="bg-[#f8f9fc] text-[#9ca3af] text-[9px] px-1.5 py-0.5 rounded-md font-bold">6</span>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          <div className="bg-[#7c3aed] text-white rounded-lg py-1.5 px-2 flex justify-between items-center">
            <span className="text-[10px] font-bold tracking-tight">Questions</span>
            <span className="text-[9px] text-white/70 font-medium">10</span>
          </div>
          <div className="bg-[#f8f9fc] text-[#4b5563] rounded-lg py-1.5 px-2 flex justify-between items-center">
            <span className="text-[10px] font-bold tracking-tight">Suggestions</span>
            <span className="text-[9px] text-[#9ca3af] font-medium">7</span>
          </div>
          <div className="bg-[#f8f9fc] text-[#4b5563] rounded-lg py-1.5 px-2 flex justify-between items-center">
            <span className="text-[10px] font-bold tracking-tight">Clarifications</span>
            <span className="text-[9px] text-[#9ca3af] font-medium">8</span>
          </div>
          <div className="bg-[#f8f9fc] text-[#4b5563] rounded-lg py-1.5 px-2 flex justify-between items-center">
            <span className="text-[10px] font-bold tracking-tight">Approvals</span>
            <span className="text-[9px] text-[#9ca3af] font-medium">3</span>
          </div>
          <div className="bg-[#f8f9fc] text-[#4b5563] rounded-lg py-1.5 px-2 flex justify-between items-center">
            <span className="text-[10px] font-bold tracking-tight">Concerns</span>
            <span className="text-[9px] text-[#9ca3af] font-medium">2</span>
          </div>
          <div className="bg-[#f8f9fc] text-[#4b5563] rounded-lg py-1.5 px-2 flex justify-between items-center">
            <span className="text-[10px] font-bold tracking-tight">Deadlines</span>
            <span className="text-[9px] text-[#9ca3af] font-medium">23</span>
          </div>
        </div>
      </div>
    </div>
  </motion.div>
);

const Page2 = () => (
  <motion.div 
    key="page2"
    initial={{ opacity: 0, y: 20 }} 
    animate={{ opacity: 1, y: 0 }} 
    exit={{ opacity: 0, y: -20 }} 
    transition={{ duration: 0.4 }}
    className="absolute inset-0 w-full h-full flex flex-col items-center bg-gradient-to-br from-[#ffe1a6] via-[#ffb3c6] to-[#d685ff] p-6 lg:p-12 overflow-hidden"
  >
    <h3 className="text-white text-[32px] font-bold tracking-tight mb-3 text-center">Structured Meetings</h3>
    <p className="text-white/90 text-[15px] text-center max-w-[80%] leading-relaxed mb-12">
      Keep your meetings organized and easily accessible using custom folders.
    </p>

    <div className="w-[88%] bg-white rounded-t-[32px] shadow-[0_-10px_40px_rgba(0,0,0,0.1)] absolute -bottom-2 left-1/2 -translate-x-1/2 flex flex-col pt-7 px-7 pb-0 h-[65%] overflow-hidden">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-3">
          <span className="text-sm font-bold text-[#111827]">Folders</span>
          <span className="text-gray-200">|</span>
          <span className="text-sm text-[#9ca3af] font-medium">9</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-[#f4f5f9] flex items-center justify-center text-[#9ca3af]">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path></svg>
          </div>
          <div className="bg-[#f4f5f9] rounded-full px-3 py-1.5 flex items-center gap-1.5 cursor-pointer">
            <span className="text-[10px] font-semibold text-[#4b5563]">Modified</span>
            <svg className="w-3 h-3 text-[#9ca3af]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"></path></svg>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 overflow-y-auto scrollbar-hide pb-10">
        {['Development', 'Design', 'Management', 'Innovation', 'Marketing', 'Sales'].map((title, i) => (
          <div key={i} className="bg-[#f4f5f9] rounded-[20px] p-6 flex flex-col items-center relative shadow-sm">
            <svg className="absolute top-4 right-4 w-4 h-4 text-[#c5c8d4]" viewBox="0 0 24 24" fill="currentColor">
              <circle cx="5" cy="12" r="1.5"/>
              <circle cx="12" cy="12" r="1.5"/>
              <circle cx="19" cy="12" r="1.5"/>
            </svg>
            
            <svg className="w-11 h-11 mb-3 drop-shadow-sm" viewBox="0 0 20 20" fill="#a855f7">
              <path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" />
            </svg>
            
            <span className="text-[13px] font-bold text-[#111827] mb-1 tracking-tight">{title}</span>
            <span className="text-[11px] text-[#9ca3af] font-medium">{[14, 25, 8, 6, 12, 3][i]} meetings</span>
          </div>
        ))}
      </div>
    </div>
  </motion.div>
);

const Page3 = () => {
  const users = [
    { name: 'Evan Brightwood', role: 'Product Manager', dark: 55, light: 15, time: '42h 14m', img: '1' },
    { name: 'Lila Casterly', role: 'Senior Software Developer', dark: 40, light: 10, time: '35h 47m', img: '2' },
    { name: 'Nolan Ashford', role: 'Software Architect', dark: 0, light: 0, time: '', img: '3' },
    { name: 'Leo Kingsley', role: 'Data Analyst', dark: 0, light: 0, time: '', img: '4' },
    { name: 'Luna Fairchild', role: 'VP of Marketing', dark: 0, light: 0, time: '', img: '5' },
    { name: 'Ava Starfall', role: 'Technical Lead', dark: 10, light: 5, time: '16h 11m', img: '6' },
  ];

  return (
  <motion.div 
    key="page3"
    initial={{ opacity: 0, y: 20 }} 
    animate={{ opacity: 1, y: 0 }} 
    exit={{ opacity: 0, y: -20 }} 
    transition={{ duration: 0.4 }}
    className="absolute inset-0 w-full h-full flex flex-col items-center bg-gradient-to-br from-[#eeb3ff] via-[#ffd5e2] to-[#ffe8a8] p-6 lg:p-12 overflow-hidden"
  >
    <h3 className="text-white text-[32px] font-bold tracking-tight mb-3 text-center">Meeting Analytics</h3>
    <p className="text-white/90 text-[15px] text-center max-w-[80%] leading-relaxed mb-12">
      Keep your meetings organized and easily accessible using custom folders.
    </p>

    <div className="w-[88%] bg-white rounded-t-[32px] shadow-[0_-10px_40px_rgba(0,0,0,0.1)] absolute -bottom-2 left-1/2 -translate-x-1/2 flex flex-col pt-7 px-7 pb-0 h-[65%] overflow-hidden">
      
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
        <span className="text-[17px] font-bold text-[#111827]">Time spent in meetings</span>
      </div>

      {/* Sub-header */}
      <div className="flex justify-between items-center text-[10px] font-semibold text-gray-400 mb-4 pb-3 border-b border-gray-100">
        <div className="flex items-center gap-2 w-[45%]">
          <span>Participants</span>
          <span className="bg-gray-100 px-1.5 py-0.5 rounded text-gray-500">23</span>
        </div>
        <div className="flex items-center w-[55%] justify-between relative z-10 pl-2">
          <div className="flex items-center gap-2">
            <span>Average</span>
            <span className="bg-gray-100 px-1.5 py-0.5 rounded text-gray-500">9h 12m</span>
          </div>
          <span>Time spent</span>
        </div>
      </div>

      {/* Participants List */}
      <div className="flex flex-col relative w-full h-full">
        {/* Vertical Purple Line */}
        <div className="absolute right-[22%] top-0 w-px h-full bg-[#d8b4fe]/50 z-0"></div>
        
        {users.map((u, i) => (
          <div key={i} className="flex justify-between items-center py-3 relative z-10">
            <div className="flex items-center gap-3 w-[45%]">
              <img src={`https://i.pravatar.cc/150?img=${u.img}`} alt={u.name} className="w-8 h-8 rounded-full shadow-sm bg-gray-100" />
              <div className="flex flex-col">
                <span className="text-[11px] font-bold text-[#111827]">{u.name}</span>
                <span className="text-[10px] text-gray-400 font-medium">{u.role}</span>
              </div>
            </div>
            
            <div className="flex items-center w-[55%] justify-between gap-4 pl-2">
              <div className="flex-grow flex h-1.5 bg-transparent rounded-full overflow-hidden">
                <div className="h-full bg-[#8b5cf6] rounded-full" style={{ width: u.dark > 0 ? `${u.dark}%` : '0' }}></div>
                <div className="h-full bg-[#d8b4fe] rounded-full ml-1" style={{ width: u.light > 0 ? `${u.light}%` : '0' }}></div>
              </div>
              <span className="text-[11px] font-medium text-gray-600 w-12 text-right">{u.time}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Floating Card */}
      <div className="absolute bottom-6 right-6 bg-white rounded-xl shadow-[0_15px_40px_rgba(0,0,0,0.12)] p-4 flex gap-6 items-center border border-gray-50 z-20">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-[#d8b4fe]"></div>
            <span className="text-[11px] font-semibold text-gray-600 w-16">Google Meet</span>
            <span className="text-[10px] font-medium text-gray-400">46%</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-[#93c5fd]"></div>
            <span className="text-[11px] font-semibold text-gray-600 w-16">Zoom</span>
            <span className="text-[10px] font-medium text-gray-400">42%</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-[#818cf8]"></div>
            <span className="text-[11px] font-semibold text-gray-600 w-16">MS Teams</span>
            <span className="text-[10px] font-medium text-gray-400">12%</span>
          </div>
        </div>
        
        <svg width="70" height="70" viewBox="0 0 100 100" className="-rotate-90 drop-shadow-sm">
          <circle cx="50" cy="50" r="35" fill="none" stroke="#d8b4fe" strokeWidth="22" strokeDasharray="101 220" strokeDashoffset="0" />
          <circle cx="50" cy="50" r="35" fill="none" stroke="#93c5fd" strokeWidth="22" strokeDasharray="92 220" strokeDashoffset="-105" />
          <circle cx="50" cy="50" r="35" fill="none" stroke="#818cf8" strokeWidth="22" strokeDasharray="26 220" strokeDashoffset="-201" />
        </svg>
      </div>

    </div>
  </motion.div>
  );
};

const WorkflowSection = () => {
  const [activeStep, setActiveStep] = useState(1);
  const trackRef = useRef(null);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: false, amount: 0.3 });

  // Custom Slider Logic
  const handlePointerDown = (e) => {
    e.preventDefault(); // Prevent text selection while dragging
    handlePointerMove(e);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
  };

  const handlePointerMove = (e) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    
    // Calculate Y position relative to the track
    let y = e.clientY - rect.top;
    
    // Clamp the value between 0 and track height
    y = Math.max(0, Math.min(y, rect.height)); 
    
    const percentage = y / rect.height;
    
    // Determine active step based on drag percentage
    if (percentage < 0.33) setActiveStep(1);
    else if (percentage < 0.66) setActiveStep(2);
    else setActiveStep(3);
  };

  const handlePointerUp = () => {
    window.removeEventListener('pointermove', handlePointerMove);
    window.removeEventListener('pointerup', handlePointerUp);
  };

  // Cleanup event listeners and Auto-Scroll
  useEffect(() => {
    let interval;
    
    // Auto-scroll logic starts only when in view
    if (isInView) {
      interval = setInterval(() => {
        setActiveStep((prev) => (prev >= 3 ? 1 : prev + 1));
      }, 2750);
    }

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      if (interval) clearInterval(interval);
    };
  }, [isInView]);

  return (
    <section ref={sectionRef} className="w-full relative bg-white py-32 px-8 lg:px-16 max-w-[1400px] mx-auto font-sans">
      
      {/* Shared Gradient Def for Folders */}
      <svg width="0" height="0" className="hidden">
        <defs>
          <linearGradient id="folderGradShared" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
            <stop stopColor="#a78bfa"/>
            <stop offset="1" stopColor="#c084fc"/>
          </linearGradient>
        </defs>
      </svg>

      <div className="flex flex-col lg:flex-row items-center justify-between w-full gap-10">
        
        {/* Left Column (Text) */}
        <div className="w-full lg:w-[35%] lg:ml-16 flex flex-col items-start z-10">
          <div className="bg-[#f4effc] text-[#7c3aed] px-4 py-1.5 rounded-full text-xs font-semibold mb-8">
            Simplify workflow
          </div>
          <h2 className="text-[60px] lg:text-[68px] font-bold text-[#111827] leading-[1.05] tracking-tight mb-6">
            All-in-One <br />
            platform <br />
            for <br />
            meetings
          </h2>
          <p className="text-[#6b7280] text-[15px] leading-relaxed max-w-[90%]">
            Streamline your meetings with our comprehensive all-in-one platform. Simplify scheduling, transcribing, and analyzing meetings effortlessly.
          </p>
        </div>

        {/* Middle Column (Interactive Fading Cards) */}
        <div className="w-full lg:w-[42%] lg:ml-auto relative h-[550px] rounded-[40px] shadow-[0_20px_50px_rgba(0,0,0,0.05)] overflow-hidden">
          <AnimatePresence mode="wait">
            {activeStep === 1 && <Page1 />}
            {activeStep === 2 && <Page2 />}
            {activeStep === 3 && <Page3 />}
          </AnimatePresence>
        </div>

        {/* Right Column (Interactive Custom Slider) */}
        <div className="hidden lg:flex w-[5%] flex-col items-center justify-center h-[550px] z-10">
          <div className="text-[11px] font-bold text-[#7c3aed] mb-4">
            0{activeStep}
          </div>
          
          {/* The draggable/clickable track area */}
          <div 
            className="w-[30px] h-[300px] flex justify-center cursor-ns-resize group"
            onPointerDown={handlePointerDown}
            ref={trackRef}
          >
            {/* The visual thin line background */}
            <div className="w-[2px] h-full bg-gray-100 rounded-full relative overflow-hidden pointer-events-none transition-colors group-hover:bg-gray-200">
              
              {/* The active purple progress fill */}
              <motion.div 
                className="absolute top-0 left-0 w-full bg-[#7c3aed] rounded-full origin-top"
                animate={{ 
                  height: activeStep === 1 ? '33.33%' : activeStep === 2 ? '66.66%' : '100%' 
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            </div>
          </div>
          
          <div className="text-[11px] font-bold text-[#7c3aed] mt-4 opacity-50">
            03
          </div>
        </div>

      </div>
      
      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
            display: none;
        }
        .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
      `}</style>
    </section>
  );
};

export default WorkflowSection;
