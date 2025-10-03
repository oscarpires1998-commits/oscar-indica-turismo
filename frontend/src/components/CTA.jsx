import React from 'react';
import { Button } from './ui/button';
import { MessageCircle, Phone, Instagram, Star } from 'lucide-react';
import { mockData } from '../data/mock';

export const CTA = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-cyan-600 via-cyan-700 to-blue-800 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-50"
           style={{
             backgroundImage: "url('data:image/svg+xml,%3Csvg width=\"60\" height=\"60\" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"none\" fill-rule=\"evenodd\"%3E%3Cg fill=\"%23ffffff\" fill-opacity=\"0.1\"%3E%3Ccircle cx=\"30\" cy=\"30\" r=\"2\"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')"
           }}></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Stars */}
          <div className="flex items-center justify-center space-x-1 mb-6">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="text-yellow-400 fill-current" size={24} />
            ))}
          </div>

          {/* Main Title */}
          <h2 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
            Sua viagem dos sonhos 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-500"> começa aqui!</span>
          </h2>

          {/* Subtitle */}
          <p className="text-xl lg:text-2xl text-cyan-100 mb-12 max-w-2xl mx-auto leading-relaxed">
            Não perca tempo! Entre em contato agora e reserve sua experiência única em Maceió com o melhor guia da cidade.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col items-center justify-center space-y-6 mb-12">
            {/* WhatsApp Button - Principal */}
            <Button
              size="lg"
              onClick={() => window.open(mockData.company.whatsapp, '_blank')}
              className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-8 py-4 text-lg font-semibold rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105"
            >
              <MessageCircle size={24} className="mr-3" />
              Reservar Agora no WhatsApp
            </Button>
            
            {/* Social Media Buttons */}
            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Button
                size="lg"
                variant="outline"
                onClick={() => window.open(`https://instagram.com/${mockData.company.instagram.replace('@', '')}`, '_blank')}
                className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-6 py-3 font-semibold rounded-full backdrop-blur-sm bg-white/10 transition-all duration-300"
              >
                <Instagram size={18} className="mr-2" />
                Instagram
              </Button>
              
              <Button
                size="lg"
                variant="outline"
                onClick={() => window.open(mockData.company.tiktok_url, '_blank')}
                className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-6 py-3 font-semibold rounded-full backdrop-blur-sm bg-white/10 transition-all duration-300"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="mr-2">
                  <path d="M19.321 5.562a5.124 5.124 0 0 1-.443-.258 6.228 6.228 0 0 1-1.137-.966c-.849-.849-1.204-1.924-1.204-2.338C16.537 1.647 16.183 1 15.659 1H12.8v13.365c0 .588-.24 1.117-.628 1.505a2.18 2.18 0 0 1-1.543.64c-1.204 0-2.18-.976-2.18-2.18 0-1.204.976-2.18 2.18-2.18.24 0 .471.049.684.137V9.756a4.728 4.728 0 0 0-.684-.049C6.585 9.707 4 12.293 4 15.636S6.585 21.565 9.929 21.565s5.929-2.586 5.929-5.929V9.317c1.018.628 2.225 1.018 3.543 1.018V7.478c-.849 0-1.647-.24-2.286-.684-.628-.434-1.137-1.018-1.446-1.732-.24-.573-.347-1.204-.348-1.5z"/>
                </svg>
                TikTok
              </Button>
            </div>
          </div>

          {/* Contact Info */}
          <div className="grid md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <MessageCircle className="text-green-400 mx-auto mb-4" size={32} />
              <h3 className="font-semibold text-lg mb-2">WhatsApp</h3>
              <p className="text-cyan-100 text-sm">Resposta rápida e atendimento personalizado</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <Instagram className="text-purple-400 mx-auto mb-4" size={32} />
              <h3 className="font-semibold text-lg mb-2">Instagram</h3>
              <p className="text-cyan-100 text-sm">{mockData.company.instagram}</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <Star className="text-yellow-400 mx-auto mb-4" size={32} />
              <h3 className="font-semibold text-lg mb-2">Qualidade</h3>
              <p className="text-cyan-100 text-sm">Excelência em turismo</p>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap items-center justify-center space-x-4 mt-12 text-sm text-cyan-200">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span>Disponível 24/7</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
              <span>Empresa certificada</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
              <span>Transporte incluso</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
              <span>Sem taxas ocultas</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};