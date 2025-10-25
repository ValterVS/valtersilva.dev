import React from 'react';
import { content } from '../content';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
export function Skills() {
  const titleAnimation = useScrollAnimation({
    delay: 0
  });
  return <section id="skills" className="py-20 bg-[#1E1E1E]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={titleAnimation.elementRef} className={`scroll-animate scroll-fade-up ${titleAnimation.isVisible ? 'visible' : ''}`}>
          <h2 className="text-4xl font-bold text-white text-center mb-12">
            {content.skills.title}
          </h2>
        </div>
        <div className="space-y-6">
          {content.skills.items.map((skill, index) => <SkillBar key={index} skill={skill} delay={index * 80} />)}
        </div>
      </div>
    </section>;
}
function SkillBar({
  skill,
  delay
}: {
  skill: any;
  delay: number;
}) {
  const skillAnimation = useScrollAnimation({
    delay
  });
  return <div ref={skillAnimation.elementRef} className={`group scroll-animate scroll-fade-up ${skillAnimation.isVisible ? 'visible' : ''}`}>
      <div className="flex justify-between items-center mb-2">
        <span className="text-white font-medium">{skill.name}</span>
        <span className="text-[#E0E0E0] text-sm">{skill.level}%</span>
      </div>
      <div className="h-3 bg-[#2A2A2A] rounded-full overflow-hidden">
        <div className="h-full bg-gradient-to-r from-[#0055FF] to-[#0A66C2] rounded-full transition-all duration-1000 ease-out group-hover:shadow-lg group-hover:shadow-[#0055FF]/50" style={{
        width: skillAnimation.isVisible ? `${skill.level}%` : '0%'
      }}></div>
      </div>
    </div>;
}