import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { MapPin, Users, Award } from 'lucide-react';

const About = () => {
  return (
    <section id="sobre" className="py-16 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <div className="aspect-w-4 aspect-h-3 rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://customer-assets.emergentagent.com/job_clone-customize-1/artifacts/001uwaim_ec677cf1-028c-446c-9c7c-ca14a2ca5539.jpeg"
                alt="Vitor - Guia de Turismo" 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6">
              <Card className="bg-white shadow-lg border-0">
                <CardContent className="p-6 text-center">
                  <div className="flex items-center gap-2 mb-2">
                    <Award className="h-5 w-5 text-cyan-500" />
                    <span className="text-sm font-semibold text-cyan-600">Empresa Certificada</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-600">Maceió & Região</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Content */}
          <div>
            <div className="mb-6">
              <Badge variant="outline" className="bg-cyan-50 border-cyan-200 text-cyan-700 mb-4">
                Nossa Empresa
              </Badge>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Sua experiência em Maceió começa aqui
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                A <strong>Vem com Vitor</strong> é uma empresa especializada em proporcionar as melhores 
                experiências turísticas em Maceió e região. Com anos de atuação no mercado, 
                conhecemos cada cantinho especial de Alagoas e trabalhamos com guias credenciados 
                para garantir passeios únicos e inesquecíveis. Nosso compromisso é oferecer o melhor 
                atendimento e a tradicional hospitalidade alagoana.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="w-12 h-12 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <MapPin className="h-6 w-6 text-cyan-600" />
                </div>
                <div className="text-2xl font-bold text-gray-900">5+</div>
                <div className="text-sm text-gray-600">Anos</div>
                <div className="text-xs text-gray-500">Experiência</div>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Users className="h-6 w-6 text-cyan-600" />
                </div>
                <div className="text-2xl font-bold text-gray-900">1000+</div>
                <div className="text-sm text-gray-600">Clientes</div>
                <div className="text-xs text-gray-500">Satisfeitos</div>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Award className="h-6 w-6 text-cyan-600" />
                </div>
                <div className="text-2xl font-bold text-gray-900">100%</div>
                <div className="text-sm text-gray-600">Profissional</div>
                <div className="text-xs text-gray-500"></div>
              </div>
            </div>

            {/* CTA */}
            <div className="bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold mb-1">Pronto para sua aventura?</h3>
                  <p className="text-cyan-100 text-sm">Entre em contato pelo WhatsApp</p>
                </div>
                <div className="text-right">
                  <div className="text-sm text-cyan-100 mb-1">Instagram</div>
                  <div className="font-semibold">@vemcomvitor_</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;