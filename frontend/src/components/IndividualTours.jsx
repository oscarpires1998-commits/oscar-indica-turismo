import React, { useState } from 'react';
import { Card, CardContent, CardHeader } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Clock, MapPin } from 'lucide-react';
import { individualTours } from '../data/mockData';

const IndividualTours = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const generateWhatsAppUrl = (tour) => {
    const message = `Olá! Tenho interesse no passeio ${tour.title} - R$ ${tour.price}`;
    return `https://wa.me/5511987955663?text=${encodeURIComponent(message)}`;
  };

  const scrollToContact = () => {
    const element = document.getElementById('contato');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const filteredTours = activeFilter === 'all' 
    ? individualTours 
    : individualTours.filter(tour => tour.category.toLowerCase() === activeFilter.toLowerCase());

  const categories = ['all', 'mar', 'aventura'];

  return (
    <section id="passeios" className="py-16 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge variant="outline" className="bg-cyan-50 border-cyan-200 text-cyan-700 mb-4">
            Passeios Individuais
          </Badge>
          <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">
            Explore <span className="text-cyan-600">Maceió</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">
            Escolha entre nossos passeios individuais e monte sua própria experiência em Maceió. 
            Cada passeio é uma aventura única!
          </p>

          {/* Filter Tabs */}
          <Tabs value={activeFilter} onValueChange={setActiveFilter} className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-3">
              <TabsTrigger value="all">Todos</TabsTrigger>
              <TabsTrigger value="mar">⛵ Mar</TabsTrigger>
              <TabsTrigger value="aventura">🏄‍♂️ Aventura</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Tours Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {filteredTours.map((tour) => (
            <Card key={tour.id} className="group overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              {/* Image */}
              <div className="aspect-w-16 aspect-h-12 overflow-hidden">
                <img 
                  src={tour.image} 
                  alt={tour.title}
                  className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <CardHeader className="pb-3">
                {/* Price and Duration */}
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-bold text-cyan-600">R$ {tour.price}</span>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {tour.category === 'Mar' ? '⛵' : '🏄‍♂️'} {tour.category}
                  </Badge>
                </div>
                
                <div className="flex items-center gap-1 text-sm text-gray-500 mb-3">
                  <Clock className="h-4 w-4" />
                  <span>{tour.duration}</span>
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
                  {tour.title}
                </h3>
                <p className="text-sm text-gray-600 line-clamp-3 mb-3">
                  {tour.description}
                </p>
              </CardHeader>

              <CardContent className="pt-0">
                {/* Details */}
                <div className="flex items-start gap-2 text-xs text-gray-500 mb-4">
                  <MapPin className="h-3 w-3 mt-0.5 flex-shrink-0" />
                  <span className="line-clamp-2">{tour.details}</span>
                </div>

                {/* CTA Button */}
                <Button 
                  onClick={() => window.open(generateWhatsAppUrl(tour), '_blank')}
                  className="w-full bg-gray-800 hover:bg-gray-900 text-white font-medium py-2 rounded-lg text-sm transition-colors"
                >
                  Quero esse passeio
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Questions CTA */}
        <div className="bg-white rounded-2xl p-8 text-center shadow-sm border">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">
            Dúvidas sobre os passeios?
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Entre em contato para mais informações sobre horários, pontos de encontro e 
            o que está incluso em cada passeio.
          </p>
          <Button 
            onClick={scrollToContact}
            variant="outline" 
            className="border-cyan-500 text-cyan-600 hover:bg-cyan-500 hover:text-white font-medium px-8 py-3 rounded-lg"
          >
            Tirar Dúvidas
          </Button>
        </div>
      </div>
    </section>
  );
};

export default IndividualTours;