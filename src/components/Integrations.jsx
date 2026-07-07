import React from 'react';
import { motion } from 'framer-motion';
import integrationsBg from '../assets/integrations-bg-v3.png';

const Integrations = () => {
  return (
    <section className="w-full relative min-h-[500px] lg:min-h-[800px] flex flex-col items-center font-sans overflow-hidden bg-white">
      
      {/* Full-width background image with ambient wave animation */}
      <motion.div 
        className="absolute inset-0 w-full h-full z-0 bg-top bg-no-repeat bg-cover origin-center"
        style={{ backgroundImage: `url(${integrationsBg})` }}
        animate={{ 
          scale: [1.05, 1.15, 1.05],
          y: [0, -30, 0, 30, 0],
          x: [0, 20, 0, -20, 0],
          rotate: [0, 1.5, -1.5, 0]
        }}
        transition={{ 
          duration: 15, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
      ></motion.div>

      {/* Content overlay */}
      <motion.div 
        initial={{ opacity: 0, y: 70 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.0, ease: "easeOut" }}
        className="w-full relative z-10 flex flex-col items-center pt-[7%] lg:pt-[8%] px-8 h-full min-h-[500px] lg:min-h-[800px]"
      >
        
        {/* Top Badge */}
        <div className="bg-white border border-gray-100/50 text-[#7c3aed] px-5 py-1.5 rounded-full text-[13px] font-semibold mb-6 shadow-sm backdrop-blur-sm">
          Automate from Meetings
        </div>

        {/* Heading */}
        <h2 className="text-[36px] lg:text-[48px] font-bold text-[#111827] mb-12 tracking-tight text-center max-w-3xl drop-shadow-sm">
          Yep, Meetmind support's that
        </h2>
        
        {/* Spacer to push button down towards the bottom */}
        <div className="flex-grow"></div>

        {/* Explore Button */}
        <button className="bg-[#7c3aed] hover:bg-[#6d28d9] transition-colors text-white px-7 py-3.5 rounded-xl font-semibold text-[14px] shadow-[0_10px_30px_rgba(124,58,237,0.3)] mb-[5%] lg:mb-[7%]">
          Explore all integrations
        </button>

      </motion.div>
    </section>
  );
};

export default Integrations;
