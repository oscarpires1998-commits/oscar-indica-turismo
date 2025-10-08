import React from 'react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';
import { faqs } from '../data/mockData';

const FAQ = () => {
  const whatsappUrl = "https://wa.me/5511987955663?text=Olá!%20Tenho%20algumas%20dúvidas%20sobre%20os%20passeios";
  const instagramUrl = "https://instagram.com/vemcomvitor_";

  return (
    <section id="faq" className="py-16 lg:py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge variant="outline" className="bg-cyan-50 border-cyan-200 text-cyan-700 mb-4">
            Dúvidas Frequentes
          </Badge>
          <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">
            Perguntas <span className="text-cyan-600">Frequentes</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Encontre respostas para as dúvidas mais comuns sobre nossos passeios e serviços. 
            Não encontrou sua pergunta? Entre em contato!
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="mb-12">
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq) => (
              <AccordionItem 
                key={faq.id} 
                value={`item-${faq.id}`}
                className="border border-gray-200 rounded-lg px-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <AccordionTrigger className="text-left font-semibold text-gray-900 hover:no-underline py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 pb-6 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Contact CTA */}
        <div className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-2xl p-8 text-center border">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">
            Ainda tem dúvidas?
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Nossa equipe está pronta para esclarecer qualquer questão e ajudar no 
            planejamento da sua viagem.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={() => window.open(whatsappUrl, '_blank')}
              className="bg-green-500 hover:bg-green-600 text-white font-medium px-8 py-3 rounded-lg flex items-center gap-2"
            >
              <div className="w-5 h-5 flex items-center justify-center">
                <img 
                  src="https://customer-assets.emergentagent.com/job_clone-customize-1/artifacts/jmxet54z_IMG_6657.jpeg" 
                  alt="WhatsApp" 
                  className="w-full h-full object-contain filter brightness-0 invert"
                />
              </div>
              Falar no WhatsApp
            </Button>
            <Button 
              onClick={() => window.open(instagramUrl, '_blank')}
              variant="outline" 
              className="border-pink-500 text-pink-600 hover:bg-pink-500 hover:text-white font-medium px-8 py-3 rounded-lg flex items-center gap-2"
            >
              <div className="w-5 h-5 flex items-center justify-center">
                <img 
                  src="https://customer-assets.emergentagent.com/job_clone-customize-1/artifacts/2gouaw7n_IMG_6658.jpeg" 
                  alt="Instagram" 
                  className="w-full h-full object-contain"
                />
              </div>
              Ver no Instagram
            </Button>
            <Button 
              onClick={() => window.open('https://tiktok.com/@vemcomvitor', '_blank')}
              variant="outline" 
              className="border-gray-500 text-gray-600 hover:bg-gray-500 hover:text-white font-medium px-8 py-3 rounded-lg flex items-center gap-2"
            >
              <div className="w-5 h-5 flex items-center justify-center">
                <img 
                  src="https://customer-assets.emergentagent.com/job_clone-customize-1/artifacts/2hvq73yr_IMG_6655.jpeg" 
                  alt="TikTok" 
                  className="w-full h-full object-contain"
                />
              </div>
              Ver no TikTok
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;