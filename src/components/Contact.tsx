import React, { useState } from 'react';
import { Send, Linkedin, Github, Mail } from 'lucide-react';
import { content } from '../content';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const titleAnimation = useScrollAnimation({
    delay: 0
  });
  const formAnimation = useScrollAnimation({
    delay: 100
  });
  const socialAnimation = useScrollAnimation({
    delay: 200
  });
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Mensagem enviada com sucesso!');
    setFormData({
      name: '',
      email: '',
      message: ''
    });
  };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'linkedin':
        return <Linkedin size={20} />;
      case 'github':
        return <Github size={20} />;
      case 'email':
        return <Mail size={20} />;
      default:
        return null;
    }
  };
  return <section id="contato" className="py-20 bg-[#0A0A0A]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={titleAnimation.elementRef} className={`scroll-animate scroll-fade-up ${titleAnimation.isVisible ? 'visible' : ''}`}>
          <h2 className="text-4xl font-bold text-white text-center mb-4">
            {content.contact.title}
          </h2>
          <p className="text-[#E0E0E0] text-center mb-12">
            {content.contact.subtitle}
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <form ref={formAnimation.elementRef} onSubmit={handleSubmit} className={`space-y-6 scroll-animate scroll-fade-left ${formAnimation.isVisible ? 'visible' : ''}`}>
            <div>
              <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder={content.contact.form.namePlaceholder} required className="w-full px-4 py-3 bg-[#1E1E1E] text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0055FF] transition-all" />
            </div>
            <div>
              <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder={content.contact.form.emailPlaceholder} required className="w-full px-4 py-3 bg-[#1E1E1E] text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0055FF] transition-all" />
            </div>
            <div>
              <textarea name="message" value={formData.message} onChange={handleChange} placeholder={content.contact.form.messagePlaceholder} required rows={5} className="w-full px-4 py-3 bg-[#1E1E1E] text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0055FF] transition-all resize-none" />
            </div>
            <button type="submit" className="w-full bg-[#0055FF] hover:bg-[#0A66C2] text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300 flex items-center justify-center space-x-2 transform hover:scale-105 hover:shadow-lg hover:shadow-[#0055FF]/50">
              <span>{content.contact.form.submitText}</span>
              <Send size={18} />
            </button>
          </form>
          {/* Social Links */}
          <div ref={socialAnimation.elementRef} className={`flex flex-col justify-center space-y-6 scroll-animate scroll-fade-right ${socialAnimation.isVisible ? 'visible' : ''}`}>
            {content.contact.social.map((social, index) => <a key={index} href={social.url} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-4 p-4 bg-[#1E1E1E] rounded-lg hover:bg-[#2A2A2A] transition-all duration-300 group">
                <div className="text-[#0055FF] group-hover:text-[#0A66C2] transition-colors">
                  {getIcon(social.icon)}
                </div>
                <span className="text-white font-medium group-hover:text-[#0055FF] transition-colors">
                  {social.name}
                </span>
              </a>)}
          </div>
        </div>
      </div>
    </section>;
}