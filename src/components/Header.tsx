import React, { useState, useEffect } from 'react';
import { 
  GlowSparkleIcon, 
  GlowHeartIcon, 
  GlowCartIcon, 
  GlowWheelIcon, 
  GlowMenuIcon, 
  GlowCloseIcon, 
  GlowUserIcon,
  GlowCalendarIcon,
  GlowLocationPinIcon
} from './GlowIcons';

interface HeaderProps {
  glowPoints: number;
  cartCount: number;
  wishlistCount: number;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  openCart: () => void;
  openSpinWheel: () => void;
  openTracking: () => void;
  openWishlist: () => void;
  openProfessionalPanel: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  glowPoints,
  cartCount,
  wishlistCount,
  activeTab,
  setActiveTab,
  openCart,
  openSpinWheel,
  openTracking,
  openWishlist,
  openProfessionalPanel
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    
    if (tabId === 'catalogo') {
      const el = document.getElementById('seccion-catalogo');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (tabId === 'promociones') {
      const el = document.getElementById('seccion-promociones');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (tabId === 'populares') {
      const el = document.getElementById('seccion-solicitados');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
      isScrolled ? 'glass-nav shadow-sm py-3' : 'bg-transparent py-4'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo Brand */}
          <button 
            onClick={() => handleNavClick('inicio')} 
            className="flex items-center space-x-2.5 text-left group focus:outline-none"
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#4A2545] to-[#B5739E] flex items-center justify-center text-[#FFFBFA] shadow-md group-hover:scale-105 transition-transform">
              <GlowSparkleIcon size={22} color="#D4AF87" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-2xl font-bold text-[#4A2545] tracking-tight leading-none">
                GlowHome
              </span>
              <span className="text-[10px] font-medium tracking-widest text-[#B5739E] uppercase mt-0.5">
                Belleza & Bienestar
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2 bg-white/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-[#D4AF87]/20 shadow-xs">
            <button
              onClick={() => handleNavClick('inicio')}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                activeTab === 'inicio' ? 'bg-[#4A2545] text-[#FFFBFA]' : 'text-[#2E2E2E] hover:text-[#B5739E]'
              }`}
            >
              Inicio
            </button>
            <button
              onClick={() => handleNavClick('catalogo')}
              className="px-3 py-1.5 rounded-full text-xs font-semibold text-[#2E2E2E] hover:text-[#B5739E] transition-colors"
            >
              Catálogo
            </button>
            <button
              onClick={() => handleNavClick('promociones')}
              className="px-3 py-1.5 rounded-full text-xs font-semibold text-[#2E2E2E] hover:text-[#B5739E] transition-colors"
            >
              Promociones
            </button>
            <button
              onClick={() => handleNavClick('populares')}
              className="px-3 py-1.5 rounded-full text-xs font-semibold text-[#2E2E2E] hover:text-[#B5739E] transition-colors"
            >
              Más Solicitados
            </button>
          </nav>

          {/* Action Buttons & Badges */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            
            {/* GlowPoints Counter Badge */}
            <button
              onClick={openSpinWheel}
              className="flex items-center space-x-1.5 bg-gradient-to-r from-[#F3E1EC] to-[#FFFBFA] border border-[#D4AF87]/50 px-3 py-1.5 rounded-full hover:shadow-md transition-all group"
              title="GlowPoints Acumulados - Haz clic para girar la ruleta"
            >
              <div className="w-5 h-5 rounded-full bg-[#4A2545] flex items-center justify-center text-[#D4AF87] group-hover:rotate-45 transition-transform">
                <GlowWheelIcon size={12} color="#D4AF87" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[10px] uppercase font-bold text-[#4A2545] leading-none">
                  {glowPoints} Pts
                </span>
                <span className="text-[8px] text-[#B5739E] leading-none font-medium">
                  Ruleta Glow
                </span>
              </div>
            </button>

            {/* Tracking 'On The Way' */}
            <button
              onClick={openTracking}
              className="p-2 rounded-full text-[#4A2545] hover:bg-[#F3E1EC] transition-colors relative"
              title="Seguimiento de Reservas en tiempo real"
            >
              <GlowLocationPinIcon size={20} color="#4A2545" />
              <span className="absolute top-1 right-1 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#B5739E] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#B5739E]"></span>
              </span>
            </button>

            {/* Wishlist Button */}
            <button
              onClick={openWishlist}
              className="p-2 rounded-full text-[#4A2545] hover:bg-[#F3E1EC] transition-colors relative"
              title="Favoritos"
            >
              <GlowHeartIcon size={20} color="#4A2545" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#B5739E] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={openCart}
              className="relative glow-gradient-btn px-3.5 py-2 rounded-full flex items-center space-x-2 text-xs font-semibold"
            >
              <GlowCartIcon size={18} color="#FFFBFA" />
              <span className="hidden sm:inline">Carrito</span>
              {cartCount > 0 && (
                <span className="bg-[#D4AF87] text-[#2E2E2E] text-[10px] font-extrabold px-1.5 py-0.5 rounded-full">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Professional Panel Shortcut */}
            <button
              onClick={openProfessionalPanel}
              className="hidden lg:flex items-center space-x-1.5 text-xs text-[#6B6B6B] hover:text-[#4A2545] px-2 py-1.5 rounded-lg border border-dashed border-[#D4AF87]/40 hover:border-[#4A2545] transition-colors"
              title="Panel para Profesionales"
            >
              <GlowUserIcon size={14} color="currentColor" />
              <span>Soy Pro</span>
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl text-[#4A2545] hover:bg-[#F3E1EC] focus:outline-none"
              aria-label="Abrir menú"
            >
              {mobileMenuOpen ? <GlowCloseIcon size={24} /> : <GlowMenuIcon size={24} />}
            </button>

          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-modal border-t border-[#B5739E]/20 bg-[#FFFBFA]/95 backdrop-blur-xl animate-fade-in px-4 py-6 mt-2 shadow-lg">
          <div className="flex flex-col space-y-3">
            <button
              onClick={() => handleNavClick('inicio')}
              className="flex items-center space-x-3 p-3 rounded-xl hover:bg-[#F3E1EC] text-left font-serif font-semibold text-[#4A2545]"
            >
              <GlowSparkleIcon size={18} color="#4A2545" />
              <span>Inicio</span>
            </button>
            <button
              onClick={() => handleNavClick('catalogo')}
              className="flex items-center space-x-3 p-3 rounded-xl hover:bg-[#F3E1EC] text-left font-medium text-[#2E2E2E]"
            >
              <GlowCalendarIcon size={18} color="#B5739E" />
              <span>Catálogo de Servicios</span>
            </button>
            <button
              onClick={() => handleNavClick('promociones')}
              className="flex items-center space-x-3 p-3 rounded-xl hover:bg-[#F3E1EC] text-left font-medium text-[#2E2E2E]"
            >
              <GlowSparkleIcon size={18} color="#D4AF87" />
              <span>Promociones Especiales</span>
            </button>
            <button
              onClick={() => { openWishlist(); setMobileMenuOpen(false); }}
              className="flex items-center justify-between p-3 rounded-xl hover:bg-[#F3E1EC] text-left font-medium text-[#2E2E2E]"
            >
              <div className="flex items-center space-x-3">
                <GlowHeartIcon size={18} color="#B5739E" />
                <span>Mis Favoritos</span>
              </div>
              <span className="text-xs bg-[#B5739E] text-white px-2 py-0.5 rounded-full">
                {wishlistCount}
              </span>
            </button>
            <button
              onClick={() => { openTracking(); setMobileMenuOpen(false); }}
              className="flex items-center space-x-3 p-3 rounded-xl hover:bg-[#F3E1EC] text-left font-medium text-[#2E2E2E]"
            >
              <GlowLocationPinIcon size={18} color="#4A2545" />
              <span>Seguimiento GlowHome On The Way</span>
            </button>
            <button
              onClick={() => { openSpinWheel(); setMobileMenuOpen(false); }}
              className="flex items-center space-x-3 p-3 rounded-xl hover:bg-[#F3E1EC] text-left font-medium text-[#4A2545]"
            >
              <GlowWheelIcon size={18} color="#D4AF87" />
              <span>Ruleta de Puntos GlowPoints ({glowPoints} Pts)</span>
            </button>
            <button
              onClick={() => { openProfessionalPanel(); setMobileMenuOpen(false); }}
              className="flex items-center space-x-3 p-3 rounded-xl bg-[#F3E1EC]/60 text-left text-xs font-semibold text-[#4A2545] border border-[#B5739E]/20"
            >
              <GlowUserIcon size={16} color="#4A2545" />
              <span>Acceso Panel Profesional</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
