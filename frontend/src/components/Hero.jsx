import React from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

const Hero = () => {
  const whatsappUrl = "https://wa.me/5511987955663?text=Olá!%20Gostaria%20de%20informações%20sobre%20os%20passeios%20em%20Maceió";

  const scrollToCombos = () => {
    const element = document.getElementById('combos');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url('https://customer-assets.emergentagent.com/job_clone-customize-1/artifacts/koc4bjoa_dc05bfed-b79e-4822-b7ea-d9e2156c4251.jpeg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        {/* Badge */}
        <div className="mb-6">
          <Badge variant="outline" className="bg-white/20 border-white/30 text-white px-4 py-2 text-sm font-medium">
            ⭐ Empresa de Turismo em Maceió
          </Badge>
        </div>

        {/* Main Title */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
          Viva Maceió com a{' '}
          <span className="text-cyan-300">Vem com Vitor</span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl mb-8 text-gray-200 font-light max-w-2xl mx-auto">
          Passeios exclusivos com guias credenciados e suporte total
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button 
            onClick={scrollToCombos}
            className="bg-cyan-500 hover:bg-cyan-600 text-white font-medium px-8 py-3 rounded-lg text-lg transition-all duration-300 transform hover:scale-105"
          >
            Ver Combos
          </Button>
          <Button 
            onClick={() => window.open(whatsappUrl, '_blank')}
            variant="outline" 
            className="border-white text-white hover:bg-white hover:text-gray-900 font-medium px-8 py-3 rounded-lg text-lg transition-all duration-300 flex items-center gap-2"
          >
            <div className="w-5 h-5 flex items-center justify-center">
              <img 
                src="https://customer-assets.emergentagent.com/job_clone-customize-1/artifacts/r8dwhbxp_IMG_6657.jpeg" 
                alt="WhatsApp" 
                className="w-full h-full object-contain"
              />
            </div>
            Fale no WhatsApp
          </Button>
        </div>

        {/* Features */}
        <div className="flex flex-wrap justify-center gap-6 text-sm md:text-base">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-green-400 rounded-full"></span>
            <span>Disponível agora</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-yellow-400 rounded-full"></span>
            <span>Guias certificados</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-cyan-400 rounded-full"></span>
            <span>Transporte incluso</span>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;