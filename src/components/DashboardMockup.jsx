import React from 'react';
import { 
  FiHome, FiVideo, FiCalendar, FiList, FiHeart, FiClock, FiUsers, FiLayers, FiSettings, 
  FiArrowLeft, FiFolder, FiShare, FiDownload, FiMoreHorizontal, FiSearch, 
  FiPlay, FiVolume2, FiRotateCcw, FiPlusSquare, FiFileText, FiMessageSquare
} from 'react-icons/fi';

const DashboardMockup = () => {
  return (
    <div className="w-full max-w-6xl mx-auto rounded-3xl overflow-hidden shadow-2xl border border-white/5 flex flex-col md:flex-row bg-[#2b1f5e] relative mt-16 z-20">
      
      {/* Sidebar */}
      <div className="w-16 hidden md:flex flex-col items-center py-6 bg-[#21164f] border-r border-white/5 shrink-0 z-10">
        {/* Logo Icon */}
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#9b6cfa] to-[#e890f5] flex items-center justify-center mb-8 shadow-lg">
          <FiMessageSquare className="text-white fill-current w-5 h-5" />
        </div>
        
        {/* Nav Icons */}
        <div className="flex flex-col gap-6 text-white/40">
          <button className="w-10 h-10 rounded-xl flex items-center justify-center bg-white/10 text-white hover:bg-white/20 transition-colors">
            <FiHome className="w-5 h-5" />
          </button>
          <button className="w-10 h-10 rounded-xl flex items-center justify-center hover:bg-white/5 hover:text-white transition-colors">
            <FiVideo className="w-5 h-5" />
          </button>
          <button className="w-10 h-10 rounded-xl flex items-center justify-center hover:bg-white/5 hover:text-white transition-colors">
            <FiCalendar className="w-5 h-5" />
          </button>
          <button className="w-10 h-10 rounded-xl flex items-center justify-center hover:bg-white/5 hover:text-white transition-colors">
            <FiList className="w-5 h-5" />
          </button>
          <button className="w-10 h-10 rounded-xl flex items-center justify-center hover:bg-white/5 hover:text-white transition-colors">
            <FiHeart className="w-5 h-5" />
          </button>
          <button className="w-10 h-10 rounded-xl flex items-center justify-center hover:bg-white/5 hover:text-white transition-colors">
            <FiClock className="w-5 h-5" />
          </button>
          <button className="w-10 h-10 rounded-xl flex items-center justify-center hover:bg-white/5 hover:text-white transition-colors">
            <FiUsers className="w-5 h-5" />
          </button>
          <button className="w-10 h-10 rounded-xl flex items-center justify-center hover:bg-white/5 hover:text-white transition-colors">
            <FiLayers className="w-5 h-5" />
          </button>
        </div>
        
        <div className="mt-auto">
          <button className="w-10 h-10 rounded-xl flex items-center justify-center text-white/40 hover:bg-white/5 hover:text-white transition-colors">
            <FiSettings className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Content Pane */}
      <div className="flex-1 flex flex-col p-4 md:p-6 min-w-0">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 md:mb-8 gap-4 md:gap-4 w-full">
          <div className="flex items-start md:items-center gap-3 md:gap-4 w-full sm:w-auto">
            <button className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/70 hover:bg-white/10 transition-colors shrink-0">
              <FiArrowLeft className="w-4 h-4 md:w-5 md:h-5" />
            </button>
            <div className="flex flex-col gap-1.5 md:gap-1 w-full">
              <div className="flex flex-wrap items-center gap-2 md:gap-3">
                <h3 className="text-lg md:text-xl font-bold text-white tracking-tight">Weekly dev sync</h3>
                <span className="flex items-center gap-1.5 px-2.5 py-0.5 md:px-3 md:py-1 rounded-full bg-[#1e1345] border border-white/10 text-[10px] md:text-[11px] font-medium text-white/70">
                  <FiFolder className="w-3 h-3 text-[#e890f5]" />
                  Development
                </span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-[11px] md:text-[12px] text-white/50">
                <span className="flex items-center gap-1.5"><FiCalendar className="w-3 md:w-3.5 h-3 md:h-3.5"/> Mon, April 29, 2024</span>
                <span className="flex items-center gap-1.5"><FiClock className="w-3 md:w-3.5 h-3 md:h-3.5"/> 3:00 PM - 4:00 PM (60m)</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button className="flex-1 sm:flex-none px-3 md:px-4 py-2 rounded-xl bg-[#1e1345] hover:bg-[#281b5c] transition-colors border border-white/5 flex items-center justify-center gap-2 text-xs md:text-sm font-medium text-white">
              <FiShare className="w-3.5 h-3.5 md:w-4 md:h-4" /> Share
            </button>
            <button className="flex-1 sm:flex-none px-3 md:px-4 py-2 rounded-xl bg-[#1e1345] hover:bg-[#281b5c] transition-colors border border-white/5 flex items-center justify-center gap-2 text-xs md:text-sm font-medium text-white">
              <FiDownload className="w-3.5 h-3.5 md:w-4 md:h-4" /> Export
            </button>
            <button className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-[#1e1345] hover:bg-[#281b5c] transition-colors border border-white/5 flex items-center justify-center text-white shrink-0">
              <FiMoreHorizontal className="w-4 h-4 md:w-5 md:h-5" />
            </button>
          </div>
        </div>

        {/* 2-Column Layout */}
        <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-0">
          
          {/* Left Column: Transcript */}
          <div className="w-full lg:w-[380px] flex flex-col gap-4">
            {/* Tabs */}
            <div className="flex bg-[#1e1345] p-1 rounded-xl">
              <button className="flex-1 py-2 text-sm font-medium text-white/50 hover:text-white transition-colors rounded-lg">Summary</button>
              <button className="flex-1 py-2 text-sm font-medium text-white bg-[#2b1f5e] rounded-lg shadow-sm flex items-center justify-center gap-2">
                <FiFileText className="w-4 h-4 text-[#e890f5]" /> Transcript
              </button>
              <button className="flex-1 py-2 text-sm font-medium text-white/50 hover:text-white transition-colors rounded-lg">Snippets</button>
            </div>
            
            {/* Search Box */}
            <div className="relative">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 w-4 h-4" />
              <input 
                type="text" 
                placeholder="Search" 
                className="w-full bg-[#1e1345] text-white text-sm rounded-xl py-3 pl-11 pr-4 outline-none border border-transparent focus:border-[#e890f5]/50 transition-colors placeholder:text-white/30"
              />
            </div>
            
            {/* Transcript Messages */}
            <div className="flex-1 overflow-y-auto pr-2 space-y-6 scrollbar-hide mt-2 max-h-[300px]">
              
              {/* Message 1 */}
              <div className="flex gap-3">
                <img src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop" alt="John Doe" className="w-8 h-8 rounded-full object-cover shrink-0 ring-2 ring-[#1e1345]" />
                <div>
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="font-semibold text-white text-[13px]">John Doe</span>
                    <span className="text-[11px] text-white/40">0:26</span>
                  </div>
                  <p className="text-[13px] text-white/70 leading-relaxed">
                    Good afternoon, everyone. Let's get started. Today's agenda includes project updates, discussion on challenges, action item assignment, and planning for the week ahead. Jane, could you please start with the project updates?
                  </p>
                </div>
              </div>

              {/* Message 2 */}
              <div className="flex gap-3 bg-[#1e1345]/50 -mx-3 p-3 rounded-2xl">
                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" alt="Jane Smith" className="w-8 h-8 rounded-full object-cover shrink-0 ring-2 ring-[#e890f5] ring-offset-2 ring-offset-[#2b1f5e]" />
                <div>
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="font-semibold text-white text-[13px]">Jane Smith</span>
                    <span className="text-[11px] text-[#e890f5]">0:54</span>
                  </div>
                  <p className="text-[13px] text-white leading-relaxed">
                    Sure. This week, I've made significant progress on the backend development tasks, particularly focusing on implementing API endpoints for user authentication.
                  </p>
                </div>
              </div>
              
              {/* Message 3 */}
              <div className="flex gap-3">
                <img src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop" alt="John Doe" className="w-8 h-8 rounded-full object-cover shrink-0 ring-2 ring-[#1e1345]" />
                <div>
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="font-semibold text-white text-[13px]">John Doe</span>
                    <span className="text-[11px] text-white/40">1:22</span>
                  </div>
                  <p className="text-[13px] text-white/70 leading-relaxed">
                    Thanks. Michael, what about you?
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Video Grid & Controls */}
          <div className="flex-1 flex flex-col gap-4">
            
            {/* Video Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-3">
              {/* Large Cell 1 (Sarah Lee) */}
              <div className="order-2 md:order-1 col-span-1 md:col-span-1 md:row-span-1 relative rounded-2xl overflow-hidden aspect-video md:aspect-auto h-[85px] sm:h-[120px] md:h-[180px]">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&h=500&fit=crop" alt="Sarah Lee" className="w-full h-full object-cover object-center" />
                <div className="absolute bottom-2 left-2 md:bottom-3 md:left-3 bg-black/50 backdrop-blur-sm px-2 py-1 rounded-md text-[9px] sm:text-[10px] md:text-[11px] font-medium text-white shadow-sm">Sarah Lee</div>
              </div>
              
              {/* Large Cell 2 (Active Speaker - John Doe) */}
              <div className="order-1 md:order-2 col-span-2 md:col-span-2 flex justify-center">
                <div className="relative rounded-2xl overflow-hidden aspect-video md:aspect-auto h-[150px] sm:h-[200px] md:h-[180px] w-full ring-2 ring-[#e890f5]">
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=500&fit=crop" alt="John Doe" className="w-full h-full object-cover object-[center_15%] md:object-center" />
                  <div className="absolute bottom-2 left-2 md:bottom-3 md:left-3 bg-black/50 backdrop-blur-sm px-2 py-1 rounded-md text-[10px] md:text-[11px] font-medium text-white shadow-sm">John Doe</div>
                </div>
              </div>

              {/* Small Cell 1 (Alex Brown) */}
              <div className="order-3 col-span-1 relative rounded-2xl overflow-hidden aspect-video md:aspect-auto h-[85px] sm:h-[120px] md:h-[120px]">
                <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop" alt="Alex Brown" className="w-full h-full object-cover object-top" />
                <div className="absolute bottom-2 left-2 md:bottom-3 md:left-3 bg-black/50 backdrop-blur-sm px-2 py-1 rounded-md text-[9px] sm:text-[10px] md:text-[11px] font-medium text-white shadow-sm">Alex Brown</div>
              </div>

              {/* Small Cell 2 (Michael Johnson) */}
              <div className="order-4 col-span-1 relative rounded-2xl overflow-hidden aspect-video md:aspect-auto h-[85px] sm:h-[120px] md:h-[120px]">
                <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop" alt="Michael Johnson" className="w-full h-full object-cover object-[center_20%]" />
                <div className="absolute bottom-2 left-2 md:bottom-3 md:left-3 bg-black/50 backdrop-blur-sm px-2 py-1 rounded-md text-[9px] sm:text-[10px] md:text-[11px] font-medium text-white shadow-sm">Michael Johnson</div>
              </div>

              {/* Small Cell 3 (Jane Smith) */}
              <div className="order-5 col-span-1 relative rounded-2xl overflow-hidden aspect-video md:aspect-auto h-[85px] sm:h-[120px] md:h-[120px]">
                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop" alt="Jane Smith" className="w-full h-full object-cover object-[center_10%]" />
                <div className="absolute bottom-2 left-2 md:bottom-3 md:left-3 bg-black/50 backdrop-blur-sm px-2 py-1 rounded-md text-[9px] sm:text-[10px] md:text-[11px] font-medium text-white shadow-sm">Jane Smith</div>
              </div>
            </div>

            {/* Controls Bar */}
            <div className="mt-4 flex flex-col gap-3">
              {/* Progress Timeline */}
              <div className="flex flex-col gap-1.5">
                <div className="w-full h-1.5 bg-white/10 rounded-full flex overflow-hidden relative">
                  <div className="absolute left-0 top-0 bottom-0 w-[65%] flex">
                    <div className="h-full bg-[#f87171] w-[15%]"></div>
                    <div className="h-full bg-[#60a5fa] w-[20%]"></div>
                    <div className="h-full bg-[#34d399] w-[10%]"></div>
                    <div className="h-full bg-[#e890f5] w-[55%]"></div>
                  </div>
                  {/* Playhead dot */}
                  <div className="absolute left-[65%] top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-md"></div>
                </div>
              </div>
              
              {/* Playback Buttons */}
              <div className="flex items-center justify-between relative">
                <span className="text-[11px] text-white/50 w-8">0:00</span>

                <div className="flex items-center gap-2 lg:absolute lg:left-12">
                  <button className="w-8 h-8 rounded-full flex items-center justify-center text-white/50 hover:text-white transition-colors bg-white/5">
                    <FiVolume2 className="w-4 h-4" />
                  </button>
                  <span className="text-[11px] font-bold text-white/50 ml-1">1x</span>
                </div>
                
                <div className="flex items-center gap-4 lg:absolute lg:left-1/2 lg:-translate-x-1/2">
                  <button className="w-8 h-8 rounded-full flex items-center justify-center text-white/50 hover:text-white transition-colors relative">
                    <FiRotateCcw className="w-4 h-4" />
                    <span className="absolute text-[7px] mt-0.5 font-bold">15</span>
                  </button>
                  <button className="w-10 h-10 rounded-full bg-white text-[#2b1f5e] flex items-center justify-center hover:scale-105 transition-transform shadow-lg shadow-white/20">
                    <FiPlay className="w-5 h-5 ml-1 fill-current" />
                  </button>
                  <button className="w-8 h-8 rounded-full flex items-center justify-center text-white/50 hover:text-white transition-colors relative transform scale-x-[-1]">
                    <FiRotateCcw className="w-4 h-4" />
                    <span className="absolute text-[7px] mt-0.5 font-bold transform scale-x-[-1]">15</span>
                  </button>
                </div>
                
                <div className="flex items-center gap-2 lg:absolute lg:right-12">
                  <button className="w-8 h-8 rounded-full flex items-center justify-center text-white/50 hover:text-white transition-colors bg-white/5">
                    <FiCalendar className="w-4 h-4" />
                  </button>
                  <button className="w-8 h-8 rounded-full flex items-center justify-center text-white/50 hover:text-white transition-colors bg-white/5">
                    <FiPlusSquare className="w-4 h-4" />
                  </button>
                </div>

                <span className="text-[11px] text-white/50 w-8 text-right">59:48</span>
              </div>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
};

export default DashboardMockup;
