import React, { useState } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { content } from '../content';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
export function Projects() {
  const [activeCategory, setActiveCategory] = useState('Todos');
  const titleAnimation = useScrollAnimation({
    delay: 0
  });
  const filteredProjects = activeCategory === 'Todos' ? content.projects.items : content.projects.items.filter(project => project.category === activeCategory);
  return <section id="projetos" className="py-20 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={titleAnimation.elementRef} className={`scroll-animate scroll-fade-up ${titleAnimation.isVisible ? 'visible' : ''}`}>
          <h2 className="text-4xl font-bold text-white text-center mb-4">
            {content.projects.title}
          </h2>
        </div>
        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {content.projects.categories.map(category => <button key={category} onClick={() => setActiveCategory(category)} className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${activeCategory === category ? 'bg-[#0055FF] text-white shadow-lg shadow-[#0055FF]/50' : 'bg-[#1E1E1E] text-[#E0E0E0] hover:bg-[#2A2A2A]'}`}>
              {category}
            </button>)}
        </div>
        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => <ProjectCard key={project.id} project={project} delay={index * 100} />)}
        </div>
      </div>
    </section>;
}
function ProjectCard({
  project,
  delay
}: {
  project: any;
  delay: number;
}) {
  const cardAnimation = useScrollAnimation({
    delay
  });
  return <div ref={cardAnimation.elementRef} className={`bg-[#1E1E1E] rounded-lg overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-[#0055FF]/20 transition-all duration-300 transform hover:-translate-y-2 scroll-animate scroll-scale ${cardAnimation.isVisible ? 'visible' : ''}`}>
      <div className="relative h-48 overflow-hidden">
        <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-300 hover:scale-110" />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
        <p className="text-[#E0E0E0] text-sm mb-4">{project.description}</p>
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag: string, index: number) => <span key={index} className="bg-[#2A2A2A] text-[#E0E0E0] text-xs px-3 py-1 rounded-full">
              {tag}
            </span>)}
        </div>
        {/* Links */}
        <div className="flex space-x-4">
          {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-[#E0E0E0] hover:text-[#0055FF] transition-colors">
              <Github size={18} />
              <span className="text-sm">GitHub</span>
            </a>}
          {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-[#E0E0E0] hover:text-[#0055FF] transition-colors">
              <ExternalLink size={18} />
              <span className="text-sm">Demo</span>
            </a>}
        </div>
      </div>
    </div>;
}