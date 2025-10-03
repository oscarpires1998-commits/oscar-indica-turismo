import React from 'react';
import { Button } from './ui/button';
import { MessageCircle, Instagram, MapPin, Mail, Phone } from 'lucide-react';
import { mockData } from '../data/mock';

export const Footer = () => {
  return (
    <footer id="contato" className="bg-gradient-to-br from-gray-900 to-black text-white">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid lg:grid-cols-4 gap-12">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <img 
                  src={mockData.company.logo} 
                  alt={mockData.company.name}
                  className="h-12 w-auto"
                />
                <div>
                  <div className="text-xl font-bold">{mockData.company.name}</div>
                  <div className="text-gray-400 text-sm">Sua experiência em Maceió</div>
                </div>
              </div>
              
              <p className="text-gray-300 leading-relaxed mb-6 max-w-md">
                Descubra as maravilhas de Maceió com uma empresa que conhece cada cantinho especial da região. 
                Experiências únicas, segurança garantida e momentos inesquecíveis com guias profissionais.
              </p>
              
              <div className="flex items-center space-x-4">
                <Button
                  size="sm"
                  onClick={() => window.open(mockData.company.whatsapp, '_blank')}
                  className="bg-green-500 hover:bg-green-600 text-white"
                >
                  <MessageCircle size={16} className="mr-2" />
                  WhatsApp
                </Button>
                
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => window.open(`https://instagram.com/${mockData.company.instagram.replace('@', '')}`, '_blank')}
                  className="border-gray-600 text-gray-300 hover:bg-gray-800 hover:text-white"
                >
                  <Instagram size={16} className="mr-2" />
                  Instagram
                </Button>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold mb-6">Navegação</h3>
              <ul className="space-y-3">
                {[
                  { label: 'Início', href: '#inicio' },
                  { label: 'Sobre', href: '#sobre' },
                  { label: 'Combos', href: '#combos' },
                  { label: 'Passeios', href: '#passeios' },
                  { label: 'Galeria', href: '#galeria' },
                  { label: 'FAQ', href: '#faq' }
                ].map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => {
                        const element = document.querySelector(link.href);
                        if (element) {
                          element.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      className="text-gray-300 hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-lg font-semibold mb-6">Contato</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <MessageCircle className="text-green-400 mt-1" size={20} />
                  <div>
                    <div className="font-medium">WhatsApp</div>
                    <div className="text-gray-400 text-sm">{mockData.company.phone}</div>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <Instagram className="text-purple-400 mt-1" size={20} />
                  <div>
                    <div className="font-medium">Instagram</div>
                    <div className="text-gray-400 text-sm">{mockData.company.instagram}</div>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <MapPin className="text-cyan-400 mt-1" size={20} />
                  <div>
                    <div className="font-medium">Localização</div>
                    <div className="text-gray-400 text-sm">Maceió, Alagoas</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Disclaimer Section */}
        <div className="border-t border-gray-800 py-8">
          <div className="bg-gradient-to-r from-yellow-900/20 to-orange-900/20 rounded-xl p-6 border border-yellow-700/30">
            <div className="flex items-start space-x-3">
              <div className="bg-yellow-500/20 p-2 rounded-lg mt-1">
                <svg className="w-5 h-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              <div>
                <h4 className="font-semibold text-yellow-300 mb-2">Informações Importantes</h4>
                <p className="text-gray-300 text-sm leading-relaxed">
                  <strong>Valores podem variar</strong> conforme temporada e disponibilidade. 
                  <strong>Consulte condições climáticas e de maré</strong> antes de confirmar o passeio. 
                  Todos os preços estão sujeitos a alteração sem aviso prévio. 
                  Cancelamentos por condições adversas serão reagendados sem custo adicional.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © 2025 {mockData.company.name}. Todos os direitos reservados.
            </div>
            
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span>Online agora</span>
              </div>
              <div>Guia certificado</div>
              <div>Maceió, AL</div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};