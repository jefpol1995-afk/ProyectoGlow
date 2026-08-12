import React, { useState } from 'react';
import { Booking, BookingStatus } from '../types';
import { GlowCloseIcon, GlowUserIcon, GlowCalendarIcon, GlowLocationPinIcon, GlowStarIcon } from './GlowIcons';

interface ProfessionalPanelProps {
  isOpen: boolean;
  bookings: Booking[];
  onClose: () => void;
  onUpdateStatus: (bookingId: string, status: BookingStatus, note: string) => Promise<void>;
}

export const ProfessionalPanel: React.FC<ProfessionalPanelProps> = ({
  isOpen,
  bookings,
  onClose,
  onUpdateStatus
}) => {
  const [selectedBookingId, setSelectedBookingId] = useState<string | null>(null);
  const [statusNote, setStatusNote] = useState<string>('');
  const [isUpdating, setIsUpdating] = useState(false);

  if (!isOpen) return null;

  const handleStatusChange = async (bookingId: string, newStatus: BookingStatus) => {
    setIsUpdating(true);
    await onUpdateStatus(bookingId, newStatus, statusNote || `Estado actualizado a ${newStatus}`);
    setIsUpdating(false);
    setStatusNote('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div onClick={onClose} className="fixed inset-0 glass-modal transition-opacity animate-fade-in" />

      <div className="relative w-full max-w-3xl bg-[#FFFBFA] rounded-3xl shadow-2xl border border-[#D4AF87]/30 z-10 overflow-hidden my-6 animate-pop-in flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-[#4A2545] to-[#2E2E2E] text-[#FFFBFA] flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-[#D4AF87]/20 flex items-center justify-center text-[#D4AF87]">
              <GlowUserIcon size={20} color="#D4AF87" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-extrabold tracking-widest text-[#D4AF87]">
                GlowHome Partner
              </span>
              <h3 className="font-serif text-xl font-bold">Panel del Profesional</h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-[#FFFBFA] flex items-center justify-center transition-all"
          >
            <GlowCloseIcon size={18} />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          <div className="p-4 rounded-2xl bg-[#F3E1EC]/40 border border-[#B5739E]/20 text-xs text-[#4A2545] flex items-center justify-between">
            <div>
              <p className="font-bold">Bienvenido, Profesional Verificado</p>
              <p className="text-[11px] text-[#6B6B6B]">
                Gestiona tus citas a domicilio asignadas del día y actualiza tu estado en tiempo real.
              </p>
            </div>
            <span className="bg-emerald-600 text-white font-extrabold text-[10px] px-2.5 py-1 rounded-full uppercase">
              ● En línea
            </span>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs font-bold text-[#4A2545] uppercase tracking-wider">
              Reservas Asignadas Hoy
            </h4>

            {bookings.length === 0 ? (
              <p className="text-center text-xs text-[#6B6B6B] py-8">
                No tienes reservas asignadas actualmente.
              </p>
            ) : (
              bookings.map((booking) => (
                <div
                  key={booking.id}
                  className="p-5 rounded-2xl border border-[#D4AF87]/30 bg-white shadow-xs space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#F3E1EC] pb-3">
                    <div>
                      <span className="text-[10px] font-bold text-[#B5739E] uppercase tracking-wider">
                        Reserva N° {booking.id}
                      </span>
                      <h5 className="font-serif text-base font-bold text-[#2E2E2E]">
                        Cliente: Sofía Benítez
                      </h5>
                      <p className="text-xs text-[#6B6B6B] flex items-center space-x-1 mt-0.5">
                        <GlowLocationPinIcon size={12} color="#4A2545" />
                        <span>{booking.userAddress} ({booking.addressReference})</span>
                      </p>
                    </div>

                    <div className="text-left sm:text-right">
                      <span className="text-xs font-extrabold text-[#4A2545] block">
                        ${booking.totalAmount}
                      </span>
                      <span className="text-[10px] bg-[#4A2545] text-white px-2 py-0.5 rounded-full font-bold uppercase">
                        {booking.status.replace('_', ' ')}
                      </span>
                    </div>
                  </div>

                  {/* Services list */}
                  <div className="space-y-1">
                    {booking.items.map((it) => (
                      <div key={it.id} className="text-xs flex justify-between text-[#6B6B6B]">
                        <span>• {it.service.name}</span>
                        <span>{it.selectedTime} hs</span>
                      </div>
                    ))}
                  </div>

                  {/* Action status buttons */}
                  <div className="pt-2 border-t border-[#F3E1EC] space-y-2">
                    <p className="text-[11px] font-bold text-[#4A2545]">Cambiar Estado del Servicio:</p>
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => handleStatusChange(booking.id, 'en_camino')}
                        disabled={isUpdating}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                          booking.status === 'en_camino'
                            ? 'bg-[#4A2545] text-white'
                            : 'bg-[#F3E1EC] text-[#4A2545] hover:bg-[#B5739E] hover:text-white'
                        }`}
                      >
                        🚗 En Camino
                      </button>

                      <button
                        onClick={() => handleStatusChange(booking.id, 'servicio_en_curso')}
                        disabled={isUpdating}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                          booking.status === 'servicio_en_curso'
                            ? 'bg-[#4A2545] text-white'
                            : 'bg-[#F3E1EC] text-[#4A2545] hover:bg-[#B5739E] hover:text-white'
                        }`}
                      >
                        💅 Servicio en Curso
                      </button>

                      <button
                        onClick={() => handleStatusChange(booking.id, 'completado')}
                        disabled={isUpdating}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                          booking.status === 'completado'
                            ? 'bg-emerald-600 text-white'
                            : 'bg-emerald-100 text-emerald-800 hover:bg-emerald-600 hover:text-white'
                        }`}
                      >
                        ✅ Marcar Completado
                      </button>
                    </div>
                  </div>

                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
