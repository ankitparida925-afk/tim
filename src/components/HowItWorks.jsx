import React from 'react';
import { ArrowRight, Mic, Play, FileText, Users, Share2, Download, Sparkles, Pin } from 'lucide-react';
import { motion } from 'framer-motion';

const HowItWorks = () => {
  // Animation variants
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2, // Stagger the appearance of each card
      }
    }
  };

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 50 // Start 50px below
    },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: "spring",
        stiffness: 70,
        damping: 15,
        mass: 1,
      }
    }
  };

  const arrowVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { delay: 0.6, duration: 0.4 } // Show arrows after cards
    }
  };

  return (
    <section className="w-full bg-white text-gray-900 py-24 flex flex-col items-center overflow-hidden">
      <div className="max-w-6xl w-full px-4">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px", amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold tracking-tight mb-4 text-black">How Meetmind works</h2>
          <p className="text-gray-500">
            MeetMind seamlessly integrates, providing efficient and accurate meeting transcriptions and insights.
          </p>
        </motion.div>

        {/* Cards Container */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: "-100px", amount: 0.1 }}
          className="flex flex-col lg:flex-row items-stretch justify-center gap-4 relative"
        >
          
          {/* Card 1 */}
          <motion.div variants={cardVariants} className="flex-1 bg-[#f8f9fc] rounded-3xl p-8 flex flex-col items-start justify-start relative z-10 shadow-sm border border-gray-100">
            <h3 className="text-2xl font-bold mb-8 text-black leading-tight max-w-[200px]">Capture your conversations</h3>
            
            <div className="w-full space-y-3">
              <div className="bg-white px-5 py-3.5 rounded-2xl flex items-center gap-3 w-fit shadow-sm border border-gray-100/50">
                <div className="flex items-center gap-1.5">
                   <div className="w-4 h-4 rounded-sm flex items-center justify-center bg-white shadow-sm border border-gray-100">
                     <svg viewBox="0 0 24 24" className="w-3 h-3 text-green-500 fill-current"><path d="M12 2L2 12l10 10 10-10L12 2z"/></svg>
                   </div>
                   <div className="w-4 h-4 rounded-full flex items-center justify-center bg-blue-500 text-white text-[8px] font-bold">Z</div>
                   <div className="w-4 h-4 rounded-sm flex items-center justify-center bg-[#5059c9] text-white text-[8px] font-bold">T</div>
                </div>
                <span className="text-sm font-semibold text-gray-800 ml-1">Online meetings</span>
              </div>
              
              <div className="bg-white px-5 py-3.5 rounded-2xl flex items-center gap-3 w-fit shadow-sm border border-gray-100/50">
                <Mic className="w-4 h-4 text-gray-500" />
                <span className="text-sm font-semibold text-gray-800">In-person meeting</span>
              </div>

              <div className="bg-white px-5 py-3.5 rounded-2xl flex items-center gap-3 w-fit shadow-sm border border-gray-100/50">
                <Play className="w-4 h-4 text-gray-500" />
                <span className="text-sm font-semibold text-gray-800">Audio & Video files</span>
              </div>
            </div>
          </motion.div>

          {/* Arrow 1 */}
          <motion.div variants={arrowVariants} className="hidden lg:flex absolute left-[31.5%] top-1/2 -translate-y-1/2 z-20">
            <div className="bg-white p-2 rounded-full shadow-[0_0_15px_rgba(139,92,246,0.3)] text-[#7c3aed]">
              <div className="bg-[#f0e7ff] rounded-full p-2">
                <ArrowRight className="w-5 h-5" />
              </div>
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div variants={cardVariants} className="flex-1 rounded-3xl p-8 flex flex-col items-center justify-center relative z-10 overflow-hidden shadow-sm border border-purple-100"
               style={{ background: 'linear-gradient(135deg, #fcebb6 0%, #f7b4c9 40%, #e290f6 100%)' }}>
            <h3 className="text-2xl font-bold mb-12 text-white w-full text-left max-w-[220px] leading-tight">AI transcription and analysis</h3>
            
            <div className="flex-grow flex flex-col items-center justify-center w-full mb-8">
              <Sparkles className="w-16 h-16 text-white mb-8" />
              <div className="w-full flex flex-col gap-3 items-center opacity-70">
                <div className="w-3/4 h-2.5 bg-white rounded-full"></div>
                <div className="w-full h-2.5 bg-white rounded-full"></div>
                <div className="w-2/3 h-2.5 bg-white rounded-full self-start ml-[12.5%]"></div>
              </div>
            </div>
          </motion.div>

          {/* Arrow 2 */}
          <motion.div variants={arrowVariants} className="hidden lg:flex absolute right-[31.5%] top-1/2 -translate-y-1/2 z-20">
            <div className="bg-white p-2 rounded-full shadow-[0_0_15px_rgba(139,92,246,0.3)] text-[#7c3aed]">
              <div className="bg-[#f0e7ff] rounded-full p-2">
                <ArrowRight className="w-5 h-5" />
              </div>
            </div>
          </motion.div>

          {/* Card 3 */}
          <motion.div variants={cardVariants} className="flex-1 bg-white rounded-3xl p-8 flex flex-col items-start justify-start relative z-10 shadow-sm"
               style={{ border: '2px solid transparent', backgroundImage: 'linear-gradient(white, white), linear-gradient(to bottom right, #f7b4c9, #e290f6)', backgroundOrigin: 'border-box', backgroundClip: 'padding-box, border-box' }}>
            
            <h3 className="text-2xl font-bold mb-8 text-black leading-tight max-w-[200px]">Get actionable insights</h3>
            
            <div className="flex flex-wrap gap-2 w-full">
              <div className="bg-[#f4effc] px-4 py-2.5 rounded-xl flex items-center gap-2 text-[#7c3aed]">
                <FileText className="w-4 h-4" />
                <span className="text-sm font-semibold">Overview</span>
              </div>
              <div className="bg-[#f4effc] px-4 py-2.5 rounded-xl flex items-center gap-2 text-[#7c3aed]">
                <Pin className="w-4 h-4" />
                <span className="text-sm font-semibold">Key points</span>
              </div>
              
              <div className="bg-[#f4effc] px-4 py-2.5 rounded-xl flex items-center gap-2 text-[#7c3aed] w-full">
                <FileText className="w-4 h-4" />
                <span className="text-sm font-semibold">Meeting transcript</span>
              </div>
              
              <div className="bg-[#f4effc] px-4 py-2.5 rounded-xl flex items-center gap-2 text-[#7c3aed]">
                <Users className="w-4 h-4" />
                <span className="text-sm font-semibold">Speakers</span>
              </div>
              <div className="bg-[#f4effc] px-4 py-2.5 rounded-xl flex items-center gap-2 text-[#7c3aed]">
                <Download className="w-4 h-4" />
                <span className="text-sm font-semibold">Export</span>
              </div>
              
              <div className="bg-[#f4effc] px-4 py-2.5 rounded-xl flex items-center gap-2 text-[#7c3aed] mt-2">
                <Share2 className="w-4 h-4" />
                <span className="text-sm font-semibold">One-click sharing</span>
              </div>
              <div className="px-2 py-2.5 flex items-center text-[#7c3aed] mt-2">
                <span className="text-sm font-semibold">and more</span>
              </div>
            </div>
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
};

export default HowItWorks;
