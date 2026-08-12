import React, { useEffect } from 'react';
import { CartItem } from '../types';
import { GlowCloseIcon, GlowCartIcon, GlowCalendarIcon, GlowUserIcon } from './GlowIcons';

interface CartModalProps {
  isOpen: boolean;
  cartItems: CartItem[];
  onClose: () => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
  onUpdateItemDateTime: (itemId: string, date: string, time: string) => void;
  onProceedToCheckout: () => void;
}

export const CartModal: React.FC<CartModalProps> = ({
  isOpen,
  cartItems,
  onClose,
  onRemoveItem,
  onClearCart,
  onUpdateItemDateTime,
  onProceedToCheckout
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalAmount = cartItems.reduce((acc, item) => acc + item.totalPrice, 0);
  const totalPoints = totalAmount; // 1 point per $1 spent

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div onClick={onClose} className="fixed inset-0 glass-modal transition-opacity animate-fade-in" />

      <div className="relative w-full max-w-2xl bg-[#FFFBFA] rounded-3xl shadow-2xl border border-[#D4AF87]/30 z-10 overflow-hidden my-6 animate-pop-in flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="p-6 bg-gradient-to-r from-[#4A2545] to-[#63325c] text-[#FFFBFA] flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-[#FFFBFA]/20 flex items-center justify-center">
              <GlowCartIcon size={20} color="#FFFBFA" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold">Carrito de Reservas</h3>
              <p className="text-xs text-[#F3E1EC]/80">
                {cartItems.length} servicio(s) seleccionado(s)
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

        {/* Modal Body: Cart Items List */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4">
          {cartItems.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <div className="w-16 h-16 rounded-full bg-[#F3E1EC] mx-auto flex items-center justify-center text-[#B5739E]">
                <GlowCartIcon size={32} />
              </div>
              <h4 className="font-serif text-lg font-bold text-[#4A2545]">Tu carrito está vacío</h4>
              <p className="text-xs text-[#6B6B6B] max-w-xs mx-auto">
                Explora nuestro catálogo de servicios a domicilio y reserva tu experiencia de belleza.
              </p>
            </div>
          ) : (
            <>
              <div className="flex justify-end">
                <button
                  onClick={onClearCart}
                  className="text-xs text-[#B5739E] hover:text-[#4A2545] font-semibold underline"
                >
                  Vaciar carrito
                </button>
              </div>

              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl border border-[#D4AF87]/30 bg-white shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start space-x-3">
                    <img
                      src={item.service.image}
                      alt={item.service.name}
                      className="w-16 h-16 rounded-xl object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="space-y-1">
                      <span className="text-[9px] font-bold uppercase tracking-wider text-[#B5739E] bg-[#F3E1EC] px-2 py-0.5 rounded-md">
                        {item.service.categoryLabel}
                      </span>
                      <h5 className="font-serif text-sm font-bold text-[#2E2E2E]">
                        {item.service.name}
                      </h5>

                      <div className="flex items-center space-x-2 text-[11px] text-[#6B6B6B]">
                        <div className="flex items-center space-x-1">
                          <GlowUserIcon size={12} color="#4A2545" />
                          <span className="font-semibold text-[#4A2545]">{item.selectedProfessional.name}</span>
                        </div>
                        <span>•</span>
                        <span>{item.sessionsCount} sesión(es)</span>
                      </div>

                      {/* Editable Date and Time */}
                      <div className="flex items-center space-x-2 text-[11px] pt-1">
                        <GlowCalendarIcon size={12} color="#B5739E" />
                        <input
                          type="date"
                          value={item.selectedDate}
                          onChange={(e) => onUpdateItemDateTime(item.id, e.target.value, item.selectedTime)}
                          className="text-[10px] p-1 border rounded-md border-[#D4AF87]/40"
                        />
                        <input
                          type="time"
                          value={item.selectedTime}
                          onChange={(e) => onUpdateItemDateTime(item.id, item.selectedDate, e.target.value)}
                          className="text-[10px] p-1 border rounded-md border-[#D4AF87]/40"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between border-t sm:border-t-0 pt-2 sm:pt-0 border-[#F3E1EC]">
                    <span className="text-base font-extrabold text-[#4A2545]">
                      ${item.totalPrice}
                    </span>

                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="text-xs text-red-500 hover:text-red-700 font-medium transition-colors"
                      title="Eliminar servicio"
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>

        {/* Modal Footer */}
        {cartItems.length > 0 && (
          <div className="p-6 bg-[#F3E1EC]/30 border-t border-[#D4AF87]/30 space-y-4">
            <div className="space-y-1">
              <div className="flex justify-between text-xs text-[#6B6B6B]">
                <span>Subtotal servicios</span>
                <span>${totalAmount}</span>
              </div>
              <div className="flex justify-between text-xs text-[#6B6B6B]">
                <span>Costo de desplazamiento (a domicilio)</span>
                <span className="text-emerald-600 font-bold">¡GRATIS!</span>
              </div>
              <div className="flex justify-between text-xs font-semibold text-[#B5739E]">
                <span>Puntos GlowPoints a ganar</span>
                <span>+{totalPoints} pts</span>
              </div>
              <div className="flex justify-between text-lg font-extrabold text-[#4A2545] pt-2 border-t border-[#D4AF87]/30">
                <span>Total a Pagar</span>
                <span>${totalAmount}</span>
              </div>
            </div>

            <button
              onClick={() => {
                onClose();
                onProceedToCheckout();
              }}
              className="w-full glow-gradient-btn py-3.5 rounded-2xl text-sm font-bold tracking-wide shadow-lg"
            >
              Proceder al Checkout (${totalAmount})
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
