import React from 'react';
import { motion } from 'framer-motion';
import { Mic, Sparkles, FileText, Pin, ArrowDown } from 'lucide-react';

const Features = () => {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: "spring", stiffness: 80, damping: 20 }
    }
  };

  return (
    <section className="w-full bg-white text-gray-900 py-12 flex flex-col items-center overflow-hidden">
      <div className="max-w-[1000px] w-full px-4">
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: "-100px" }}
          className="flex flex-col gap-4"
        >
          {/* Section Heading */}
          <motion.div variants={cardVariants} className="flex flex-col items-center justify-center text-center mb-4 mt-2">
            <div className="bg-[#f4effc] text-[#7c3aed] text-[10px] font-bold px-3 py-1 rounded-full mb-3">
              Start Effortlessly
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-black tracking-tight">
              Enhance meeting productivity
            </h2>
          </motion.div>

          {/* Top Row: 3 Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* 1. Transcription */}
            <motion.div variants={cardVariants} className="bg-[#f8f9fc] rounded-3xl p-6 flex flex-col items-start h-[280px] relative overflow-hidden">
              <h3 className="text-xl font-bold mb-2 text-black tracking-tight">Transcription</h3>
              <p className="text-gray-500 text-xs leading-relaxed mb-4 max-w-[90%]">
                Easily convert live or recorded speech into text with just one click.
              </p>
              
              <div className="w-full mt-auto relative h-[100px] flex flex-col items-center justify-center gap-2">
                {/* Top snippet */}
                <div className="bg-white rounded-xl p-2.5 flex items-center gap-3 w-full shadow-sm relative z-10 border border-gray-100">
                  <div className="w-[22px] h-[22px] rounded-full bg-[#fcebb6] flex items-center justify-center flex-shrink-0 shadow-sm overflow-hidden ring-[1.5px] ring-[#f6c144] ring-offset-2 ring-offset-white ml-0.5">
                    <img src="https://i.pravatar.cc/100?img=11" alt="avatar" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-grow flex items-center justify-center gap-[1.5px] opacity-30 pr-1">
                    {[...Array(35)].map((_, i) => {
                      const h = Math.abs(Math.sin(i * 0.45)) * 14 + 3;
                      return (
                        <div key={i} className="w-[1.5px] bg-gray-600 rounded-full" style={{ height: `${h}px` }}></div>
                      );
                    })}
                  </div>
                </div>
                
                {/* Arrow */}
                <div className="w-[22px] h-[22px] rounded-full bg-gradient-to-b from-[#e3a8f5] to-[#f4cda4] text-white flex items-center justify-center absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 shadow-sm border-[2px] border-[#f8f9fc]">
                  <ArrowDown className="w-2.5 h-2.5" />
                </div>
                
                {/* Bottom snippet */}
                <div className="bg-white rounded-xl p-2.5 flex items-center gap-3 w-full shadow-sm relative z-10 border border-gray-100">
                  <div className="w-[22px] h-[22px] rounded-full bg-[#fcebb6] flex items-center justify-center flex-shrink-0 shadow-sm overflow-hidden ring-[1.5px] ring-[#f6c144] ring-offset-2 ring-offset-white ml-0.5">
                     <img src="https://i.pravatar.cc/100?img=11" alt="avatar" className="w-full h-full object-cover" />
                  </div>
                  <div className="text-[9px] text-gray-500 font-semibold truncate mt-0.5">
                    This week, I've made significant...
                  </div>
                </div>
              </div>
            </motion.div>

            {/* 2. Recording */}
            <motion.div variants={cardVariants} className="bg-[#f8f9fc] rounded-3xl p-6 flex flex-col items-start h-[280px] relative overflow-hidden">
              <h3 className="text-xl font-bold mb-2 text-black tracking-tight">Recording</h3>
              <p className="text-gray-500 text-xs leading-relaxed mb-4 max-w-[90%]">
                Capture and record your meetings and calls from anywhere with ease.
              </p>
              
              <div className="w-full mt-auto relative h-[100px] flex items-center justify-center">
                {/* Waveform Background */}
                <div className="absolute inset-0 flex items-center justify-center gap-[2px]">
                   {[...Array(40)].map((_, i) => {
                     // Generate varied heights
                     let h = Math.abs(Math.sin(i * 0.5)) * 18 + 6;
                     // Add some random noise for realism
                     h += (i % 3 === 0) ? 6 : (i % 2 === 0 ? -4 : 0);
                     h = Math.max(4, Math.min(28, h));

                     // Left side (purple), right side (gray)
                     const isLeft = i < 20;
                     const opacity = isLeft ? Math.min(1, 0.2 + (i / 15)) : Math.min(1, 1 - ((i - 25) / 15));
                     
                     return (
                       <div 
                         key={i} 
                         className={`w-[2.5px] rounded-full ${isLeft ? 'bg-[#986ce8]' : 'bg-gray-300'}`} 
                         style={{ height: `${h}px`, opacity: opacity }}
                       ></div>
                     )
                   })}
                </div>
                
                {/* Mic Icon */}
                <div className="w-[68px] h-[68px] bg-white/90 backdrop-blur-md rounded-[20px] shadow-[0_4px_25px_rgba(0,0,0,0.06)] flex items-center justify-center relative z-10 border border-white/50">
                  <svg viewBox="0 0 24 24" className="w-7 h-7 text-[#8854ed]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    {/* Solid filled center capsule */}
                    <rect x="8.5" y="2" width="7" height="12" rx="3.5" fill="currentColor" stroke="none" />
                    {/* Outline stand and cradle */}
                    <path d="M5 10v2a7 7 0 0 0 14 0v-2" />
                    <line x1="12" y1="19" x2="12" y2="22" />
                    <line x1="8" y1="22" x2="16" y2="22" />
                  </svg>
                </div>
              </div>
            </motion.div>

            {/* 3. Translation */}
            <motion.div variants={cardVariants} className="bg-[#f8f9fc] rounded-3xl p-6 flex flex-col items-start h-[280px] relative overflow-hidden">
              <h3 className="text-[22px] font-bold mb-2.5 text-[#111827] tracking-tight">Translation</h3>
              <p className="text-[#4b5563] text-[13px] leading-[1.6] mb-6 max-w-[95%]">
                Effortlessly access information or content in various languages.
              </p>
              
              <div className="w-full mt-auto relative h-[100px] flex flex-col justify-center gap-3">
                
                {/* Top Row: Marquee Left */}
                <motion.div 
                  className="flex items-center gap-3 w-max"
                  animate={{ x: ["0%", "-50%"] }}
                  transition={{ ease: "linear", duration: 15, repeat: Infinity }}
                >
                  {/* Set 1 */}
                  <div className="bg-white px-3.5 py-2.5 rounded-2xl shadow-sm text-[11px] font-medium text-gray-500 flex items-center gap-2 border border-gray-100 whitespace-nowrap">
                    ...
                  </div>
                  <div className="bg-white px-3.5 py-2.5 rounded-2xl shadow-sm text-[11px] font-medium text-gray-500 flex items-center gap-2 border border-gray-100 whitespace-nowrap">
                    <span className="text-sm">🇬🇧</span> We're finalizing...
                  </div>
                  <div className="bg-white px-3.5 py-2.5 rounded-2xl shadow-sm text-[11px] font-medium text-gray-500 flex items-center gap-2 border border-gray-100 whitespace-nowrap">
                    <span className="text-sm">🇺🇦</span> Ми завершу
                  </div>
                  {/* Set 2 (Duplicate) */}
                  <div className="bg-white px-3.5 py-2.5 rounded-2xl shadow-sm text-[11px] font-medium text-gray-500 flex items-center gap-2 border border-gray-100 whitespace-nowrap">
                    ...
                  </div>
                  <div className="bg-white px-3.5 py-2.5 rounded-2xl shadow-sm text-[11px] font-medium text-gray-500 flex items-center gap-2 border border-gray-100 whitespace-nowrap">
                    <span className="text-sm">🇬🇧</span> We're finalizing...
                  </div>
                  <div className="bg-white px-3.5 py-2.5 rounded-2xl shadow-sm text-[11px] font-medium text-gray-500 flex items-center gap-2 border border-gray-100 whitespace-nowrap">
                    <span className="text-sm">🇺🇦</span> Ми завершу
                  </div>
                </motion.div>

                {/* Bottom Row: Marquee Right */}
                <motion.div 
                  className="flex items-center gap-3 w-max"
                  animate={{ x: ["-50%", "0%"] }}
                  transition={{ ease: "linear", duration: 15, repeat: Infinity }}
                >
                  {/* Set 1 */}
                  <div className="bg-white px-3.5 py-2.5 rounded-2xl shadow-sm text-[11px] font-medium text-gray-500 flex items-center gap-2 border border-gray-100 whitespace-nowrap">
                    <span className="text-sm">🇵🇱</span> Finalizujemy kil...
                  </div>
                  <div className="bg-white px-3.5 py-2.5 rounded-2xl shadow-sm text-[11px] font-medium text-gray-500 flex items-center gap-2 border border-gray-100 whitespace-nowrap">
                    <span className="text-sm">🇯🇵</span> テストに移る前...
                  </div>
                  <div className="bg-white px-3.5 py-2.5 rounded-2xl shadow-sm text-[11px] font-medium text-gray-500 flex items-center gap-2 border border-gray-100 whitespace-nowrap">
                    <span className="text-sm">🇪🇸</span>
                  </div>
                  {/* Set 2 (Duplicate) */}
                  <div className="bg-white px-3.5 py-2.5 rounded-2xl shadow-sm text-[11px] font-medium text-gray-500 flex items-center gap-2 border border-gray-100 whitespace-nowrap">
                    <span className="text-sm">🇵🇱</span> Finalizujemy kil...
                  </div>
                  <div className="bg-white px-3.5 py-2.5 rounded-2xl shadow-sm text-[11px] font-medium text-gray-500 flex items-center gap-2 border border-gray-100 whitespace-nowrap">
                    <span className="text-sm">🇯🇵</span> テストに移る前...
                  </div>
                  <div className="bg-white px-3.5 py-2.5 rounded-2xl shadow-sm text-[11px] font-medium text-gray-500 flex items-center gap-2 border border-gray-100 whitespace-nowrap">
                    <span className="text-sm">🇪🇸</span>
                  </div>
                </motion.div>
                
              </div>
            </motion.div>
          </div>

          {/* Bottom Row: 2 Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* 4. Summarizer */}
            <motion.div variants={cardVariants} className="bg-[#f8f9fc] rounded-3xl p-6 flex flex-col items-start h-[300px] relative overflow-hidden">
              <h3 className="text-xl font-bold mb-2 text-black tracking-tight">Summarizer</h3>
              <p className="text-gray-500 text-xs leading-relaxed mb-4 max-w-[80%]">
                Use advanced AI to condense lengthy text into concise summaries.
              </p>
              
              <div className="w-full mt-auto relative h-[140px] flex items-start gap-3">
                {/* Left Sidebar */}
                <div className="flex flex-col gap-1.5 w-1/3">
                  <div className="bg-[#7c3aed] text-white px-3 py-2 rounded-lg text-[11px] font-semibold flex items-center gap-1.5 shadow-sm">
                    <Sparkles className="w-3.5 h-3.5" /> Summary
                  </div>
                  <div className="px-3 py-2 rounded-lg text-[11px] font-semibold flex items-center gap-1.5 text-[#7c3aed]">
                    <FileText className="w-3.5 h-3.5" /> Overview
                  </div>
                  <div className="px-3 py-2 rounded-lg text-[11px] font-semibold flex items-center gap-1.5 text-[#7c3aed]">
                    <Pin className="w-3.5 h-3.5" /> Key points
                  </div>
                </div>
                
                {/* Right Content */}
                <div className="flex-1 bg-white rounded-2xl p-4 shadow-sm border border-gray-100 h-full relative">
                  <div className="flex flex-col gap-2.5">
                    <div className="flex gap-1.5">
                       <div className="w-14 h-2 bg-gray-200 rounded-full"></div>
                       <div className="w-8 h-2 bg-gray-200 rounded-full"></div>
                    </div>
                    <div className="flex gap-1.5">
                       <div className="w-10 h-2 bg-gray-200 rounded-full"></div>
                       <div className="w-16 h-2 bg-gray-200 rounded-full"></div>
                    </div>
                    <div className="flex gap-1.5 mt-2">
                       <div className="w-24 h-2 bg-gray-200 rounded-full"></div>
                    </div>
                    <div className="flex gap-1.5">
                       <div className="w-16 h-2 bg-gray-200 rounded-full"></div>
                    </div>
                  </div>
                  
                  {/* Avatars */}
                  <div className="absolute top-3 right-3 flex -space-x-1.5">
                    <div className="w-5 h-5 rounded-full border border-white overflow-hidden bg-gray-200">
                       <img src="https://i.pravatar.cc/100?img=12" alt="avatar" />
                    </div>
                    <div className="w-5 h-5 rounded-full border border-white overflow-hidden bg-gray-200">
                       <img src="https://i.pravatar.cc/100?img=5" alt="avatar" />
                    </div>
                    <div className="w-5 h-5 rounded-full border border-white bg-[#f0e7ff] text-[#7c3aed] text-[8px] font-bold flex items-center justify-center">
                       7
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* 5. Scheduler */}
            <motion.div variants={cardVariants} className="bg-[#f8f9fc] rounded-3xl p-6 flex flex-col items-start h-[280px] relative overflow-hidden">
              <h3 className="text-[22px] font-bold mb-2.5 text-[#111827] tracking-tight">Scheduler</h3>
              <p className="text-[#4b5563] text-[13px] leading-[1.6] mb-4 max-w-[85%]">
                Automate your meeting scheduling and sync events with your calendar.
              </p>
              
              <div className="w-full mt-auto relative h-[140px] flex items-start justify-between mt-2">
                
                {/* Mini Calendar */}
                <div className="grid grid-cols-7 gap-x-2.5 gap-y-3.5 text-[10px] font-medium text-[#9ca3af] w-[45%] ml-1">
                  <div className="text-center">29</div><div className="text-center">30</div><div className="text-center">31</div><div className="text-center text-[#4b5563]">1</div><div className="text-center text-[#4b5563]">2</div><div className="text-center text-[#4b5563]">3</div><div className="text-center text-[#4b5563]">4</div>
                  
                  <div className="text-center text-[#4b5563]">5</div><div className="text-center text-[#4b5563]">6</div>
                  <div className="text-center bg-[#7c3aed] text-white w-5 h-5 rounded-full flex items-center justify-center mx-auto shadow-sm -mt-0.5">7</div>
                  <div className="text-center text-[#111827] font-semibold">8</div><div className="text-center text-[#111827] font-semibold">9</div><div className="text-center text-[#111827] font-semibold">10</div><div className="text-center text-[#111827] font-semibold">11</div>
                  
                  <div className="text-center text-[#4b5563]">12</div><div className="text-center text-[#4b5563]">13</div><div className="text-center text-[#4b5563]">14</div><div className="text-center text-[#4b5563]">15</div><div className="text-center text-[#4b5563]">16</div><div className="text-center text-[#4b5563]">17</div><div className="text-center text-[#4b5563]">18</div>
                  
                  <div className="text-center opacity-40">19</div><div className="text-center opacity-40">20</div><div className="text-center opacity-40">21</div><div className="text-center opacity-40">22</div><div className="text-center opacity-40">23</div><div className="text-center opacity-40">24</div><div className="text-center opacity-40">25</div>
                </div>

                {/* Event Card */}
                <div className="absolute top-4 -right-1 bg-white rounded-t-2xl rounded-bl-2xl p-3 shadow-[0_4px_20px_rgba(0,0,0,0.04)] border border-gray-100 w-[53%] z-10">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <div className="text-[#10b981] text-[8px] font-semibold mb-0.5">Scheduled</div>
                      <div className="text-[10px] font-bold text-[#111827] leading-tight">Design review session</div>
                    </div>
                    <img src="https://i.pravatar.cc/100?img=9" alt="avatar" className="w-4 h-4 rounded-full mt-0.5" />
                  </div>
                  
                  <div className="flex flex-col gap-1.5 mt-2">
                    <div className="flex items-center gap-1.5 text-[8px] text-[#6b7280] font-medium">
                      <svg className="w-2.5 h-2.5 text-[#9ca3af]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                      Wed, April 7, 2024
                    </div>
                    <div className="flex items-center gap-1 text-[8px] text-[#6b7280] font-medium">
                      <svg className="w-2.5 h-2.5 text-[#9ca3af]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                      11:00 AM - 11:45 AM 
                      <span className="text-gray-300 mx-0.5">|</span>
                      <svg className="w-2 h-2 text-[#9ca3af]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                      45m
                      <span className="text-gray-300 mx-0.5">|</span>
                      <svg viewBox="0 0 24 24" className="w-2.5 h-2.5"><path fill="#00832d" d="M16 16v-8l5-4v16z"/><path fill="#0066da" d="M3 8l5 4v8H3z"/><path fill="#e94235" d="M3 8V3h5l-5 5z"/><path fill="#ffba00" d="M21 3h-5l5 5V3z"/><path fill="#00ac47" d="M8 8h8v8H8z"/></svg>
                    </div>
                  </div>

                  <div className="flex gap-1.5 mt-2 mb-0.5">
                    <div className="w-6 h-1 bg-[#f3f4f6] rounded-full"></div>
                    <div className="w-10 h-1 bg-[#f3f4f6] rounded-full"></div>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Features;
