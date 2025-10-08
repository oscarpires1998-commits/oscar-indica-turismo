import React, { useState } from 'react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogTrigger } from './ui/dialog';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { galleryImages } from '../data/mockData';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (imageIndex) => {
    setSelectedImage(imageIndex);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedImage(null);
  };

  const nextImage = () => {
    setSelectedImage((prev) => (prev + 1) % galleryImages.length);
  };

  const prevImage = () => {
    setSelectedImage((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  const scrollToContact = () => {
    const element = document.getElementById('contato');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Extend gallery with more images for better visual impact
  const extendedGallery = [
    ...galleryImages,
    "https://images.unsplash.com/photo-1571059510726-d45793e6ebf8?w=600&h=400&fit=crop&crop=center&auto=format&q=80",
    "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&h=400&fit=crop&crop=center&auto=format&q=80",
    "https://images.unsplash.com/photo-1480455624313-e29b44bbfde1?w=600&h=400&fit=crop&crop=center&auto=format&q=80",
    "https://images.unsplash.com/photo-1540979388789-6cee28a1cdc9?w=600&h=400&fit=crop&crop=center&auto=format&q=80",
    "https://images.unsplash.com/photo-1573159968935-c4ad90c07fb7?w=600&h=400&fit=crop&crop=center&auto=format&q=80",
    "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&h=400&fit=crop&crop=center&auto=format&q=80"
  ];

  return (
    <section id="galeria" className="py-16 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge variant="outline" className="bg-cyan-50 border-cyan-200 text-cyan-700 mb-4">
            Galeria de Fotos
          </Badge>
          <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">
            Momentos <span className="text-cyan-600">Inesquecíveis</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Veja alguns dos momentos mais especiais que nossos clientes viveram em Maceió. 
            Sua próxima aventura pode ser ainda mais incrível!
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-12">
          {extendedGallery.map((image, index) => (
            <div
              key={index}
              className={`relative overflow-hidden rounded-lg cursor-pointer group ${
                index % 7 === 0 ? 'md:col-span-2 md:row-span-2' : ''
              } ${index % 5 === 0 ? 'lg:col-span-2' : ''}`}
              onClick={() => openModal(index)}
            >
              <img
                src={image}
                alt={`Galeria ${index + 1}`}
                className={`w-full object-cover transition-transform duration-300 group-hover:scale-110 ${
                  index % 7 === 0 ? 'h-64 md:h-full' : 'h-32 md:h-40'
                }`}
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <div className="bg-white rounded-2xl p-8 shadow-sm border">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Quer fazer parte da nossa galeria?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Reserve seu passeio e crie memórias incríveis que durarão para sempre.
            </p>
            <Button 
              onClick={scrollToContact}
              className="bg-cyan-500 hover:bg-cyan-600 text-white font-medium px-8 py-3 rounded-lg"
            >
              Fazer Reserva
            </Button>
          </div>
        </div>

        {/* Modal */}
        {isModalOpen && selectedImage !== null && (
          <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
            <div className="relative max-w-4xl max-h-full">
              {/* Close Button */}
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 z-10 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-colors"
              >
                <X className="h-6 w-6" />
              </button>

              {/* Navigation Buttons */}
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-colors"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-colors"
              >
                <ChevronRight className="h-6 w-6" />
              </button>

              {/* Image */}
              <img
                src={extendedGallery[selectedImage]}
                alt={`Galeria ${selectedImage + 1}`}
                className="max-w-full max-h-full object-contain rounded-lg"
              />

              {/* Image Counter */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white bg-opacity-20 text-white px-4 py-2 rounded-full text-sm">
                {selectedImage + 1} / {extendedGallery.length}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Gallery;