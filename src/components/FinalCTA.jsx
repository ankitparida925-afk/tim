import React from 'react';
import ctaBg from '../assets/cta-bg.png';

const FinalCTA = () => {
  return (
    <section className="w-full relative min-h-[600px] lg:min-h-[900px] flex flex-col items-center font-sans overflow-hidden bg-[#2d2165]">
      
      {/* Full-width background image */}
      <div 
        className="absolute inset-0 w-full h-full z-0 bg-top bg-no-repeat bg-cover"
        style={{ backgroundImage: `url(${ctaBg})` }}
      ></div>

      {/* Content overlay */}
      <div className="w-full relative z-10 flex flex-col items-center pt-[5%] md:pt-[10%] lg:pt-[8%] px-4 md:px-8 h-full">
        
        {/* Top Badge */}
        <div className="bg-[#433575]/80 text-[#e9e3ff] px-4 py-1.5 rounded-full text-[12px] md:text-[13px] font-semibold mb-5 md:mb-6 shadow-sm backdrop-blur-sm border border-white/10">
          Let's get started!
        </div>

        {/* Heading */}
        <h2 className="text-[28px] sm:text-[36px] md:text-[48px] font-bold text-white mb-6 md:mb-8 tracking-tight text-center max-w-3xl drop-shadow-sm leading-[1.1] md:leading-tight px-2">
          Are you ready to make your <br className="hidden md:block"/>
          meetings <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e890f5] via-[#ebadcd] to-[#f7dfa7]">worth showing up to?</span>
        </h2>

        {/* Explore Button */}
        <button className="bg-white hover:bg-gray-50 transition-colors text-[#2d2165] px-7 py-3 rounded-xl font-bold text-[15px] shadow-[0_10px_30px_rgba(0,0,0,0.15)]">
          Get Started for Free
        </button>

      </div>
    </section>
  );
};

export default FinalCTA;
