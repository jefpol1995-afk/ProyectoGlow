import React, { useState } from 'react';
import { Service } from '../types';
import { ServiceCard } from './ServiceCard';
import { GlowSparkleIcon, GlowHeartIcon } from './GlowIcons';

interface ServicesSectionProps {
  services: Service[];
  wishlistIds: string[];
  onSelectService: (service: Service) => void;
  onToggleWishlist: (serviceId: string, e: React.MouseEvent) => void;
  onAddToCart: (service: Service, e: React.MouseEvent) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  services,
  wishlistIds,
  onSelectService,
  onToggleWishlist,
  onAddToCart
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('todos');

  const categories = [
    { id: 'todos', label: 'Todos los Servicios' },
    { id: 'uñas', label: 'Uñas & Manicure' },
    { id: 'cabello', label: 'Peluquería & Estilo' },
    { id: 'masajes', label: 'Masajes & Wellness' },
    { id: 'barberia', label: 'Barbería Executive' }
  ];

  const filteredServices = selectedCategory === 'todos' 
    ? services 
    : services.filter((s) => s.category === selectedCategory);

  const popularServices = services.filter((s) => s.isPopular);
  const wishlistedMost = services.filter((s) => s.isWishlisted || wishlistIds.includes(s.id));
  const promoServices = services.filter((s) => s.isPromotion || (s.discountPercentage && s.discountPercentage > 0));

  return (
    <div className="space-y-16 py-12">
      
      {/* Category Filter Pills Bar */}
      <div id="seccion-catalogo" className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 text-[#B5739E] text-xs font-bold uppercase tracking-wider mb-1">
              <GlowSparkleIcon size={14} color="#B5739E" />
              <span>Experiencias a Domicilio</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#4A2545]">
              Catálogo de Servicios
            </h2>
          </div>

          <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-[#4A2545] text-[#FFFBFA] shadow-md scale-105'
                    : 'bg-[#FFFBFA] text-[#2E2E2E] hover:bg-[#F3E1EC] border border-[#D4AF87]/30'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Filtered Catalog Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              isWishlisted={wishlistIds.includes(service.id)}
              onSelectService={onSelectService}
              onToggleWishlist={onToggleWishlist}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>

      {/* SECTION A: Servicios Más Solicitados */}
      <div id="seccion-solicitados" className="bg-gradient-to-r from-[#F3E1EC]/60 to-[#FFFBFA] p-6 sm:p-8 rounded-3xl border border-[#D4AF87]/30 shadow-xs space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-[#4A2545] text-[#D4AF87] flex items-center justify-center font-bold">
              🔥
            </div>
            <div>
              <h3 className="font-serif text-2xl font-bold text-[#4A2545]">
                Servicios Más Solicitados
              </h3>
              <p className="text-xs text-[#6B6B6B]">
                Los favoritos de nuestras clientas esta semana
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {popularServices.map((service) => (
            <ServiceCard
              key={`pop-${service.id}`}
              service={service}
              isWishlisted={wishlistIds.includes(service.id)}
              onSelectService={onSelectService}
              onToggleWishlist={onToggleWishlist}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>

      {/* SECTION B: Servicios Más Deseados (Wishlist Favorites) */}
      <div className="bg-[#FFFBFA] p-6 sm:p-8 rounded-3xl border border-[#D4AF87]/30 shadow-xs space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-[#B5739E] text-[#FFFBFA] flex items-center justify-center">
              <GlowHeartIcon size={20} color="#FFFBFA" filled />
            </div>
            <div>
              <h3 className="font-serif text-2xl font-bold text-[#4A2545]">
                Servicios Más Deseados
              </h3>
              <p className="text-xs text-[#6B6B6B]">
                Los servicios guardados con mayor frecuencia en la lista de deseos
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlistedMost.map((service) => (
            <ServiceCard
              key={`wish-${service.id}`}
              service={service}
              isWishlisted={wishlistIds.includes(service.id)}
              onSelectService={onSelectService}
              onToggleWishlist={onToggleWishlist}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>

      {/* SECTION C: Servicios en Promoción */}
      <div id="seccion-promociones" className="bg-gradient-to-tr from-[#4A2545] to-[#63325c] text-[#FFFBFA] p-6 sm:p-10 rounded-3xl shadow-xl space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <span className="bg-[#D4AF87] text-[#2E2E2E] text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full">
              Ofertón Glow
            </span>
            <h3 className="font-serif text-3xl font-bold text-[#FFFBFA] mt-2">
              Promociones & Descuentos de Temporada
            </h3>
            <p className="text-xs text-[#F3E1EC]/80 mt-1">
              Aprovecha precios reducidos para mimarte a domicilio
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {promoServices.map((service) => (
            <ServiceCard
              key={`promo-${service.id}`}
              service={service}
              isWishlisted={wishlistIds.includes(service.id)}
              onSelectService={onSelectService}
              onToggleWishlist={onToggleWishlist}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>

    </div>
  );
};
