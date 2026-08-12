import React, { useEffect } from 'react';
import { Service } from '../types';
import { GlowCloseIcon, GlowHeartIcon, GlowCartIcon, GlowStarIcon } from './GlowIcons';

interface WishlistSectionProps {
  isOpen: boolean;
  wishlistServices: Service[];
  onClose: () => void;
  onRemoveFromWishlist: (serviceId: string) => void;
  onMoveToCart: (service: Service) => void;
}

export const WishlistSection: React.FC<WishlistSectionProps> = ({
  isOpen,
  wishlistServices,
  onClose,
  onRemoveFromWishlist,
  onMoveToCart
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div onClick={onClose} className="fixed inset-0 glass-modal transition-opacity animate-fade-in" />

      <div className="relative w-full max-w-2xl bg-[#FFFBFA] rounded-3xl shadow-2xl border border-[#D4AF87]/30 z-10 overflow-hidden my-6 animate-pop-in flex flex-col max-h-[85vh]">
        
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-[#4A2545] to-[#B5739E] text-[#FFFBFA] flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center">
              <GlowHeartIcon size={20} color="#FFFBFA" filled />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold">Mis Servicios Favoritos</h3>
              <p className="text-xs text-[#F3E1EC]/90">
                {wishlistServices.length} servicio(s) guardado(s) en tu Wishlist
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-[#FFFBFA] flex items-center justify-center transition-all"
          >
            <GlowCloseIcon size={18} />
          </button>
        </div>

        {/* Wishlist Items List */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4">
          {wishlistServices.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <GlowHeartIcon size={40} className="mx-auto text-[#B5739E]" />
              <h4 className="font-serif text-lg font-bold text-[#4A2545]">
                Aún no tienes favoritos guardados
              </h4>
              <p className="text-xs text-[#6B6B6B] max-w-xs mx-auto">
                Haz clic en el ícono de corazón de los servicios que te gusten para tenerlos a mano.
              </p>
            </div>
          ) : (
            wishlistServices.map((service) => {
              const price = service.discountPrice || service.originalPrice;
              return (
                <div
                  key={service.id}
                  className="p-4 rounded-2xl border border-[#D4AF87]/30 bg-white shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start space-x-3">
                    <img
                      src={service.image}
                      alt={service.name}
                      className="w-16 h-16 rounded-xl object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="space-y-1">
                      <span className="text-[9px] font-bold uppercase tracking-wider text-[#B5739E] bg-[#F3E1EC] px-2 py-0.5 rounded-md">
                        {service.categoryLabel}
                      </span>
                      <h5 className="font-serif text-sm font-bold text-[#2E2E2E]">
                        {service.name}
                      </h5>
                      <div className="flex items-center space-x-2 text-[11px] text-[#6B6B6B]">
                        <GlowStarIcon size={12} color="#D4AF87" />
                        <span className="font-bold text-[#4A2545]">{service.rating}</span>
                        <span>•</span>
                        <span>{service.durationMinutes} min</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between border-t sm:border-t-0 pt-2 sm:pt-0 border-[#F3E1EC] gap-2">
                    <span className="text-lg font-extrabold text-[#4A2545]">
                      ${price}
                    </span>

                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => onRemoveFromWishlist(service.id)}
                        className="p-2 rounded-xl border border-red-200 text-red-500 hover:bg-red-50 text-xs font-semibold"
                        title="Quitar de favoritos"
                      >
                        Quitar
                      </button>
                      <button
                        onClick={() => {
                          onMoveToCart(service);
                          onRemoveFromWishlist(service.id);
                        }}
                        className="glow-gradient-btn px-3 py-2 rounded-xl text-xs font-semibold flex items-center space-x-1"
                      >
                        <GlowCartIcon size={14} color="#FFFBFA" />
                        <span>Mover al Carrito</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

      </div>
    </div>
  );
};
