import React, { useState } from 'react';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { MessageCircle, Clock, MapPin, Info } from 'lucide-react';
import { mockData } from '../data/mock';

export const Tours = () => {
  const [activeTab, setActiveTab] = useState('mar');

  const handleQueroEsse = (tour) => {
    // Link direto para o chat com mensagem específica
    const message = `Olá! Tenho interesse no passeio ${tour.name} - R$ ${tour.price}`;
    const encodedMessage = encodeURIComponent(message);
    
    // Tentar diferentes formatos para WhatsApp Business
    const businessLink = `https://wa.me/message/UUE3NEY4HHDRE1`;
    const linkWithMessage = `https://wa.me/5511978771080?text=${encodedMessage}`;
    
    // Usar o número PIX como WhatsApp se o business link não funcionar
    window.open(linkWithMessage, '_blank');
  };

  const categories = {
    mar: { label: 'Mar', icon: '⛵' },
    aventura: { label: 'Aventura', icon: '🏄‍♂️' }
  };

  return (
    <section id="passeios" className="py-12 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge className="bg-gradient-to-r from-yellow-100 to-yellow-200 text-yellow-700 hover:from-yellow-200 hover:to-yellow-300 mb-4">
            Passeios Individuais
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Explore 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-cyan-600"> Maceió</span>
          </h2>
          <p className="text-lg text-gray-600">
            Escolha entre nossos passeios individuais e monte sua própria experiência em Maceió. 
            Cada passeio é uma aventura única!
          </p>
        </div>

        {/* Tours Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 h-auto p-1 bg-gray-100 rounded-xl mb-8">
            {Object.entries(categories).map(([key, category]) => (
              <TabsTrigger
                key={key}
                value={key}
                className="flex flex-col items-center space-y-2 py-4 px-3 rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm transition-all duration-300"
              >
                <span className="text-2xl">{category.icon}</span>
                <span className="font-medium">{category.label}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {/* Tours Content */}
          {Object.entries(mockData.tours).map(([category, tours]) => (
            <TabsContent key={category} value={category} className="mt-0">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {tours.map((tour) => (
                  <Card key={tour.id} className="overflow-hidden border-none shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                    {/* Image */}
                    <div className="relative h-48 overflow-hidden">
                      <img 
                        src={tour.image}
                        alt={tour.name}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                      
                      {/* Price Badge */}
                      <div className="absolute top-4 right-4">
                        <div className="bg-white/20 backdrop-blur-sm rounded-full px-3 py-1">
                          <span className="text-white font-bold">R$ {tour.price}</span>
                        </div>
                      </div>
                      
                      {/* Duration Badge */}
                      <div className="absolute bottom-4 left-4">
                        <div className="bg-white/20 backdrop-blur-sm rounded-full px-3 py-1 flex items-center space-x-2">
                          <Clock size={16} className="text-white" />
                          <span className="text-white font-medium">{tour.duration}</span>
                        </div>
                      </div>
                    </div>

                    <CardHeader className="pb-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-gray-900 mb-2">{tour.name}</h3>
                          <p className="text-gray-600 text-sm leading-relaxed">{tour.description}</p>
                        </div>
                      </div>
                    </CardHeader>

                    <CardContent className="py-0">
                      <div className="space-y-3">
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <MapPin size={16} />
                          <span>Saída de Maceió</span>
                        </div>
                        
                        {tour.notes && (
                          <div className="flex items-start space-x-2 p-3 bg-yellow-50 rounded-lg">
                            <Info size={16} className="text-yellow-600 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-yellow-700">{tour.notes}</span>
                          </div>
                        )}
                      </div>
                    </CardContent>

                    <CardFooter className="pt-6">
                      <div className="w-full space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-2xl font-bold text-cyan-600">
                            R$ {tour.price}
                            <span className="text-sm text-gray-500 font-normal">/pessoa</span>
                          </span>
                          <Badge variant="secondary" className="bg-gray-100 text-gray-700">
                            {tour.duration}
                          </Badge>
                        </div>
                        
                        <Button
                          onClick={() => handleQueroEsse(tour)}
                          className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-white font-semibold py-3 rounded-xl transition-all duration-300"
                        >
                          <MessageCircle size={18} className="mr-2" />
                          Quero esse passeio
                        </Button>
                      </div>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {/* Bottom Info */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-yellow-50 to-cyan-50 rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Dúvidas sobre os passeios?
            </h3>
            <p className="text-gray-600 mb-6">
              Entre em contato para mais informações sobre horários, pontos de encontro e o que está incluso em cada passeio.
            </p>
            <Button
              onClick={() => window.open(mockData.company.whatsapp, '_blank')}
              variant="outline"
              className="border-2 border-yellow-500 text-yellow-600 hover:bg-yellow-500 hover:text-white"
            >
              <MessageCircle size={18} className="mr-2" />
              Tirar Dúvidas
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};