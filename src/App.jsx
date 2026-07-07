import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TrustedBy from './components/TrustedBy';
import HowItWorks from './components/HowItWorks';
import Features from './components/Features';
import WorkflowSection from './components/WorkflowSection';
import Integrations from './components/Integrations';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#4a348b] text-white overflow-hidden font-sans flex flex-col relative">
      <Navbar />
      
      {/* 
        The main content is relative and elevated (z-10) with a shadow. 
        This is required to hide the fixed footer behind it until you scroll past this container, 
        creating the beautiful shutter reveal effect!
      */}
      <main className="flex-grow bg-white relative z-10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
        <HeroSection />
        <TrustedBy />
        <HowItWorks />
        <Features />
        <WorkflowSection />
        <Integrations />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
