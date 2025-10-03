import React, { useState } from 'react';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { Menu, MessageCircle } from 'lucide-react';
import { mockData } from '../data/mock';

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { label: 'Início', href: '#inicio' },
    { label: 'Sobre', href: '#sobre' },
    { label: 'Combos', href: '#combos' },
    { label: 'Passeios', href: '#passeios' },
    { label: 'Diferenciais', href: '#diferenciais' },
    { label: 'Galeria', href: '#galeria' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contato', href: '#contato' }
  ];

  const scrollToSection = (href) => {
    // Adicionar delay para garantir que o menu feche primeiro
    setIsOpen(false);
    
    setTimeout(() => {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 300);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b shadow-sm">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <img 
              src={mockData.company.logo} 
              alt={mockData.company.name}
              className="h-10 w-auto"
            />
          </div>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center space-x-8">
            {menuItems.map((item) => (
              <button
                key={item.label}
                onClick={() => scrollToSection(item.href)}
                className="text-gray-700 hover:text-cyan-600 font-medium transition-colors duration-200"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* WhatsApp Button */}
          <div className="flex items-center space-x-4">
            <Button
              onClick={() => window.open(mockData.company.whatsapp, '_blank')}
              className="hidden md:flex items-center space-x-2 bg-green-500 hover:bg-green-600 text-white"
            >
              <MessageCircle size={18} />
              <span>WhatsApp</span>
            </Button>

            {/* Mobile Menu */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="lg:hidden">
                  <Menu size={24} />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <div className="flex flex-col space-y-4 mt-8">
                  <img 
                    src={mockData.company.logo} 
                    alt={mockData.company.name}
                    className="h-12 w-auto mb-6"
                  />
                  {menuItems.map((item) => (
                    <button
                      key={item.label}
                      onClick={() => scrollToSection(item.href)}
                      className="text-left text-lg font-medium text-gray-700 hover:text-cyan-600 py-2"
                    >
                      {item.label}
                    </button>
                  ))}
                  <Button
                    onClick={() => window.open(mockData.company.whatsapp, '_blank')}
                    className="flex items-center space-x-2 bg-green-500 hover:bg-green-600 text-white mt-6"
                  >
                    <MessageCircle size={18} />
                    <span>Fale no WhatsApp</span>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Fixed WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => window.open(mockData.company.whatsapp, '_blank')}
          size="lg"
          className="w-14 h-14 rounded-full bg-green-500 hover:bg-green-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 animate-pulse"
        >
          <MessageCircle size={24} />
        </Button>
      </div>
    </>
  );
};