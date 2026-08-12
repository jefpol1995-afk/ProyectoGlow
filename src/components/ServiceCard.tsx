import React from 'react';
import { Service } from '../types';
import { GlowHeartIcon, GlowCartIcon, GlowStarIcon } from './GlowIcons';

interface ServiceCardProps {
  service: Service;
  isWishlisted: boolean;
  onSelectService: (service: Service) => void;
  onToggleWishlist: (serviceId: string, e: React.MouseEvent) => void;
  onAddToCart: (service: Service, e: React.MouseEvent) => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  isWishlisted,
  onSelectService,
  onToggleWishlist,
  onAddToCart
}) => {
  const {
    name,
    categoryLabel,
    durationMinutes,
    originalPrice,
    discountPrice,
    discountPercentage,
    image,
    recommendedProfessional,
    rating,
    reviewsCount
  } = service;

  const currentPrice = discountPrice || originalPrice;

  return (
    <div 
      onClick={() => onSelectService(service)}
      className="group relative bg-[#FFFBFA] rounded-2xl border border-[#D4AF87]/20 shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col overflow-hidden cursor-pointer h-full"
    >
      {/* Service Image & Badges Overlay */}
      <div className="relative w-full h-48 overflow-hidden bg-[#F3E1EC]/40">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        
        {/* Category Pill */}
        <span className="absolute top-3 left-3 bg-[#4A2545]/85 backdrop-blur-md text-[#FFFBFA] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-xs">
          {categoryLabel}
        </span>

        {/* Discount Badge */}
        {discountPercentage && (
          <span className="absolute top-3 right-12 bg-gradient-to-r from-[#B5739E] to-[#4A2545] text-[#FFFBFA] text-[10px] font-extrabold px-2 py-1 rounded-full shadow-md">
            -{discountPercentage}% OFF
          </span>
        )}

        {/* Heart Wishlist Toggle Button */}
        <button
          onClick={(e) => onToggleWishlist(service.id, e)}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-[#4A2545] flex items-center justify-center shadow-md transition-transform hover:scale-110 active:scale-95"
          title={isWishlisted ? "Quitar de favoritos" : "Agregar a favoritos"}
        >
          <GlowHeartIcon size={16} filled={isWishlisted} color="#B5739E" />
        </button>

        {/* Duration Badge */}
        <div className="absolute bottom-3 left-3 bg-black/50 backdrop-blur-md text-white text-[10px] font-medium px-2 py-0.5 rounded-md flex items-center space-x-1">
          <svg className="w-3 h-3 text-[#D4AF87]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{durationMinutes} min a domicilio</span>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
        
        <div className="space-y-1.5">
          {/* Rating */}
          <div className="flex items-center space-x-1">
            <GlowStarIcon size={14} color="#D4AF87" />
            <span className="text-xs font-bold text-[#4A2545]">{rating}</span>
            <span className="text-[11px] text-[#6B6B6B]">({reviewsCount})</span>
          </div>

          {/* Title */}
          <h3 className="font-serif text-base font-bold text-[#2E2E2E] group-hover:text-[#4A2545] transition-colors line-clamp-2">
            {name}
          </h3>
        </div>

        {/* Recommended Professional Avatar & Info */}
        {recommendedProfessional && (
          <div className="flex items-center space-x-2.5 pt-2 border-t border-[#F3E1EC]">
            <img
              src={recommendedProfessional.avatar}
              alt={recommendedProfessional.name}
              className="w-7 h-7 rounded-full object-cover border border-[#D4AF87]/50"
              referrerPolicy="no-referrer"
            />
            <div className="flex flex-col text-left">
              <span className="text-[10px] uppercase tracking-wider text-[#6B6B6B] leading-none">
                Recomendado
              </span>
              <span className="text-xs font-semibold text-[#4A2545] leading-snug">
                {recommendedProfessional.name}
              </span>
            </div>
          </div>
        )}

        {/* Price & Action Button */}
        <div className="pt-2 flex items-center justify-between border-t border-[#F3E1EC]">
          <div className="flex flex-col">
            {discountPrice ? (
              <div className="flex items-baseline space-x-1.5">
                <span className="text-lg font-extrabold text-[#4A2545]">
                  ${discountPrice}
                </span>
                <span className="text-xs line-through text-[#6B6B6B]">
                  ${originalPrice}
                </span>
              </div>
            ) : (
              <span className="text-lg font-extrabold text-[#4A2545]">
                ${originalPrice}
              </span>
            )}
            <span className="text-[9px] text-[#B5739E] font-medium">
              Gana {currentPrice} GlowPoints
            </span>
          </div>

          <button
            onClick={(e) => onAddToCart(service, e)}
            className="glow-gradient-btn px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center space-x-1.5"
            title="Reservar este servicio"
          >
            <GlowCartIcon size={15} color="#FFFBFA" />
            <span>Reservar</span>
          </button>
        </div>

      </div>
    </div>
  );
};
