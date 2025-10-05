import React from 'react';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Check, MessageCircle, Clock, Users } from 'lucide-react';
import { mockData } from '../data/mock';

export const Combos = () => {
  const handleReservar = (combo) => {
    // Mensagem específica para cada combo
    const message = `Olá! Tenho interesse no ${combo.title.toUpperCase()} - ${combo.days} dias por R$ ${combo.price} por pessoa`;
    const url = `https://wa.me/message/UUE3NEY4HHDRE1?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="combos" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge className="bg-gradient-to-r from-cyan-100 to-cyan-200 text-cyan-700 hover:from-cyan-200 hover:to-cyan-300 mb-4">
            Pacotes Especiais
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Combos 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-yellow-500"> Exclusivos</span>
          </h2>
          <p className="text-lg text-gray-600">
            Escolha o pacote ideal para sua estadia em Maceió. Todos incluem transporte, 
            guia credenciado e os melhores destinos da região.
          </p>
        </div>

        {/* Combos Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockData.combos.map((combo, index) => (
            <Card 
              key={combo.id} 
              className={`relative overflow-hidden border-none shadow-xl transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 ${
                index === 1 ? 'ring-2 ring-cyan-500 scale-105' : ''
              }`}
            >
              {/* Popular Badge */}
              {index === 1 && (
                <div className="absolute top-4 right-4 z-10">
                  <Badge className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-yellow-900 font-semibold">
                    Mais Popular
                  </Badge>
                </div>
              )}

              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={combo.image}
                  alt={combo.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                
                {/* Days Badge */}
                <div className="absolute bottom-4 left-4">
                  <div className="bg-white/20 backdrop-blur-sm rounded-full px-3 py-1 flex items-center space-x-2">
                    <Clock size={16} className="text-white" />
                    <span className="text-white font-medium">{combo.days} dias</span>
                  </div>
                </div>
              </div>

              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold text-gray-900">{combo.title}</h3>
                  <div className="text-right">
                    <div className="text-sm text-gray-500">a partir de</div>
                    <div className="text-2xl font-bold text-cyan-600">
                      R$ {combo.price}
                      <span className="text-sm text-gray-500 font-normal">/pessoa</span>
                    </div>
                  </div>
                </div>
                <p className="text-gray-600">{combo.description}</p>
              </CardHeader>

              <CardContent className="py-0">
                <div className="space-y-3">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Users size={16} />
                    <span>Grupo mínimo: 2 pessoas</span>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="text-sm font-semibold text-gray-900">Inclusos:</div>
                    {combo.includes.map((item, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <Check size={16} className="text-green-500 flex-shrink-0" />
                        <span className="text-sm text-gray-600">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>

              <CardFooter className="pt-6">
                <Button
                  onClick={() => handleReservar(combo)}
                  className={`w-full ${
                    index === 1 
                      ? 'bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700' 
                      : 'bg-gradient-to-r from-gray-700 to-gray-800 hover:from-gray-800 hover:to-gray-900'
                  } text-white font-semibold py-3 rounded-xl transition-all duration-300`}
                >
                  <MessageCircle size={18} className="mr-2" />
                  Reservar no WhatsApp
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-cyan-50 to-yellow-50 rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Precisa de algo personalizado?
            </h3>
            <p className="text-gray-600 mb-6">
              Criamos roteiros únicos de acordo com suas preferências e tempo disponível.
            </p>
            <Button
              onClick={() => window.open(mockData.company.whatsapp, '_blank')}
              variant="outline"
              className="border-2 border-cyan-500 text-cyan-600 hover:bg-cyan-500 hover:text-white"
            >
              <MessageCircle size={18} className="mr-2" />
              Solicitar Orçamento
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};