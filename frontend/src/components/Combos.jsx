import React from 'react';
import { Card, CardContent, CardHeader } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Check, Users } from 'lucide-react';
import { combos } from '../data/mockData';

const Combos = () => {
  const generateWhatsAppUrl = (combo) => {
    const message = `Olá! Tenho interesse no ${combo.title.toUpperCase()} - ${combo.duration} por R$ ${combo.price} por pessoa`;
    return `https://wa.me/5511987955663?text=${encodeURIComponent(message)}`;
  };

  const scrollToContact = () => {
    const element = document.getElementById('contato');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="combos" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge variant="outline" className="bg-cyan-50 border-cyan-200 text-cyan-700 mb-4">
            Pacotes Especiais
          </Badge>
          <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">
            Combos <span className="text-cyan-600">Exclusivos</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Escolha o pacote ideal para sua estadia em Maceió. Todos incluem transporte, 
            guia credenciado e os melhores destinos da região.
          </p>
        </div>

        {/* Combos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {combos.map((combo) => (
            <Card 
              key={combo.id} 
              className={`relative overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 ${
                combo.popular ? 'border-2 border-cyan-400 shadow-xl' : 'border border-gray-200'
              }`}
            >
              {combo.popular && (
                <div className="absolute top-4 right-4 z-10">
                  <Badge className="bg-cyan-500 text-white font-semibold">
                    Mais Popular
                  </Badge>
                </div>
              )}
              
              {/* Image */}
              <div className="aspect-w-16 aspect-h-10 overflow-hidden">
                <img 
                  src={combo.image} 
                  alt={combo.title}
                  className="w-full h-48 object-cover"
                />
              </div>

              <CardHeader className="pb-4">
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="outline" className="text-xs">
                    {combo.duration}
                  </Badge>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">{combo.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{combo.subtitle}</p>
                
                {/* Price */}
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-sm text-gray-500">a partir de</span>
                </div>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-3xl font-bold text-cyan-600">R$ {combo.price}</span>
                  <span className="text-gray-500">/pessoa</span>
                </div>

                {/* Group Info */}
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                  <Users className="h-4 w-4" />
                  <span>Grupo mínimo: {combo.minGroup} pessoas</span>
                </div>
              </CardHeader>

              <CardContent className="pt-0">
                {/* Includes */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Inclusos:</h4>
                  <ul className="space-y-2">
                    {combo.includes.map((item, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <Check className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-600">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <Button 
                  onClick={() => window.open(generateWhatsAppUrl(combo), '_blank')}
                  className={`w-full font-semibold py-3 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 ${
                    combo.popular 
                      ? 'bg-cyan-500 hover:bg-cyan-600 text-white' 
                      : 'bg-gray-800 hover:bg-gray-900 text-white'
                  }`}
                >
                  <div className="w-4 h-4 flex items-center justify-center">
                    <img 
                      src="https://customer-assets.emergentagent.com/job_clone-customize-1/artifacts/jmxet54z_IMG_6657.jpeg" 
                      alt="WhatsApp" 
                      className="w-full h-full object-contain filter brightness-0 invert"
                    />
                  </div>
                  Reservar no WhatsApp
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Custom Package CTA */}
        <div className="bg-gradient-to-r from-gray-50 to-cyan-50 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">
            Precisa de algo personalizado?
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Criamos roteiros únicos de acordo com suas preferências e tempo disponível.
          </p>
          <Button 
            onClick={scrollToContact}
            variant="outline" 
            className="border-cyan-500 text-cyan-600 hover:bg-cyan-500 hover:text-white font-medium px-8 py-3 rounded-lg"
          >
            Solicitar Orçamento
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Combos;