import React from 'react';
import { ChevronDown } from 'lucide-react';
import { content } from '../content';
export function Hero() {
  const handleCTAClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.querySelector(content.hero.ctaLink);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth'
      });
    }
  };
  return <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{
      backgroundImage: `url(${content.hero.backgroundImage})`
    }}>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/80 via-[#0A0A0A]/70 to-[#0A0A0A]"></div>
      </div>
      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight animate-fade-in">
          {content.hero.headline}
        </h1>
        <p className="text-xl sm:text-2xl text-[#E0E0E0] mb-8 animate-fade-in-delay">
          {content.hero.subheadline}
        </p>
        <button onClick={handleCTAClick} className="bg-[#0055FF] hover:bg-[#0A66C2] text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-[#0055FF]/50 animate-fade-in-delay-2">
          {content.hero.ctaText}
        </button>
      </div>
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="text-white opacity-50" size={32} />
      </div>
    </section>;
}