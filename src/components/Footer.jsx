import React, { useRef, useState, useEffect } from 'react';
import { FiTwitter, FiGithub, FiFacebook, FiInstagram, FiMessageCircle } from 'react-icons/fi';

const Footer = () => {
  const [height, setHeight] = useState(0);
  const footerRef = useRef(null);

  useEffect(() => {
    if (!footerRef.current) return;
    
    // Set initial height
    setHeight(footerRef.current.offsetHeight);
    
    // Update height on window resize
    const observer = new ResizeObserver((entries) => {
      setHeight(entries[0].target.offsetHeight);
    });
    
    observer.observe(footerRef.current);
    
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Invisible spacer to push the page scroll down allowing the footer to be revealed */}
      <div style={{ height: `${height}px` }} className="w-full relative z-0 pointer-events-none" />
      
      {/* The actual fixed footer sitting behind the main content */}
      <footer 
        ref={footerRef} 
        className="fixed bottom-0 left-0 w-full z-0 bg-[#2d2165] text-white pt-16 lg:pt-24 pb-10 px-6 lg:px-20 font-sans max-h-[100dvh] overflow-y-auto overflow-x-hidden"
      >
        <div className="max-w-[1300px] mx-auto w-full">
          
          {/* Top Section: Logo & Links */}
          <div className="flex flex-col lg:flex-row justify-between mb-24 gap-12 lg:gap-0">
            
            {/* Logo */}
            <div className="flex items-start gap-2">
              <div className="relative w-9 h-9 flex items-center justify-center">
                {/* Back bubble */}
                <svg viewBox="0 0 24 24" className="absolute w-7 h-7 -top-0.5 -left-0.5 text-white/40 fill-current">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
                {/* Front bubble */}
                <svg viewBox="0 0 24 24" className="absolute w-7 h-7 bottom-0.5 right-0.5 text-white/90 fill-current">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  <circle cx="9" cy="11" r="1.5" className="fill-[#2d2165]"/>
                  <circle cx="13" cy="11" r="1.5" className="fill-[#2d2165]"/>
                  <circle cx="17" cy="11" r="1.5" className="fill-[#2d2165]"/>
                </svg>
              </div>
              <span className="text-[20px] font-bold tracking-tight mt-1">meetmind.ai</span>
            </div>

            {/* Links Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:flex lg:flex-nowrap items-start gap-y-12 gap-x-8 lg:gap-24 w-full lg:w-auto mt-8 lg:mt-0">
              
              {/* Product */}
              <div className="flex flex-col gap-4">
                <span className="text-[17px] font-medium text-white mb-2">Product</span>
                <a href="#" className="text-[14px] text-white/70 hover:text-white transition-colors">Features</a>
                <a href="#" className="text-[14px] text-white/70 hover:text-white transition-colors">Chrome extension</a>
                <a href="#" className="text-[14px] text-white/70 hover:text-white transition-colors">Pricing</a>
                <a href="#" className="text-[14px] text-white/70 hover:text-white transition-colors">Security</a>
              </div>

              {/* Solutions */}
              <div className="flex flex-col gap-4">
                <span className="text-[17px] font-medium text-white mb-2">Solutions</span>
                <a href="#" className="text-[14px] text-white/70 hover:text-white transition-colors">Sales</a>
                <a href="#" className="text-[14px] text-white/70 hover:text-white transition-colors">Recruiting</a>
                <a href="#" className="text-[14px] text-white/70 hover:text-white transition-colors">Engineering</a>
                <a href="#" className="text-[14px] text-white/70 hover:text-white transition-colors">Marketing</a>
                <a href="#" className="text-[14px] text-white/70 hover:text-white transition-colors">Management</a>
                <a href="#" className="text-[14px] text-white/70 hover:text-white transition-colors">Consulting</a>
                <a href="#" className="text-[14px] text-white/70 hover:text-white transition-colors">Education</a>
              </div>

              {/* Resources */}
              <div className="flex flex-col gap-4">
                <span className="text-[17px] font-medium text-white mb-2">Resources</span>
                <a href="#" className="text-[14px] text-white/70 hover:text-white transition-colors">Help Center</a>
                <a href="#" className="text-[14px] text-white/70 hover:text-white transition-colors">API documentation</a>
                <a href="#" className="text-[14px] text-white/70 hover:text-white transition-colors">Blog</a>
              </div>

              {/* Company */}
              <div className="flex flex-col gap-4">
                <span className="text-[17px] font-medium text-white mb-2">Company</span>
                <a href="#" className="text-[14px] text-white/70 hover:text-white transition-colors">About</a>
                <div className="flex items-center gap-3">
                  <a href="#" className="text-[14px] text-white/70 hover:text-white transition-colors">Careers</a>
                  <span className="bg-[#7c3aed] text-white text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Hiring</span>
                </div>
                <a href="#" className="text-[14px] text-white/70 hover:text-white transition-colors">Contact us</a>
              </div>

            </div>
          </div>

          {/* Bottom Section */}
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 gap-8 md:gap-0">
            <div className="text-[13px] text-white/50 text-center md:text-left order-3 md:order-1 mt-2 md:mt-0">
              Copyright © 2024 meetmind. All Rights Reserved.
            </div>
            
            <div className="flex flex-col-reverse sm:flex-row items-center gap-6 sm:gap-12 order-2 md:order-2 w-full md:w-auto">
              <div className="flex justify-center gap-8 text-[13px] text-white/50 w-full sm:w-auto">
                <a href="#" className="hover:text-white transition-colors whitespace-nowrap">Terms of Service</a>
                <a href="#" className="hover:text-white transition-colors whitespace-nowrap">Privacy Policy</a>
              </div>
              
              <div className="flex justify-center gap-6 text-white/60 w-full sm:w-auto">
                <a href="#" className="hover:text-white transition-colors"><FiTwitter className="w-[18px] h-[18px] fill-current" /></a>
                <a href="#" className="hover:text-white transition-colors"><FiGithub className="w-[18px] h-[18px] fill-current" /></a>
                <a href="#" className="hover:text-white transition-colors"><FiFacebook className="w-[18px] h-[18px] fill-current" /></a>
                <a href="#" className="hover:text-white transition-colors"><FiInstagram className="w-[18px] h-[18px]" /></a>
              </div>
            </div>
          </div>

        </div>
      </footer>
    </>
  );
};

export default Footer;
