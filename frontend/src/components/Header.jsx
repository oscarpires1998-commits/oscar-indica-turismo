import React, { useState } from 'react';
import { Button } from './ui/button';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const whatsappUrl = "https://wa.me/5511987955663?text=Olá!%20Gostaria%20de%20informações%20sobre%20os%20passeios%20em%20Maceió";

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="text-2xl font-bold text-gray-900">
              <span className="text-cyan-500">🌊</span> Vem com Vitor
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <button onClick={() => scrollToSection('inicio')} className="text-gray-700 hover:text-cyan-600 px-3 py-2 text-sm font-medium transition-colors">
                Início
              </button>
              <button onClick={() => scrollToSection('sobre')} className="text-gray-700 hover:text-cyan-600 px-3 py-2 text-sm font-medium transition-colors">
                Sobre
              </button>
              <button onClick={() => scrollToSection('combos')} className="text-gray-700 hover:text-cyan-600 px-3 py-2 text-sm font-medium transition-colors">
                Combos
              </button>
              <button onClick={() => scrollToSection('passeios')} className="text-gray-700 hover:text-cyan-600 px-3 py-2 text-sm font-medium transition-colors">
                Passeios
              </button>
              <button onClick={() => scrollToSection('diferenciais')} className="text-gray-700 hover:text-cyan-600 px-3 py-2 text-sm font-medium transition-colors">
                Diferenciais
              </button>
              <button onClick={() => scrollToSection('galeria')} className="text-gray-700 hover:text-cyan-600 px-3 py-2 text-sm font-medium transition-colors">
                Galeria
              </button>
              <button onClick={() => scrollToSection('faq')} className="text-gray-700 hover:text-cyan-600 px-3 py-2 text-sm font-medium transition-colors">
                FAQ
              </button>
              <button onClick={() => scrollToSection('contato')} className="text-gray-700 hover:text-cyan-600 px-3 py-2 text-sm font-medium transition-colors">
                Contato
              </button>
            </div>
          </div>

          {/* WhatsApp Button */}
          <div className="hidden md:block">
            <Button 
              onClick={() => window.open(whatsappUrl, '_blank')}
              className="bg-green-500 hover:bg-green-600 text-white font-medium px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
            >
              <div className="w-4 h-4 flex items-center justify-center">
                <img 
                  src="https://customer-assets.emergentagent.com/job_clone-customize-1/artifacts/jmxet54z_IMG_6657.jpeg" 
                  alt="WhatsApp" 
                  className="w-full h-full object-contain filter brightness-0 invert"
                />
              </div>
              WhatsApp
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-cyan-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-cyan-500"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              <button onClick={() => scrollToSection('inicio')} className="text-gray-700 hover:text-cyan-600 block px-3 py-2 text-base font-medium w-full text-left">
                Início
              </button>
              <button onClick={() => scrollToSection('sobre')} className="text-gray-700 hover:text-cyan-600 block px-3 py-2 text-base font-medium w-full text-left">
                Sobre
              </button>
              <button onClick={() => scrollToSection('combos')} className="text-gray-700 hover:text-cyan-600 block px-3 py-2 text-base font-medium w-full text-left">
                Combos
              </button>
              <button onClick={() => scrollToSection('passeios')} className="text-gray-700 hover:text-cyan-600 block px-3 py-2 text-base font-medium w-full text-left">
                Passeios
              </button>
              <button onClick={() => scrollToSection('diferenciais')} className="text-gray-700 hover:text-cyan-600 block px-3 py-2 text-base font-medium w-full text-left">
                Diferenciais
              </button>
              <button onClick={() => scrollToSection('galeria')} className="text-gray-700 hover:text-cyan-600 block px-3 py-2 text-base font-medium w-full text-left">
                Galeria
              </button>
              <button onClick={() => scrollToSection('faq')} className="text-gray-700 hover:text-cyan-600 block px-3 py-2 text-base font-medium w-full text-left">
                FAQ
              </button>
              <button onClick={() => scrollToSection('contato')} className="text-gray-700 hover:text-cyan-600 block px-3 py-2 text-base font-medium w-full text-left">
                Contato
              </button>
              <div className="px-3 py-2">
                <Button 
                  onClick={() => window.open(whatsappUrl, '_blank')}
                  className="bg-green-500 hover:bg-green-600 text-white font-medium px-4 py-2 rounded-lg w-full flex items-center justify-center gap-2"
                >
                  <div className="w-4 h-4 flex items-center justify-center">
                    <img 
                      src="https://customer-assets.emergentagent.com/job_clone-customize-1/artifacts/jmxet54z_IMG_6657.jpeg" 
                      alt="WhatsApp" 
                      className="w-full h-full object-contain filter brightness-0 invert"
                    />
                  </div>
                  WhatsApp
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;