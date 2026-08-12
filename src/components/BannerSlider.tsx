import React, { useState, useEffect } from 'react';
import { GlowSparkleIcon } from './GlowIcons';

interface BannerSlide {
  id: string;
  image: string;
  badge: string;
  title: string;
  subtitle: string;
  ctaPrimary: string;
  ctaSecondary: string;
}

const bannerSlides: BannerSlide[] = [
  {
    id: 'slide-1',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1600&h=700',
    badge: 'Experiencia Spa a Domicilio',
    title: 'El Lujo y el Bienestar Llegan a Tu Hogar',
    subtitle: 'Estilistas, manicuristas, masajistas y barberos profesionales verificados en la comodidad de tu sala.',
    ctaPrimary: 'Reserva Ahora',
    ctaSecondary: 'Ver Catálogo'
  },
  {
    id: 'slide-2',
    image: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=1600&h=700',
    badge: 'Relax & Desconexión Total',
    title: 'Masajes Terapéuticos & Piedras Volcánicas',
    subtitle: 'Transforma tu habitación en un santuario holístico de calma. Camilla portátil, música y aceites bio incluidos.',
    ctaPrimary: 'Explorar Masajes',
    ctaSecondary: 'Conocer Profesionales'
  },
  {
    id: 'slide-3',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1600&h=700',
    badge: 'Manicure Rusa & Nail Art',
    title: 'Uñas Perfectas Sin Salir de Casa',
    subtitle: 'Esmaltado semipermanente de larga duración y tratamiento hidratante con cera fría de almendras.',
    ctaPrimary: 'Reservar Manicure',
    ctaSecondary: 'GlowPoints Club'
  }
];

interface BannerSliderProps {
  onCtaClick: (target: 'catalogo' | 'promociones') => void;
}

export const BannerSlider: React.FC<BannerSliderProps> = ({ onCtaClick }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % bannerSlides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % bannerSlides.length);
  };

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + bannerSlides.length) % bannerSlides.length);
  };

  const currentSlide = bannerSlides[currentIndex];

  return (
    <div 
      className="relative w-full h-[520px] sm:h-[580px] lg:h-[620px] overflow-hidden rounded-3xl shadow-xl mt-16 sm:mt-20 group"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Slide Image with Smooth Transition */}
      {bannerSlides.map((slide, idx) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover object-center scale-105 transition-transform duration-10000 ease-linear group-hover:scale-100"
            referrerPolicy="no-referrer"
          />
          {/* Elegant Dark Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#4A2545]/90 via-[#4A2545]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#4A2545]/80 via-transparent to-transparent" />
        </div>
      ))}

      {/* Slide Content Overlay */}
      <div className="relative z-20 max-w-7xl h-full mx-auto px-6 sm:px-12 lg:px-16 flex flex-col justify-center items-start text-[#FFFBFA]">
        <div className="max-w-2xl space-y-4 animate-fade-in">
          
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-[#D4AF87]/25 backdrop-blur-md border border-[#D4AF87]/40 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide text-[#FFFBFA]">
            <GlowSparkleIcon size={14} color="#D4AF87" />
            <span>{currentSlide.badge}</span>
          </div>

          {/* Title */}
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-[#FFFBFA] drop-shadow-sm">
            {currentSlide.title}
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-[#F3E1EC]/90 font-sans font-normal leading-relaxed max-w-xl">
            {currentSlide.subtitle}
          </p>

          {/* CTA Buttons */}
          <div className="pt-4 flex flex-wrap gap-3 sm:gap-4 items-center">
            <button
              onClick={() => onCtaClick('catalogo')}
              className="glow-gradient-btn px-6 py-3.5 rounded-full font-semibold text-sm flex items-center space-x-2 shadow-lg"
            >
              <span>{currentSlide.ctaPrimary}</span>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>

            <button
              onClick={() => onCtaClick('promociones')}
              className="bg-white/20 hover:bg-white/30 backdrop-blur-md text-[#FFFBFA] border border-white/40 px-6 py-3.5 rounded-full font-semibold text-sm transition-all"
            >
              {currentSlide.ctaSecondary}
            </button>
          </div>

        </div>
      </div>

      {/* Arrow Navigation Controls */}
      <button
        onClick={goToPrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur-md text-[#FFFBFA] flex items-center justify-center opacity-80 group-hover:opacity-100 transition-all border border-white/30 hover:scale-110"
        aria-label="Anterior slide"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        onClick={goToNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur-md text-[#FFFBFA] flex items-center justify-center opacity-80 group-hover:opacity-100 transition-all border border-white/30 hover:scale-110"
        aria-label="Siguiente slide"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dot Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center space-x-2">
        {bannerSlides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              idx === currentIndex ? 'w-8 bg-[#D4AF87]' : 'w-2.5 bg-white/50 hover:bg-white'
            }`}
            aria-label={`Ir al slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
};
