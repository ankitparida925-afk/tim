import React from 'react';
import { Zap, Sparkles, Globe, Hexagon, Component } from 'lucide-react';

const TrustedBy = () => {
  return (
    <section className="w-full bg-[#402e7a] py-12 flex flex-col items-center justify-center border-t border-white/5">
      <p className="text-white/60 text-sm font-medium mb-8">
        Trusted by 2,000+ ambitious teams
      </p>
      
      <div className="flex flex-wrap items-center justify-center gap-12 md:gap-20 max-w-6xl w-full px-4">
        
        {/* Boltshift */}
        <div className="flex items-center gap-2 text-white/90">
          <div className="bg-white text-[#402e7a] rounded-full p-1">
            <Zap className="w-4 h-4 fill-current" />
          </div>
          <span className="font-bold text-xl tracking-tight">Boltshift</span>
        </div>

        {/* Constellation */}
        <div className="flex items-center gap-2 text-white/90">
          <div className="relative flex items-center justify-center">
             <Sparkles className="w-6 h-6 fill-current text-white/80" />
          </div>
          <span className="font-bold text-xl tracking-tight">Constellation</span>
        </div>

        {/* Spherule */}
        <div className="flex items-center gap-2 text-white/90">
          <Globe className="w-6 h-6 stroke-2" />
          <span className="font-bold text-xl tracking-tight">Spherule</span>
        </div>

        {/* Wildcrafted */}
        <div className="flex items-center gap-2 text-white/90">
          <Component className="w-6 h-6 rotate-45" />
          <span className="font-bold text-xl tracking-tight">Wildcrafted</span>
        </div>

        {/* Peregrin */}
        <div className="flex items-center gap-2 text-white/90">
          <Hexagon className="w-6 h-6 fill-current text-white/50" />
          <span className="font-bold text-xl tracking-tight">Peregrin</span>
        </div>

      </div>
    </section>
  );
};

export default TrustedBy;
