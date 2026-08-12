import React, { useEffect } from 'react';
import { GlowCloseIcon, GlowSparkleIcon } from './GlowIcons';

interface MobileAdaptationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileAdaptationModal: React.FC<MobileAdaptationModalProps> = ({
  isOpen,
  onClose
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

      <div className="relative w-full max-w-2xl bg-[#FFFBFA] rounded-3xl shadow-2xl border border-[#D4AF87]/30 z-10 overflow-hidden my-6 animate-pop-in flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-[#4A2545] to-[#B5739E] text-[#FFFBFA] flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center">
              <GlowSparkleIcon size={20} color="#D4AF87" />
            </div>
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#D4AF87]">
                Arquitectura Móvil
              </span>
              <h3 className="font-serif text-xl font-bold">Adaptación a React Native & Capacitor</h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-[#FFFBFA] flex items-center justify-center transition-all"
          >
            <GlowCloseIcon size={18} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-5 text-xs text-[#2E2E2E]">
          
          <div className="p-4 rounded-2xl bg-[#F3E1EC]/50 border border-[#B5739E]/30 space-y-1">
            <p className="font-bold text-[#4A2545] text-sm">
              📱 Estrategia de Reutilización de Código
            </p>
            <p className="text-[#6B6B6B]">
              Los componentes y lógica de negocio creados en esta versión web de GlowHome están diseñados modularmente con TypeScript para compilarse directamente hacia iOS y Android.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="font-bold text-[#4A2545] text-sm uppercase tracking-wider">
              1. Envoltorio Nativo con Capacitor (Recomendado)
            </h4>
            <p className="text-[#6B6B6B]">
              Permite convertir la app React existente en aplicaciones nativas para Google Play Store y Apple App Store con 100% de código compartido.
            </p>
            <div className="bg-[#2E2E2E] text-[#F3E1EC] p-3 rounded-xl font-mono text-[11px] space-y-1">
              <p className="text-[#D4AF87]"># Instalación en el proyecto GlowHome:</p>
              <p>npm install @capacitor/core @capacitor/cli @capacitor/push-notifications</p>
              <p>npx cap init GlowHome ec.glowhome.app</p>
              <p>npx cap add android && npx cap add ios</p>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-bold text-[#4A2545] text-sm uppercase tracking-wider">
              2. Notificaciones Push para "GlowHome On The Way"
            </h4>
            <p className="text-[#6B6B6B]">
              Integrelas en la transición de estado cuando el especialista actualiza su ubicación:
            </p>
            <div className="bg-[#2E2E2E] text-[#F3E1EC] p-3 rounded-xl font-mono text-[11px]">
              <p className="text-[#D4AF87]">// Ejemplo en React / Capacitor Push Notifications:</p>
              <p className="text-emerald-400">PushNotifications.addListener('pushNotificationReceived', (notification) =&gt; &#123;</p>
              <p>&nbsp;&nbsp;console.log('Notificación recibida: ' + notification.title);</p>
              <p className="text-emerald-400">&#125;);</p>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-bold text-[#4A2545] text-sm uppercase tracking-wider">
              3. Portabilidad a React Native
            </h4>
            <ul className="list-disc list-inside space-y-1 text-[#6B6B6B]">
              <li>Mantiene las mismas interfaces en <code className="bg-[#F3E1EC] px-1 rounded">/src/types.ts</code>.</li>
              <li>Sustituye elementos <code className="bg-[#F3E1EC] px-1 rounded">&lt;div&gt;</code> por <code className="bg-[#F3E1EC] px-1 rounded">&lt;View&gt;</code> y <code className="bg-[#F3E1EC] px-1 rounded">&lt;Text&gt;</code>.</li>
              <li>Reutiliza todos los endpoints Express de <code className="bg-[#F3E1EC] px-1 rounded">server.ts</code>.</li>
            </ul>
          </div>

        </div>

      </div>
    </div>
  );
};
