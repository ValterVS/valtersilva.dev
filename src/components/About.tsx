import React from 'react';
import { CheckCircle } from 'lucide-react';
import { content } from '../content';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
export function About() {
  const imageAnimation = useScrollAnimation({
    delay: 0
  });
  const textAnimation = useScrollAnimation({
    delay: 200
  });
  return <section id="sobre" className="py-20 bg-[#1E1E1E]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-white text-center mb-12">
          {content.about.title}
        </h2>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <div ref={imageAnimation.elementRef} className={`flex justify-center scroll-animate scroll-fade-left ${imageAnimation.isVisible ? 'visible' : ''}`}>
            <div className="relative">
              <img src={content.about.profileImage} alt="Profile" className="w-64 h-64 rounded-full object-cover shadow-2xl border-4 border-[#0055FF]" />
              <div className="absolute inset-0 rounded-full bg-[#0055FF]/20 animate-pulse"></div>
            </div>
          </div>
          {/* Bio and Highlights */}
          <div ref={textAnimation.elementRef} className={`scroll-animate scroll-fade-right ${textAnimation.isVisible ? 'visible' : ''}`}>
            <p className="text-[#E0E0E0] text-lg leading-relaxed mb-8">
              {content.about.bio}
            </p>
            <div className="space-y-4">
              {content.about.highlights.map((highlight, index) => <div key={index} className="flex items-start space-x-3">
                  <CheckCircle className="text-[#0055FF] flex-shrink-0 mt-1" size={20} />
                  <span className="text-[#E0E0E0]">{highlight}</span>
                </div>)}
            </div>
          </div>
        </div>
      </div>
    </section>;
}