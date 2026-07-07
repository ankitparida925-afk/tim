import React from 'react';
import { Video, Mic, UploadCloud, Sparkles } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="pt-32 md:pt-40 pb-0 min-h-screen flex flex-col items-center justify-start text-center relative overflow-hidden px-4">
      
      {/* Background Video */}
      <video 
        autoPlay 
        loop 
        muted 
        playsInline 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 min-w-full min-h-full w-auto h-auto object-cover scale-[1.15] z-0"
      >
        <source src="/hero-bg.mp4" type="video/mp4" />
      </video>
      
      {/* Main Headline */}
      <h1 className="text-[36px] sm:text-5xl md:text-6xl lg:text-[68px] leading-tight font-bold tracking-tight mb-6 max-w-4xl relative z-10 text-white flex flex-col items-center">
        <span>Reimagine your meetings</span>
        <span className="flex items-center gap-2">
          with <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e890f5] via-[#ebadcd] to-[#f7dfa7]">AI insights</span>
          <Sparkles className="w-8 h-8 md:w-10 md:h-10 text-[#ebadcd] fill-[#ebadcd]/30" />
        </span>
      </h1>
      
      {/* Subtitle */}
      <p className="text-white/80 text-base md:text-lg max-w-[600px] mb-12 relative z-10 leading-relaxed font-normal px-4">
        Enhance decision-making, improve collaboration, and<br className="hidden md:block"/>
        drive your business forward with the power of AI-driven<br className="hidden md:block"/>
        meeting intelligence.
      </p>

      {/* Meeting Toggles */}
      <div className="flex flex-wrap items-center justify-center gap-2 md:gap-0 mb-10 relative z-10">
        <button className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#5942a6] hover:bg-[#6852ae] text-white text-sm font-medium transition-colors shadow-[0_0_15px_rgba(89,66,166,0.5)]">
          <Video className="w-4 h-4" /> Online meeting
        </button>
        
        <div className="hidden md:block w-[1px] h-4 bg-white/30 mx-6"></div>
        
        <button className="flex items-center gap-2 px-4 md:px-2 py-2.5 text-white/80 hover:text-white transition-all text-sm font-medium">
          <Mic className="w-4 h-4" /> In-person meeting
        </button>
        
        <div className="hidden md:block w-[1px] h-4 bg-white/30 mx-6"></div>
        
        <button className="flex items-center gap-2 px-4 md:px-2 py-2.5 text-white/80 hover:text-white transition-all text-sm font-medium">
          <UploadCloud className="w-4 h-4" /> Upload meeting
        </button>
      </div>

      {/* Input Form Area */}
      <div className="flex flex-col sm:flex-row items-center gap-4 relative z-10 w-full max-w-3xl px-4 mt-2">
        {/* Input Bar */}
        <div className="bg-white rounded-xl flex-grow flex items-center px-4 md:px-6 py-4 w-full shadow-lg h-14">
          <input 
            type="text" 
            placeholder="Paste your meeting URL here"
            className="bg-transparent border-none outline-none text-gray-800 w-full placeholder-[#a0aab8] font-medium text-sm md:text-base"
          />
          {/* Platform Icons (Mockups) */}
          <div className="hidden sm:flex items-center gap-2.5 ml-4 flex-shrink-0">
            <div className="w-5 h-5 rounded overflow-hidden flex items-center justify-center bg-white shadow-[0_0_2px_rgba(0,0,0,0.2)]">
               <svg viewBox="0 0 24 24" className="w-4 h-4 text-green-500 fill-current"><path d="M12 2L2 12l10 10 10-10L12 2z"/></svg>
            </div>
            <div className="w-5 h-5 rounded-full overflow-hidden flex items-center justify-center bg-blue-500 text-white text-[10px] font-bold shadow-[0_0_2px_rgba(0,0,0,0.2)]">
               Z
            </div>
            <div className="w-5 h-5 rounded overflow-hidden flex items-center justify-center bg-[#5059c9] text-white text-[10px] font-bold shadow-[0_0_2px_rgba(0,0,0,0.2)]">
               T
            </div>
          </div>
        </div>
        
        {/* Submit Button */}
        <button className="bg-[#8b5cf6] hover:bg-[#7c3aed] text-white px-8 h-14 rounded-xl font-semibold shadow-lg transition-colors w-full sm:w-auto text-sm md:text-base">
          Start capturing
        </button>
      </div>
      
    </section>
  );
};

export default HeroSection;
