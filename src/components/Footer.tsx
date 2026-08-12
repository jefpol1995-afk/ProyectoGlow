import React from 'react';
import { GlowSparkleIcon, GlowLocationPinIcon } from './GlowIcons';

interface FooterProps {
  onOpenMobileGuide: () => void;
  onOpenProfessionalPanel: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenMobileGuide,
  onOpenProfessionalPanel
}) => {
  const operatingHours = [
    { days: 'Lunes a Viernes', hours: '07:00 - 21:00 hs' },
    { days: 'Sábados', hours: '08:00 - 20:00 hs' },
    { days: 'Domingos y Feriados', hours: '09:00 - 18:00 hs' }
  ];

  return (
    <footer className="bg-[#4A2545] text-[#FFFBFA] mt-24 border-t border-[#D4AF87]/30 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="w-10 h-10 rounded-2xl bg-[#D4AF87] flex items-center justify-center text-[#4A2545] shadow-md">
                <GlowSparkleIcon size={22} color="#4A2545" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold text-[#FFFBFA] tracking-tight leading-none">
                  GlowHome
                </span>
                <span className="text-[10px] font-medium tracking-widest text-[#D4AF87] uppercase mt-0.5">
                  Belleza & Bienestar
                </span>
              </div>
            </div>

            <p className="text-xs text-[#F3E1EC]/80 leading-relaxed">
              La plataforma líder de servicios de belleza, estética y spa a domicilio con profesionales certificados que transforman tu espacio en un oasis de relajación.
            </p>

            <button
              onClick={onOpenMobileGuide}
              className="inline-flex items-center space-x-2 bg-[#D4AF87]/20 hover:bg-[#D4AF87]/30 text-[#D4AF87] text-xs font-semibold px-3 py-2 rounded-xl border border-[#D4AF87]/40 transition-colors"
            >
              <span>📱 App Android & iOS (Docs)</span>
            </button>
          </div>

          {/* Operating Schedule */}
          <div className="space-y-3">
            <h4 className="font-serif text-base font-bold text-[#D4AF87]">
              Horarios de Atención
            </h4>
            <div className="space-y-2 text-xs text-[#F3E1EC]/90">
              {operatingHours.map((sched, idx) => (
                <div key={idx} className="flex flex-col border-b border-[#63325c] pb-1.5">
                  <span className="font-bold text-[#FFFBFA]">{sched.days}</span>
                  <span className="text-[11px] text-[#D4AF87]">{sched.hours}</span>
                </div>
              ))}
            </div>
            <p className="text-[10px] text-[#F3E1EC]/60 italic">
              * Reservas bajo agenda confirmada previa.
            </p>
          </div>

          {/* Coverage Map Embedded */}
          <div className="space-y-3 lg:col-span-2">
            <div className="flex items-center space-x-2">
              <GlowLocationPinIcon size={18} color="#D4AF87" />
              <h4 className="font-serif text-base font-bold text-[#D4AF87]">
                Zona de Cobertura de Atención
              </h4>
            </div>

            <div className="w-full h-40 rounded-2xl overflow-hidden border border-[#D4AF87]/30 shadow-md">
              <iframe
                title="Zona de Cobertura GlowHome"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15959.18342125556!2d-78.48333!3d-0.18065!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91d59a70f7233261%3A0x33e5c9429788f219!2sQuito%2C%20Ecuador!5e0!3m2!1ses!2sec!4v1700000000000!5m2!1ses!2sec"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <p className="text-[11px] text-[#F3E1EC]/70">
              Atención directa en zonas centro, norte, sur y valles con profesionales independientes equipados.
            </p>
          </div>

        </div>

        {/* Bottom Social & Legal Bar */}
        <div className="pt-8 border-t border-[#63325c] flex flex-col sm:flex-row items-center justify-between text-xs text-[#F3E1EC]/70 gap-4">
          <p>© {new Date().getFullYear()} GlowHome Ecuador. Todos los derechos reservados.</p>
          
          <div className="flex items-center space-x-6">
            <button onClick={onOpenProfessionalPanel} className="hover:text-[#D4AF87] transition-colors">
              Portal Profesional
            </button>
            <span className="hover:text-[#D4AF87] cursor-pointer">Términos & Condiciones</span>
            <span className="hover:text-[#D4AF87] cursor-pointer">Privacidad</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
