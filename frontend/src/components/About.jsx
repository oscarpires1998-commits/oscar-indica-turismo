import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Award, MapPin, Users } from 'lucide-react';
import { mockData } from '../data/mock';

export const About = () => {
  return (
    <section id="sobre" className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-3xl shadow-2xl">
              <img 
                src={mockData.about.image}
                alt="Oscar - Guia de Turismo"
                className="w-full h-96 lg:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-6 shadow-xl border">
              <div className="flex items-center space-x-3">
                <div className="bg-cyan-100 p-3 rounded-xl">
                  <Award className="text-cyan-600" size={24} />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Empresa Certificada</div>
                  <div className="text-sm text-gray-600">Maceió & Região</div>
                </div>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div className="space-y-8">
            <div>
              <Badge className="bg-cyan-100 text-cyan-700 hover:bg-cyan-200 mb-4">
                {mockData.about.title}
              </Badge>
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                Sua experiência em 
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-cyan-800"> Maceió</span> começa aqui
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                {mockData.about.text}
              </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Card className="border-none shadow-lg bg-gradient-to-br from-cyan-50 to-cyan-100">
                <CardContent className="p-6 text-center">
                  <MapPin className="text-cyan-600 mx-auto mb-2" size={24} />
                  <div className="font-semibold text-gray-900">5+ Anos</div>
                  <div className="text-sm text-gray-600">Experiência</div>
                </CardContent>
              </Card>
              
              <Card className="border-none shadow-lg bg-gradient-to-br from-yellow-50 to-yellow-100">
                <CardContent className="p-6 text-center">
                  <Users className="text-yellow-600 mx-auto mb-2" size={24} />
                  <div className="font-semibold text-gray-900">1000+</div>
                  <div className="text-sm text-gray-600">Clientes Satisfeitos</div>
                </CardContent>
              </Card>
              
              <Card className="border-none shadow-lg bg-gradient-to-br from-green-50 to-green-100">
                <CardContent className="p-6 text-center">
                  <Award className="text-green-600 mx-auto mb-2" size={24} />
                  <div className="font-semibold text-gray-900">100%</div>
                  <div className="text-sm text-gray-600">Profissional</div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Info */}
            <div className="bg-gradient-to-r from-cyan-600 to-cyan-700 rounded-2xl p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-lg">Pronto para sua aventura?</div>
                  <div className="text-cyan-100">Entre em contato pelo WhatsApp</div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-cyan-200">Instagram</div>
                  <div className="font-semibold">{mockData.company.instagram}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};