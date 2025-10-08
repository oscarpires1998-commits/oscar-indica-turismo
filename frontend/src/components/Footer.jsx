import React from 'react';
import { Button } from './ui/button';
import { Separator } from './ui/separator';
import { 
  MessageCircle, 
  Instagram, 
  Music, 
  Star, 
  Shield, 
  Truck, 
  DollarSign,
  Clock
} from 'lucide-react';

const Footer = () => {
  const whatsappUrl = "https://wa.me/5511987955663?text=Olá!%20Gostaria%20de%20fazer%20uma%20reserva%20e%20conhecer%20os%20pacotes%20disponíveis";
  const instagramUrl = "https://instagram.com/vemcomvitor_";
  const tiktokUrl = "https://tiktok.com/@vemcomvitor";

  return (
    <footer id="contato" className="bg-gray-900 text-white">
      {/* Main CTA Section */}
      <div className="bg-gradient-to-r from-cyan-600 to-blue-700 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Sua viagem dos sonhos começa aqui!
          </h2>
          <p className="text-xl text-cyan-100 mb-8 max-w-2xl mx-auto">
            Não perca tempo! Entre em contato agora e reserve sua experiência única 
            em Maceió com o melhor guia da cidade.
          </p>
          <Button 
            onClick={() => window.open(whatsappUrl, '_blank')}
            size="lg"
            className="bg-green-500 hover:bg-green-600 text-white font-bold px-8 py-4 rounded-xl text-lg transform hover:scale-105 transition-all duration-200 flex items-center gap-2"
          >
            <div className="w-6 h-6 flex items-center justify-center">
              <img 
                src="https://customer-assets.emergentagent.com/job_clone-customize-1/artifacts/cf748vzp_IMG_6656.png" 
                alt="WhatsApp" 
                className="w-full h-full object-contain filter brightness-0 invert"
              />
            </div>
            Reservar Agora no WhatsApp
          </Button>
          
          {/* Social Links */}
          <div className="flex justify-center gap-4 mt-6">
            <Button 
              onClick={() => window.open(instagramUrl, '_blank')}
              variant="ghost"
              className="text-cyan-100 hover:text-white hover:bg-white/20 font-medium flex items-center gap-2"
            >
              <div className="w-5 h-5 flex items-center justify-center">
                <img 
                  src="https://customer-assets.emergentagent.com/job_clone-customize-1/artifacts/5aon8aa8_IMG_6654.jpeg" 
                  alt="Instagram" 
                  className="w-full h-full object-contain"
                />
              </div>
              Instagram
            </Button>
            <Button 
              onClick={() => window.open(tiktokUrl, '_blank')}
              variant="ghost"
              className="text-cyan-100 hover:text-white hover:bg-white/20 font-medium flex items-center gap-2"
            >
              <div className="w-5 h-5 flex items-center justify-center">
                <img 
                  src="https://customer-assets.emergentagent.com/job_clone-customize-1/artifacts/2hvq73yr_IMG_6655.jpeg" 
                  alt="TikTok" 
                  className="w-full h-full object-contain"
                />
              </div>
              TikTok
            </Button>
          </div>
        </div>
      </div>

      {/* Footer Content */}
      <div className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Company Info */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl">🌊</span>
                <h3 className="text-2xl font-bold">Vem com Vitor</h3>
              </div>
              <p className="text-gray-300 mb-6 leading-relaxed max-w-md">
                Especializada em proporcionar as melhores experiências turísticas em Maceió e região. 
                Sua aventura inesquecível em Alagoas começa aqui!
              </p>
              
              {/* Social Links */}
              <div className="flex gap-4">
                <Button 
                  onClick={() => window.open(whatsappUrl, '_blank')}
                  variant="outline"
                  size="icon"
                  className="border-green-500 hover:bg-green-500 p-2"
                  title="WhatsApp"
                >
                  <img 
                    src="https://customer-assets.emergentagent.com/job_clone-customize-1/artifacts/jmxet54z_IMG_6657.jpeg" 
                    alt="WhatsApp" 
                    className="w-full h-full object-contain"
                  />
                </Button>
                <Button 
                  onClick={() => window.open(instagramUrl, '_blank')}
                  variant="outline"
                  size="icon"
                  className="border-pink-500 hover:bg-pink-500 p-2"
                  title="Instagram"
                >
                  <img 
                    src="https://customer-assets.emergentagent.com/job_clone-customize-1/artifacts/5aon8aa8_IMG_6654.jpeg" 
                    alt="Instagram" 
                    className="w-full h-full object-contain"
                  />
                </Button>
                <Button 
                  onClick={() => window.open(tiktokUrl, '_blank')}
                  variant="outline"
                  size="icon"
                  className="border-gray-500 hover:bg-gray-500 p-2"
                  title="TikTok"
                >
                  <img 
                    src="https://customer-assets.emergentagent.com/job_clone-customize-1/artifacts/2hvq73yr_IMG_6655.jpeg" 
                    alt="TikTok" 
                    className="w-full h-full object-contain"
                  />
                </Button>
              </div>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-semibold mb-4 text-cyan-400">Contato</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 flex items-center justify-center">
                    <img 
                      src="https://customer-assets.emergentagent.com/job_clone-customize-1/artifacts/jmxet54z_IMG_6657.jpeg" 
                      alt="WhatsApp" 
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <div className="font-medium">WhatsApp</div>
                    <div className="text-sm text-gray-400">Resposta rápida e atendimento personalizado</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 flex items-center justify-center">
                    <img 
                      src="https://customer-assets.emergentagent.com/job_clone-customize-1/artifacts/2gouaw7n_IMG_6658.jpeg" 
                      alt="Instagram" 
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <div className="font-medium">Instagram</div>
                    <div className="text-sm text-gray-400">@vemcomvitor_</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 flex items-center justify-center">
                    <img 
                      src="https://customer-assets.emergentagent.com/job_clone-customize-1/artifacts/2hvq73yr_IMG_6655.jpeg" 
                      alt="TikTok" 
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <div className="font-medium">TikTok</div>
                    <div className="text-sm text-gray-400">@vemcomvitor</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Features */}
            <div>
              <h4 className="text-lg font-semibold mb-4 text-cyan-400">Qualidade</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Clock className="h-4 w-4 text-cyan-400" />
                  <span className="text-sm">Disponível 24/7</span>
                </div>
                <div className="flex items-center gap-3">
                  <Shield className="h-4 w-4 text-cyan-400" />
                  <span className="text-sm">Empresa certificada</span>
                </div>
                <div className="flex items-center gap-3">
                  <Truck className="h-4 w-4 text-cyan-400" />
                  <span className="text-sm">Transporte incluso</span>
                </div>
                <div className="flex items-center gap-3">
                  <DollarSign className="h-4 w-4 text-cyan-400" />
                  <span className="text-sm">Sem taxas ocultas</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Separator className="bg-gray-800" />

      {/* Bottom Footer */}
      <div className="py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-gray-400">
              © 2024 Vem com Vitor. Todos os direitos reservados.
            </div>
            <div className="flex items-center gap-4">
              <a 
                href="https://app.emergent.sh/?utm_source=emergent-badge" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs text-gray-500 hover:text-gray-400 transition-colors"
              >
                <img 
                  src="https://avatars.githubusercontent.com/in/1201222?s=120&u=2686cf91179bbafbc7a71bfbc43004cf9ae1acea&v=4" 
                  alt="Made with Emergent" 
                  className="w-4 h-4 rounded"
                />
                Made with Emergent
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;