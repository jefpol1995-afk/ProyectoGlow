/**
 * GlowHome - Plataforma de Servicios de Belleza y Bienestar a Domicilio
 */

import React, { useState, useEffect } from 'react';
import { Service, Professional, CartItem, Booking, PointTransaction, UserProfile, BookingStatus } from './types';
import { Header } from './components/Header';
import { BannerSlider } from './components/BannerSlider';
import { ServicesSection } from './components/ServicesSection';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { CartModal } from './components/CartModal';
import { SpinWheelModal } from './components/SpinWheelModal';
import { BookingTracking } from './components/BookingTracking';
import { CheckoutModal } from './components/CheckoutModal';
import { WishlistSection } from './components/WishlistSection';
import { ProfessionalPanel } from './components/ProfessionalPanel';
import { MobileAdaptationModal } from './components/MobileAdaptationModal';
import { Footer } from './components/Footer';

// Fallback initial services if server API is initializing
const fallbackServices: Service[] = [
  {
    id: "srv-1",
    name: "Spa Manicure + Pedicure Rusa Semipermanente",
    category: "uñas",
    categoryLabel: "Uñas & Manicure",
    durationMinutes: 90,
    originalPrice: 45,
    discountPrice: 35,
    discountPercentage: 22,
    description: "Experiencia completa de exfoliación orgánica, hidratación profunda con parafina fría y esmaltado semipermanente de larga duración.",
    includes: ["Limpieza y limado", "Exfoliación con sales", "Esmaltado semipermanente"],
    image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80&w=600&h=400",
    recommendedProfessional: {
      id: "prof-2",
      name: "Camila Rodríguez",
      role: "Nail Artist Specialist",
      rating: 4.95,
      reviewsCount: 189,
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=300&h=300",
      bio: "Apasionada por la manicura rusa",
      specialties: ["Manicure Rusa"],
      location: "Centro & Sur",
      isAvailable: true,
      phone: "+593 99 876 5432"
    },
    isPopular: true,
    isWishlisted: true,
    isPromotion: true,
    rating: 4.97,
    reviewsCount: 230
  },
  {
    id: "srv-2",
    name: "Masaje Descontracturante Profundo con Aromaterapia",
    category: "masajes",
    categoryLabel: "Masajes & Wellness",
    durationMinutes: 60,
    originalPrice: 60,
    discountPrice: 48,
    discountPercentage: 20,
    description: "Sesión terapéutica para aliviar tensiones musculares acumuladas en espalda, cuello y hombros.",
    includes: ["Camilla portátil", "Aromaterapia bio", "Masaje descontracturante"],
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=600&h=400",
    recommendedProfessional: {
      id: "prof-3",
      name: "Mateo Silva",
      role: "Terapeuta Holístico & Masajista",
      rating: 4.99,
      reviewsCount: 210,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300&h=300",
      bio: "Certificado en masajes descontracturantes",
      specialties: ["Masaje Descontracturante"],
      location: "Cobertura Total",
      isAvailable: true,
      phone: "+593 98 444 3322"
    },
    isPopular: true,
    isWishlisted: false,
    isPromotion: true,
    rating: 4.99,
    reviewsCount: 185
  },
  {
    id: "srv-3",
    name: "Corte de Cabello & Brushing Estilo Glow",
    category: "cabello",
    categoryLabel: "Peluquería & Estilismo",
    durationMinutes: 75,
    originalPrice: 50,
    discountPrice: 40,
    discountPercentage: 20,
    description: "Diagnóstico capilar previo, lavado con champú nutritivo, corte personalizado y secado brushed fluido.",
    includes: ["Asesoría de visagismo", "Lavado Kerastase", "Brushing estilizado"],
    image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=600&h=400",
    recommendedProfessional: {
      id: "prof-1",
      name: "Valentina Mendoza",
      role: "Master Stylist & Colorista",
      rating: 4.98,
      reviewsCount: 142,
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300&h=300",
      bio: "Especialista en estilismo a domicilio",
      specialties: ["Corte Dama"],
      location: "Sector Norte & Valles",
      isAvailable: true,
      phone: "+593 99 123 4567"
    },
    isPopular: true,
    isWishlisted: true,
    isPromotion: false,
    rating: 4.96,
    reviewsCount: 160
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('inicio');
  const [services, setServices] = useState<Service[]>(fallbackServices);
  const [professionals, setProfessionals] = useState<Professional[]>([]);
  const [userProfile, setUserProfile] = useState<UserProfile>({
    id: 'usr-100',
    name: 'Sofía Benítez',
    email: 'sofia.benitez@example.com',
    phone: '+593 99 234 5678',
    address: 'Av. de los Granados N34-12 y Cumbayá',
    addressReference: 'Edificio Alambra, Apto 4B',
    glowPoints: 240,
    pointsHistory: [],
    wishlistIds: ['srv-1', 'srv-3']
  });

  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [pointsHistory, setPointsHistory] = useState<PointTransaction[]>([]);

  // Modals
  const [selectedDetailService, setSelectedDetailService] = useState<Service | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSpinWheelOpen, setIsSpinWheelOpen] = useState(false);
  const [isTrackingOpen, setIsTrackingOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isProfessionalPanelOpen, setIsProfessionalPanelOpen] = useState(false);
  const [isMobileGuideOpen, setIsMobileGuideOpen] = useState(false);

  // Fetch initial data from server API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [resSrv, resProf, resUsr, resBook, resPts] = await Promise.all([
          fetch('/api/servicios').then((r) => r.json()).catch(() => fallbackServices),
          fetch('/api/profesionales').then((r) => r.json()).catch(() => []),
          fetch('/api/usuario').then((r) => r.json()).catch(() => userProfile),
          fetch('/api/reservas').then((r) => r.json()).catch(() => []),
          fetch('/api/puntos').then((r) => r.json()).catch(() => ({ glowPoints: 240, history: [] }))
        ]);

        if (Array.isArray(resSrv) && resSrv.length > 0) setServices(resSrv);
        if (Array.isArray(resProf) && resProf.length > 0) setProfessionals(resProf);
        if (resUsr) setUserProfile(resUsr);
        if (Array.isArray(resBook)) setBookings(resBook);
        if (resPts) {
          if (resPts.glowPoints !== undefined) {
            setUserProfile((prev) => ({ ...prev, glowPoints: resPts.glowPoints }));
          }
          if (Array.isArray(resPts.history)) {
            setPointsHistory(resPts.history);
          }
        }
      } catch (err) {
        console.warn('Usando datos de reserva locales:', err);
      }
    };

    fetchData();
  }, []);

  // Handlers
  const handleToggleWishlist = async (serviceId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    let current = userProfile.wishlistIds || [];
    let updatedWishlist: string[];

    if (current.includes(serviceId)) {
      updatedWishlist = current.filter((id) => id !== serviceId);
    } else {
      updatedWishlist = [...current, serviceId];
    }

    setUserProfile((prev) => ({ ...prev, wishlistIds: updatedWishlist }));

    try {
      await fetch('/api/favoritos/toggle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ serviceId })
      });
    } catch (err) {
      console.error('Error enviando favorito al servidor:', err);
    }
  };

  const handleAddToCartQuick = (service: Service, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const prof = service.recommendedProfessional || professionals[0];
    const todayStr = new Date().toISOString().split('T')[0];

    const newItem: CartItem = {
      id: `cart-${Date.now()}-${Math.random()}`,
      service,
      selectedProfessional: prof,
      selectedDate: todayStr,
      selectedTime: '16:00',
      sessionsCount: 1,
      pricePerSession: service.discountPrice || service.originalPrice,
      totalPrice: service.discountPrice || service.originalPrice
    };

    setCartItems((prev) => [...prev, newItem]);
    setIsCartOpen(true);
  };

  const handleAddToCartCustom = (
    service: Service,
    professional: Professional,
    date: string,
    time: string,
    sessionsCount: number
  ) => {
    const pricePerSession = service.discountPrice || service.originalPrice;
    const newItem: CartItem = {
      id: `cart-${Date.now()}-${Math.random()}`,
      service,
      selectedProfessional: professional,
      selectedDate: date,
      selectedTime: time,
      sessionsCount,
      pricePerSession,
      totalPrice: pricePerSession * sessionsCount
    };

    setCartItems((prev) => [...prev, newItem]);
    setIsCartOpen(true);
  };

  const handleRemoveCartItem = (itemId: string) => {
    setCartItems((prev) => prev.filter((it) => it.id !== itemId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleUpdateCartItemDateTime = (itemId: string, date: string, time: string) => {
    setCartItems((prev) =>
      prev.map((it) => (it.id === itemId ? { ...it, selectedDate: date, selectedTime: time } : it))
    );
  };

  const handleRedeemPrize = async (prizeTitle: string, pointsCost: number) => {
    try {
      const res = await fetch('/api/puntos/canjear', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prizeTitle, pointsCost })
      });
      const data = await res.json();
      if (data.success) {
        setUserProfile((prev) => ({ ...prev, glowPoints: data.remainingPoints }));
        if (data.transaction) {
          setPointsHistory((prev) => [data.transaction, ...prev]);
        }
      }
    } catch (err) {
      console.error('Error canjeando puntos:', err);
    }
  };

  const handleCompleteBooking = async (bookingData: Partial<Booking>) => {
    try {
      const res = await fetch('/api/reservas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingData)
      });
      const createdBooking = await res.json();

      setBookings((prev) => [createdBooking, ...prev]);
      setCartItems([]);

      if (createdBooking.pointsEarned) {
        setUserProfile((prev) => ({
          ...prev,
          glowPoints: (prev.glowPoints || 0) + createdBooking.pointsEarned
        }));
        setPointsHistory((prev) => [
          {
            id: `pts-${Date.now()}`,
            date: new Date().toISOString().split('T')[0],
            points: createdBooking.pointsEarned,
            type: 'earn',
            description: `Reserva completada #${createdBooking.id}`
          },
          ...prev
        ]);
      }

      setIsTrackingOpen(true);
    } catch (err) {
      console.error('Error registrando reserva:', err);
    }
  };

  const handleUpdateProfessionalStatus = async (
    bookingId: string,
    status: BookingStatus,
    note: string
  ) => {
    try {
      const res = await fetch(`/api/reservas/${bookingId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, note })
      });
      const updated = await res.json();
      setBookings((prev) => prev.map((b) => (b.id === bookingId ? updated : b)));
    } catch (err) {
      console.error('Error actualizando estado:', err);
    }
  };

  const wishlistedServices = services.filter((s) => userProfile.wishlistIds?.includes(s.id));

  return (
    <div className="min-h-screen bg-[#FFFBFA] text-[#2E2E2E] flex flex-col font-sans">
      
      {/* Header Bar */}
      <Header
        glowPoints={userProfile.glowPoints || 0}
        cartCount={cartItems.length}
        wishlistCount={userProfile.wishlistIds?.length || 0}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        openCart={() => setIsCartOpen(true)}
        openSpinWheel={() => setIsSpinWheelOpen(true)}
        openTracking={() => setIsTrackingOpen(true)}
        openWishlist={() => setIsWishlistOpen(true)}
        openProfessionalPanel={() => setIsProfessionalPanelOpen(true)}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Banner Hero Slider */}
        <BannerSlider
          onCtaClick={(target) => {
            const el = document.getElementById(target === 'catalogo' ? 'seccion-catalogo' : 'seccion-promociones');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* Services Catalog & Sections */}
        <ServicesSection
          services={services}
          wishlistIds={userProfile.wishlistIds || []}
          onSelectService={(service) => setSelectedDetailService(service)}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCartQuick}
        />

      </main>

      {/* Footer */}
      <Footer
        onOpenMobileGuide={() => setIsMobileGuideOpen(true)}
        onOpenProfessionalPanel={() => setIsProfessionalPanelOpen(true)}
      />

      {/* Modals & Overlays */}
      <ServiceDetailModal
        service={selectedDetailService}
        professionals={professionals}
        onClose={() => setSelectedDetailService(null)}
        onAddToCartCustom={handleAddToCartCustom}
      />

      <CartModal
        isOpen={isCartOpen}
        cartItems={cartItems}
        onClose={() => setIsCartOpen(false)}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        onUpdateItemDateTime={handleUpdateCartItemDateTime}
        onProceedToCheckout={() => setIsCheckoutOpen(true)}
      />

      <SpinWheelModal
        isOpen={isSpinWheelOpen}
        glowPoints={userProfile.glowPoints || 0}
        pointsHistory={pointsHistory}
        onClose={() => setIsSpinWheelOpen(false)}
        onRedeemPrize={handleRedeemPrize}
      />

      <BookingTracking
        isOpen={isTrackingOpen}
        bookings={bookings}
        onClose={() => setIsTrackingOpen(false)}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        cartItems={cartItems}
        userAddress={userProfile.address}
        userPhone={userProfile.phone}
        onClose={() => setIsCheckoutOpen(false)}
        onCompleteBooking={handleCompleteBooking}
      />

      <WishlistSection
        isOpen={isWishlistOpen}
        wishlistServices={wishlistedServices}
        onClose={() => setIsWishlistOpen(false)}
        onRemoveFromWishlist={handleToggleWishlist}
        onMoveToCart={handleAddToCartQuick}
      />

      <ProfessionalPanel
        isOpen={isProfessionalPanelOpen}
        bookings={bookings}
        onClose={() => setIsProfessionalPanelOpen(false)}
        onUpdateStatus={handleUpdateProfessionalStatus}
      />

      <MobileAdaptationModal
        isOpen={isMobileGuideOpen}
        onClose={() => setIsMobileGuideOpen(false)}
      />

    </div>
  );
}
