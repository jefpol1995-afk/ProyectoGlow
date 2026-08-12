import React, { useState } from 'react';
import { Booking } from '../types';
import { 
  GlowCloseIcon, 
  GlowOnTheWayLogo, 
  GlowLocationPinIcon, 
  GlowStarIcon, 
  GlowCalendarIcon 
} from './GlowIcons';

interface BookingTrackingProps {
  isOpen: boolean;
  bookings: Booking[];
  onClose: () => void;
}

export const BookingTracking: React.FC<BookingTrackingProps> = ({
  isOpen,
  bookings,
  onClose
}) => {
  if (!isOpen) return null;

  const activeBooking = bookings[0]; // Most recent booking

  const statusSteps = [
    { key: 'recibida', label: 'Reserva Recibida' },
    { key: 'profesional_asignado', label: 'Profesional Asignado' },
    { key: 'en_camino', label: 'En Camino' },
    { key: 'servicio_en_curso', label: 'Servicio en Curso' },
    { key: 'completado', label: 'Completado' }
  ];

  const getCurrentStepIndex = (status: string) => {
    return statusSteps.findIndex((s) => s.key === status);
  };

  const currentStepIndex = activeBooking ? getCurrentStepIndex(activeBooking.status) : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div onClick={onClose} className="fixed inset-0 glass-modal transition-opacity animate-fade-in" />

      <div className="relative w-full max-w-2xl bg-[#FFFBFA] rounded-3xl shadow-2xl border border-[#D4AF87]/30 z-10 overflow-hidden my-6 animate-pop-in flex flex-col">
        
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-[#4A2545] to-[#63325c] text-[#FFFBFA] flex items-center justify-between">
          <GlowOnTheWayLogo className="text-[#FFFBFA]" />

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-[#FFFBFA] flex items-center justify-center transition-all"
          >
            <GlowCloseIcon size={18} />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 overflow-y-auto max-h-[80vh]">
          {!activeBooking ? (
            <div className="text-center py-10 space-y-2">
              <GlowLocationPinIcon size={40} className="mx-auto text-[#B5739E]" />
              <h4 className="font-serif text-lg font-bold text-[#4A2545]">
                No tienes reservas activas
              </h4>
              <p className="text-xs text-[#6B6B6B]">
                Haz una reserva en el catálogo para dar seguimiento a tu profesional en camino.
              </p>
            </div>
          ) : (
            <>
              {/* ETA & Status Banner */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-[#F3E1EC] to-[#FFFBFA] border border-[#B5739E]/30 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="space-y-1 text-center sm:text-left">
                  <span className="text-[10px] uppercase font-extrabold tracking-wider text-[#B5739E]">
                    Código Reserva: {activeBooking.id}
                  </span>
                  <h4 className="font-serif text-xl font-bold text-[#4A2545]">
                    {activeBooking.status === 'en_camino'
                      ? '¡Tu especialista se está desplazando!'
                      : activeBooking.status === 'completado'
                      ? 'Servicio Finalizado con Éxito'
                      : 'Reserva Confirmada'}
                  </h4>
                  <p className="text-xs text-[#6B6B6B]">
                    Dirección: {activeBooking.userAddress}
                  </p>
                </div>

                <div className="bg-[#4A2545] text-[#FFFBFA] px-4 py-3 rounded-2xl text-center pulse-glow min-w-[120px]">
                  <span className="text-[9px] uppercase tracking-wider text-[#D4AF87] block font-bold">
                    Llegada Estimada
                  </span>
                  <span className="font-serif text-2xl font-extrabold">
                    {activeBooking.status === 'en_camino' ? `${activeBooking.estimatedArrivalMinutes} min` : 'Listo'}
                  </span>
                </div>
              </div>

              {/* Progress Timeline Tracker */}
              <div className="space-y-3">
                <h5 className="text-xs font-bold text-[#4A2545] uppercase tracking-wider">
                  Progreso del Servicio
                </h5>
                <div className="relative flex items-center justify-between">
                  {statusSteps.map((step, idx) => {
                    const isCompleted = idx <= currentStepIndex;
                    const isCurrent = idx === currentStepIndex;

                    return (
                      <div key={step.key} className="flex flex-col items-center flex-1 relative z-10">
                        <div
                          className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                            isCurrent
                              ? 'bg-[#B5739E] text-white ring-4 ring-[#F3E1EC] scale-110'
                              : isCompleted
                              ? 'bg-[#4A2545] text-[#FFFBFA]'
                              : 'bg-gray-200 text-gray-500'
                          }`}
                        >
                          {isCompleted ? '✓' : idx + 1}
                        </div>
                        <span
                          className={`text-[9px] text-center mt-2 font-medium max-w-[65px] ${
                            isCurrent ? 'text-[#4A2545] font-bold' : 'text-[#6B6B6B]'
                          }`}
                        >
                          {step.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Simulated Map Visual Card */}
              <div className="relative w-full h-48 rounded-2xl overflow-hidden border border-[#D4AF87]/40 shadow-inner bg-[#e5e3df] flex items-center justify-center">
                {/* Map background grid pattern */}
                <div className="absolute inset-0 bg-[radial-gradient(#b5739e_1px,transparent_1px)] [background-size:16px_16px] opacity-30" />
                
                {/* Simulated route line */}
                <svg className="absolute inset-0 w-full h-full">
                  <path
                    d="M 60 120 Q 180 40, 320 100 T 520 80"
                    fill="none"
                    stroke="#B5739E"
                    strokeWidth="4"
                    strokeDasharray="6 6"
                  />
                </svg>

                {/* Professional Marker Pin */}
                <div className="absolute top-1/2 left-1/3 -translate-y-1/2 animate-bounce flex flex-col items-center">
                  <img
                    src={activeBooking.assignedProfessional.avatar}
                    alt={activeBooking.assignedProfessional.name}
                    className="w-10 h-10 rounded-full object-cover border-2 border-[#4A2545] shadow-lg"
                    referrerPolicy="no-referrer"
                  />
                  <span className="bg-[#4A2545] text-white text-[9px] font-bold px-2 py-0.5 rounded-full mt-1">
                    {activeBooking.assignedProfessional.name}
                  </span>
                </div>

                {/* Destination Home Marker Pin */}
                <div className="absolute bottom-6 right-12 flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-[#D4AF87] flex items-center justify-center text-[#2E2E2E] shadow-lg">
                    🏠
                  </div>
                  <span className="bg-[#2E2E2E] text-white text-[9px] font-bold px-2 py-0.5 rounded-full mt-1">
                    Tu Domicilio
                  </span>
                </div>
              </div>

              {/* Assigned Professional Profile & Contact */}
              <div className="p-4 rounded-2xl border border-[#D4AF87]/30 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center space-x-3">
                  <img
                    src={activeBooking.assignedProfessional.avatar}
                    alt={activeBooking.assignedProfessional.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-[#D4AF87]"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h5 className="font-serif text-sm font-bold text-[#2E2E2E]">
                      {activeBooking.assignedProfessional.name}
                    </h5>
                    <p className="text-[11px] text-[#6B6B6B]">
                      {activeBooking.assignedProfessional.role}
                    </p>
                    <div className="flex items-center space-x-1 mt-0.5">
                      <GlowStarIcon size={12} color="#D4AF87" />
                      <span className="text-xs font-bold text-[#4A2545]">
                        {activeBooking.assignedProfessional.rating}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <a
                    href={`tel:${activeBooking.assignedProfessional.phone}`}
                    className="px-3 py-2 rounded-xl border border-[#4A2545] text-[#4A2545] text-xs font-bold hover:bg-[#F3E1EC] transition-colors"
                  >
                    📞 Llamar
                  </a>
                  <a
                    href={`https://wa.me/${activeBooking.assignedProfessional.phone.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition-colors"
                  >
                    💬 WhatsApp
                  </a>
                </div>
              </div>

              {/* Items Booked Summary */}
              <div className="space-y-2">
                <h5 className="text-xs font-bold text-[#4A2545] uppercase tracking-wider">
                  Detalles del Servicio Reservado
                </h5>
                <div className="space-y-2">
                  {activeBooking.items.map((it) => (
                    <div key={it.id} className="p-3 rounded-xl bg-[#F3E1EC]/40 flex justify-between items-center text-xs">
                      <div>
                        <p className="font-bold text-[#2E2E2E]">{it.service.name}</p>
                        <p className="text-[10px] text-[#6B6B6B]">
                          Programado para: {it.selectedDate} a las {it.selectedTime} hs
                        </p>
                      </div>
                      <span className="font-bold text-[#4A2545]">${it.totalPrice}</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

      </div>
    </div>
  );
};
