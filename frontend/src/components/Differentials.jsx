import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { MapPin, Award, Headphones, Star, Clock, Shield } from 'lucide-react';
import { mockData } from '../data/mock';

const iconMap = {
  MapPin,
  Award,
  Headphones
};

export const Differentials = () => {
  const additionalFeatures = [
    {
      icon: Star,
      title: "Experiência Personalizada",
      description: "Adaptamos cada passeio ao seu perfil e preferências"
    },
    {
      icon: Clock,
      title: "Horários Flexíveis",
      description: "Respeitamos seu tempo e oferecemos horários convenientes"
    },
    {
      icon: Shield,
      title: "Segurança Garantida",
      description: "Veículos seguros e roteiros testados para sua tranquilidade"
    }
  ];

  return (
    <section id="diferenciais" className="py-20 bg-gradient-to-br from-cyan-50 to-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge className="bg-gradient-to-r from-green-100 to-green-200 text-green-700 hover:from-green-200 hover:to-green-300 mb-4">
            Nossos Diferenciais
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Por que escolher a 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-cyan-600"> Oscar Indica?</span>
          </h2>
          <p className="text-lg text-gray-600">
            Mais do que passeios, oferecemos experiências completas com todo o suporte 
            que você precisa para aproveitar Maceió sem preocupações.
          </p>
        </div>

        {/* Main Differentials */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {mockData.differentials.map((differential, index) => {
            const IconComponent = iconMap[differential.icon];
            return (
              <Card key={index} className="border-none shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 bg-gradient-to-br from-white to-gray-50">
                <CardContent className="p-8 text-center">
                  <div className="bg-gradient-to-r from-cyan-500 to-cyan-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <IconComponent className="text-white" size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    {differential.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {differential.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Additional Features */}
        <div className="grid md:grid-cols-3 gap-8">
          {additionalFeatures.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <Card key={index} className="border border-gray-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                      <IconComponent className="text-white" size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">
                        {feature.title}
                      </h4>
                      <p className="text-gray-600 text-sm">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Trust Section */}
        <div className="mt-16">
          <Card className="bg-gradient-to-r from-cyan-600 to-cyan-700 border-none text-white overflow-hidden relative">
            <div className="absolute inset-0 opacity-30"
                 style={{
                   backgroundImage: "url('data:image/svg+xml,%3Csvg width=\"60\" height=\"60\" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"none\" fill-rule=\"evenodd\"%3E%3Cg fill=\"%23ffffff\" fill-opacity=\"0.05\"%3E%3Ccircle cx=\"30\" cy=\"30\" r=\"3\"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')"
                 }}></div>
            <CardContent className="p-8 lg:p-12 relative z-10">
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-3xl font-bold mb-4">
                    Confie na nossa experiência
                  </h3>
                  <p className="text-cyan-100 text-lg leading-relaxed mb-6">
                    Anos de experiência nos permitiram criar roteiros únicos e oferecer 
                    o melhor de Maceió com total segurança e conforto.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <div className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
                      <span className="font-semibold">5+ Anos de Experiência</span>
                    </div>
                    <div className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
                      <span className="font-semibold">1000+ Clientes Satisfeitos</span>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold">100%</div>
                    <div className="text-cyan-200 text-sm">Satisfação</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold">24/7</div>
                    <div className="text-cyan-200 text-sm">Suporte</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold">5★</div>
                    <div className="text-cyan-200 text-sm">Avaliação</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold">0</div>
                    <div className="text-cyan-200 text-sm">Problemas</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};