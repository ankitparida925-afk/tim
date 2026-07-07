import React, { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="absolute top-0 left-0 w-full z-50 px-6 lg:px-12 py-6 flex items-center justify-between font-sans">
      
      {/* Logo */}
      <div className="flex items-center gap-2 cursor-pointer z-50">
        <div className="relative w-9 h-9 flex items-center justify-center">
          {/* Back bubble */}
          <svg viewBox="0 0 24 24" className="absolute w-7 h-7 -top-0.5 -left-0.5 text-white/40 fill-current">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
          {/* Front bubble */}
          <svg viewBox="0 0 24 24" className="absolute w-7 h-7 bottom-0.5 right-0.5 text-white/90 fill-current">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            <circle cx="9" cy="11" r="1" className="fill-[#4a348b]"/>
            <circle cx="13" cy="11" r="1" className="fill-[#4a348b]"/>
            <circle cx="17" cy="11" r="1" className="fill-[#4a348b]"/>
          </svg>
        </div>
        <span className="text-xl font-bold tracking-tight text-white ml-1">meetmind.ai</span>
      </div>

      {/* Desktop Navigation */}
      <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 items-center gap-10 text-[15px] font-medium text-white/95">
        <a href="#product" className="flex items-center gap-1.5 hover:text-white transition-colors">
          Product <ChevronDown className="w-3.5 h-3.5 opacity-80 stroke-[2.5]" />
        </a>
        <a href="#solutions" className="flex items-center gap-1.5 hover:text-white transition-colors">
          Solutions <ChevronDown className="w-3.5 h-3.5 opacity-80 stroke-[2.5]" />
        </a>
        <a href="#resources" className="flex items-center gap-1.5 hover:text-white transition-colors">
          Resources <ChevronDown className="w-3.5 h-3.5 opacity-80 stroke-[2.5]" />
        </a>
        <a href="#company" className="flex items-center gap-1.5 hover:text-white transition-colors">
          Company <ChevronDown className="w-3.5 h-3.5 opacity-80 stroke-[2.5]" />
        </a>
        <a href="#pricing" className="hover:text-white transition-colors">
          Pricing
        </a>
      </div>

      {/* Desktop Right Actions */}
      <div className="hidden lg:flex items-center gap-8">
        <a href="#login" className="text-[15px] font-medium hover:text-white text-white/95 transition-colors">
          Login
        </a>
        <button className="bg-white text-[#4a348b] px-5 py-2.5 rounded-[10px] text-[15px] font-semibold hover:bg-white/90 transition-colors shadow-sm">
          Get Started
        </button>
      </div>

      {/* Mobile Menu Toggle */}
      <button 
        className="lg:hidden text-white z-50 p-2"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        {isMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
      </button>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-[#4a348b] z-40 flex flex-col items-center justify-center gap-8 text-xl font-medium text-white">
          <a href="#product" className="hover:text-[#ebadcd]" onClick={() => setIsMenuOpen(false)}>Product</a>
          <a href="#solutions" className="hover:text-[#ebadcd]" onClick={() => setIsMenuOpen(false)}>Solutions</a>
          <a href="#resources" className="hover:text-[#ebadcd]" onClick={() => setIsMenuOpen(false)}>Resources</a>
          <a href="#company" className="hover:text-[#ebadcd]" onClick={() => setIsMenuOpen(false)}>Company</a>
          <a href="#pricing" className="hover:text-[#ebadcd]" onClick={() => setIsMenuOpen(false)}>Pricing</a>
          <div className="w-16 h-[1px] bg-white/20 my-2"></div>
          <a href="#login" className="hover:text-[#ebadcd]" onClick={() => setIsMenuOpen(false)}>Login</a>
          <button className="bg-white text-[#4a348b] px-8 py-3 rounded-[10px] font-semibold mt-4" onClick={() => setIsMenuOpen(false)}>
            Get Started
          </button>
        </div>
      )}

    </nav>
  );
};

export default Navbar;
