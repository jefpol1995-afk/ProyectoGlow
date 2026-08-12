import React, { useState, useEffect } from 'react';
import { PointTransaction } from '../types';
import { GlowCloseIcon, GlowWheelIcon, GlowSparkleIcon } from './GlowIcons';

interface SpinWheelModalProps {
  isOpen: boolean;
  glowPoints: number;
  pointsHistory: PointTransaction[];
  onClose: () => void;
  onRedeemPrize: (prizeTitle: string, pointsCost: number) => Promise<void>;
}

const prizes = [
  { id: 'p1', title: '20% OFF Masaje Relajante', color: '#4A2545', cost: 50 },
  { id: 'p2', title: '15% OFF Spa Manicure', color: '#B5739E', cost: 50 },
  { id: 'p3', title: '¡Gratis! Exfoliación Manos', color: '#D4AF87', cost: 50 },
  { id: 'p4', title: '25% OFF Corte & Brushing', color: '#63325c', cost: 50 },
  { id: 'p5', title: 'Bonus +30 GlowPoints', color: '#c98bb3', cost: 50 },
  { id: 'p6', title: '20% OFF Barbería Executive', color: '#2E2E2E', cost: 50 }
];

export const SpinWheelModal: React.FC<SpinWheelModalProps> = ({
  isOpen,
  glowPoints,
  pointsHistory,
  onClose,
  onRedeemPrize
}) => {
  const [activeTab, setActiveTab] = useState<'ruleta' | 'historial'>('ruleta');
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [wonPrize, setWonPrize] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const spinCost = 50;

  const handleSpin = async () => {
    if (isSpinning) return;
    if (glowPoints < spinCost) {
      setErrorMessage(`Necesitas al menos ${spinCost} GlowPoints para girar la ruleta.`);
      return;
    }

    setErrorMessage(null);
    setWonPrize(null);
    setIsSpinning(true);

    // Randomize winning index
    const prizeIndex = Math.floor(Math.random() * prizes.length);
    const prize = prizes[prizeIndex];

    // Calculate degrees: minimum 5 full rotations (1800 deg) + offset
    const segmentDegree = 360 / prizes.length;
    const targetDegree = 3600 + (360 - (prizeIndex * segmentDegree + segmentDegree / 2));

    setRotation(targetDegree);

    setTimeout(async () => {
      setIsSpinning(false);
      setWonPrize(prize.title);
      await onRedeemPrize(prize.title, spinCost);
    }, 4500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div onClick={onClose} className="fixed inset-0 glass-modal transition-opacity animate-fade-in" />

      <div className="relative w-full max-w-xl bg-[#FFFBFA] rounded-3xl shadow-2xl border border-[#D4AF87]/30 z-10 overflow-hidden my-6 animate-pop-in flex flex-col">
        
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-[#4A2545] to-[#B5739E] text-[#FFFBFA] flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-[#D4AF87]/30 flex items-center justify-center text-[#D4AF87]">
              <GlowWheelIcon size={22} color="#D4AF87" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold">Ruleta GlowPoints</h3>
              <p className="text-xs text-[#F3E1EC]/90">
                Tienes <strong className="text-[#D4AF87]">{glowPoints}</strong> Pts acumulados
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

        {/* Navigation Tabs */}
        <div className="flex border-b border-[#D4AF87]/20 bg-[#F3E1EC]/30">
          <button
            onClick={() => setActiveTab('ruleta')}
            className={`flex-1 py-3 text-xs font-bold transition-colors ${
              activeTab === 'ruleta'
                ? 'text-[#4A2545] border-b-2 border-[#4A2545] bg-white'
                : 'text-[#6B6B6B] hover:text-[#4A2545]'
            }`}
          >
            🎡 Girar Ruleta (50 Pts)
          </button>
          <button
            onClick={() => setActiveTab('historial')}
            className={`flex-1 py-3 text-xs font-bold transition-colors ${
              activeTab === 'historial'
                ? 'text-[#4A2545] border-b-2 border-[#4A2545] bg-white'
                : 'text-[#6B6B6B] hover:text-[#4A2545]'
            }`}
          >
            📜 Historial de Puntos
          </button>
        </div>

        {/* Tab Body */}
        <div className="p-6">
          {activeTab === 'ruleta' ? (
            <div className="flex flex-col items-center space-y-6">
              
              {/* Spin Wheel Graphic Container */}
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center">
                
                {/* Pointer Arrow */}
                <div className="absolute -top-3 z-20 w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[20px] border-t-[#D4AF87] drop-shadow-md" />

                {/* Rotating Wheel Canvas */}
                <div
                  className="w-full h-full rounded-full border-4 border-[#D4AF87] shadow-xl relative overflow-hidden transition-transform duration-4500 ease-[cubic-bezier(0.15,0.9,0.2,1)]"
                  style={{ transform: `rotate(${rotation}deg)` }}
                >
                  {prizes.map((p, idx) => {
                    const angle = 360 / prizes.length;
                    const rotateVal = idx * angle;
                    return (
                      <div
                        key={p.id}
                        className="absolute inset-0 origin-center flex items-center justify-center text-center p-2 text-[#FFFBFA] text-[10px] font-bold"
                        style={{
                          backgroundColor: p.color,
                          clipPath: 'polygon(50% 50%, 0 0, 100% 0)',
                          transform: `rotate(${rotateVal}deg)`
                        }}
                      >
                        <span className="mt-4 transform -rotate-90 block max-w-[80px]">
                          {p.title}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Center Button */}
                <div className="absolute w-14 h-14 rounded-full bg-[#FFFBFA] border-2 border-[#D4AF87] shadow-md flex items-center justify-center z-20">
                  <GlowSparkleIcon size={24} color="#4A2545" />
                </div>
              </div>

              {/* Error or Won Prize Notification */}
              {errorMessage && (
                <p className="text-xs font-semibold text-red-600 bg-red-50 p-2.5 rounded-xl text-center w-full">
                  {errorMessage}
                </p>
              )}

              {wonPrize && (
                <div className="p-4 bg-[#F3E1EC] rounded-2xl border border-[#B5739E]/40 text-center space-y-1 animate-pop-in w-full">
                  <p className="text-xs font-extrabold text-[#4A2545] uppercase tracking-wider">
                    🎉 ¡Felicidades! Has ganado:
                  </p>
                  <p className="font-serif text-lg font-bold text-[#B5739E]">
                    {wonPrize}
                  </p>
                  <p className="text-[10px] text-[#6B6B6B]">
                    El beneficio ha sido registrado en tu cuenta y se aplicará en tu próxima reserva.
                  </p>
                </div>
              )}

              {/* Spin Action Button */}
              <button
                onClick={handleSpin}
                disabled={isSpinning}
                className={`glow-gold-btn w-full py-3.5 rounded-2xl text-sm font-bold tracking-wide shadow-lg ${
                  isSpinning ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {isSpinning ? '¡Girando la suerte Glow!...' : 'Girar Ruleta (50 GlowPoints)'}
              </button>

            </div>
          ) : (
            <div className="space-y-3 max-h-80 overflow-y-auto">
              {pointsHistory.length === 0 ? (
                <p className="text-center text-xs text-[#6B6B6B] py-8">
                  Aún no tienes movimientos registrados de puntos.
                </p>
              ) : (
                pointsHistory.map((tx) => (
                  <div
                    key={tx.id}
                    className="p-3 rounded-xl border border-[#D4AF87]/20 bg-white flex items-center justify-between text-xs"
                  >
                    <div className="space-y-0.5">
                      <p className="font-bold text-[#2E2E2E]">{tx.description}</p>
                      <p className="text-[10px] text-[#6B6B6B]">{tx.date}</p>
                    </div>
                    <span
                      className={`font-extrabold text-sm ${
                        tx.type === 'earn' ? 'text-emerald-600' : 'text-[#B5739E]'
                      }`}
                    >
                      {tx.type === 'earn' ? `+${tx.points}` : tx.points} pts
                    </span>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
