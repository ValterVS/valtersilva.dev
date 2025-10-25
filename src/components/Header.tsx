import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { content } from '../content';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const handleNavClick = (href: string) => {
    setIsMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth'
      });
    }
  };
  return <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-[#0A0A0A]/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <a href="#home" onClick={e => {
          e.preventDefault();
          handleNavClick('#home');
        }} className="text-xl font-bold text-white hover:text-[#0055FF] transition-colors">
            {content.header.logo}
          </a>
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {content.header.navigation.map(item => <a key={item.label} href={item.href} onClick={e => {
            e.preventDefault();
            handleNavClick(item.href);
          }} className="text-[#E0E0E0] hover:text-[#0055FF] transition-colors font-medium">
                {item.label}
              </a>)}
          </nav>
          {/* Mobile Menu Button */}
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-white hover:text-[#0055FF] transition-colors">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        {/* Mobile Navigation */}
        {isMenuOpen && <nav className="md:hidden py-4 space-y-3 bg-[#1E1E1E]/95 backdrop-blur-sm rounded-lg mt-2 px-4">
            {content.header.navigation.map(item => <a key={item.label} href={item.href} onClick={e => {
          e.preventDefault();
          handleNavClick(item.href);
        }} className="block text-[#E0E0E0] hover:text-[#0055FF] transition-colors font-medium py-2">
                {item.label}
              </a>)}
          </nav>}
      </div>
    </header>;
}