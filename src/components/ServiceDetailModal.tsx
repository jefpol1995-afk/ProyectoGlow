import React, { useState, useEffect } from 'react';
import { Service, Professional } from '../types';
import { GlowCloseIcon, GlowStarIcon, GlowCalendarIcon, GlowCartIcon } from './GlowIcons';

interface ServiceDetailModalProps {
  service: Service | null;
  professionals: Professional[];
  onClose: () => void;
  onAddToCartCustom: (
    service: Service,
    professional: Professional,
    date: string,
    time: string,
    sessionsCount: number
  ) => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  professionals,
  onClose,
  onAddToCartCustom
}) => {
  if (!service) return null;

  // Defaults
  const todayStr = new Date().toISOString().split('T')[0];
  const [selectedProfId, setSelectedProfId] = useState<string>(
    service.recommendedProfessional?.id || (professionals[0]?.id || '')
  );
  const [selectedDate, setSelectedDate] = useState<string>(todayStr);
  const [selectedTime, setSelectedTime] = useState<string>('15:00');
  const [sessionsCount, setSessionsCount] = useState<number>(1);

  // Keyboard ESC listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const selectedProf = professionals.find((p) => p.id === selectedProfId) || service.recommendedProfessional;
  const unitPrice = service.discountPrice || service.originalPrice;
  const totalPrice = unitPrice * sessionsCount;

  const timeslots = ['09:00', '10:30', '12:00', '14:00', '15:30', '17:00', '18:30', '20:00'];

  const handleSubmit = () => {
    if (!selectedProf) return;
    onAddToCartCustom(service, selectedProf, selectedDate, selectedTime, sessionsCount);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        onClick={onClose} 
        className="fixed inset-0 glass-modal transition-opacity animate-fade-in" 
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-3xl bg-[#FFFBFA] rounded-3xl shadow-2xl border border-[#D4AF87]/30 z-10 overflow-hidden my-8 animate-pop-in">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/80 hover:bg-white text-[#4A2545] flex items-center justify-center shadow-md transition-transform hover:scale-110"
        >
          <GlowCloseIcon size={20} />
        </button>

        <div className="flex flex-col md:flex-row max-h-[85vh] overflow-y-auto">
          
          {/* Left: Image & Highlights */}
          <div className="md:w-1/2 relative bg-[#F3E1EC]/30">
            <img
              src={service.image}
              alt={service.name}
              className="w-full h-64 md:h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#4A2545]/80 via-transparent to-transparent md:hidden" />
            
            <div className="p-6 space-y-3 bg-[#4A2545] text-[#FFFBFA] hidden md:block">
              <h4 className="font-serif text-sm font-bold text-[#D4AF87] uppercase tracking-wider">
                ¿Qué incluye esta experiencia?
              </h4>
              <ul className="space-y-1.5 text-xs text-[#F3E1EC]/90">
                {service.includes.map((inc, i) => (
                  <li key={i} className="flex items-start space-x-2">
                    <span className="text-[#D4AF87] font-bold">✓</span>
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Options & Date/Time Configurator */}
          <div className="md:w-1/2 p-6 sm:p-8 space-y-6 flex flex-col justify-between">
            
            <div className="space-y-4">
              
              {/* Category & Title */}
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#B5739E] bg-[#F3E1EC] px-2.5 py-1 rounded-full">
                  {service.categoryLabel}
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#4A2545] mt-2">
                  {service.name}
                </h3>
                <div className="flex items-center space-x-2 mt-1">
                  <GlowStarIcon size={14} color="#D4AF87" />
                  <span className="text-xs font-bold text-[#2E2E2E]">{service.rating}</span>
                  <span className="text-xs text-[#6B6B6B]">({service.reviewsCount} opiniones)</span>
                  <span className="text-xs text-[#B5739E] font-medium">• {service.durationMinutes} min</span>
                </div>
              </div>

              <p className="text-xs text-[#6B6B6B] leading-relaxed">
                {service.description}
              </p>

              {/* Professional Selector */}
              <div className="space-y-2 pt-2 border-t border-[#F3E1EC]">
                <label className="text-xs font-bold text-[#4A2545] uppercase tracking-wider block">
                  Selecciona tu Profesional:
                </label>
                <div className="grid grid-cols-1 gap-2">
                  {professionals.map((prof) => (
                    <div
                      key={prof.id}
                      onClick={() => setSelectedProfId(prof.id)}
                      className={`p-2.5 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                        selectedProfId === prof.id
                          ? 'border-[#4A2545] bg-[#F3E1EC]/40 shadow-xs'
                          : 'border-[#D4AF87]/30 hover:border-[#B5739E]'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <img
                          src={prof.avatar}
                          alt={prof.name}
                          className="w-8 h-8 rounded-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <p className="text-xs font-bold text-[#2E2E2E]">{prof.name}</p>
                          <p className="text-[10px] text-[#6B6B6B]">{prof.role}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-1">
                        <GlowStarIcon size={12} color="#D4AF87" />
                        <span className="text-[11px] font-bold text-[#4A2545]">{prof.rating}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Date & Time Picker */}
              <div className="space-y-2 pt-2 border-t border-[#F3E1EC]">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-[#4A2545] uppercase tracking-wider">
                    Fecha y Hora del Servicio:
                  </label>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] text-[#6B6B6B] block mb-1">Fecha</label>
                    <input
                      type="date"
                      min={todayStr}
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-full text-xs p-2 rounded-xl border border-[#D4AF87]/40 bg-[#FFFBFA] focus:outline-none focus:border-[#4A2545]"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] text-[#6B6B6B] block mb-1">Horario disponible</label>
                    <select
                      value={selectedTime}
                      onChange={(e) => setSelectedTime(e.target.value)}
                      className="w-full text-xs p-2 rounded-xl border border-[#D4AF87]/40 bg-[#FFFBFA] focus:outline-none focus:border-[#4A2545]"
                    >
                      {timeslots.map((t) => (
                        <option key={t} value={t}>{t} hs</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Sessions Count Selector */}
              <div className="flex items-center justify-between pt-2 border-t border-[#F3E1EC]">
                <span className="text-xs font-bold text-[#4A2545]">Número de Sesiones:</span>
                <div className="flex items-center space-x-3 bg-[#F3E1EC]/50 p-1 rounded-xl">
                  <button
                    onClick={() => setSessionsCount(Math.max(1, sessionsCount - 1))}
                    className="w-7 h-7 rounded-lg bg-white text-[#4A2545] font-bold shadow-xs hover:bg-[#F3E1EC]"
                  >
                    -
                  </button>
                  <span className="text-xs font-extrabold text-[#4A2545]">{sessionsCount}</span>
                  <button
                    onClick={() => setSessionsCount(sessionsCount + 1)}
                    className="w-7 h-7 rounded-lg bg-white text-[#4A2545] font-bold shadow-xs hover:bg-[#F3E1EC]"
                  >
                    +
                  </button>
                </div>
              </div>

            </div>

            {/* Price Footer & Add to Cart Action */}
            <div className="pt-4 border-t border-[#D4AF87]/30 flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase text-[#6B6B6B] block">Total a pagar</span>
                <span className="text-2xl font-extrabold text-[#4A2545]">${totalPrice}</span>
              </div>

              <button
                onClick={handleSubmit}
                className="glow-gradient-btn px-6 py-3 rounded-2xl text-xs font-semibold flex items-center space-x-2"
              >
                <GlowCartIcon size={16} color="#FFFBFA" />
                <span>Agregar al Carrito</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
