export interface Professional {
  id: string;
  name: string;
  role: string; // e.g. "Especialista en Manicure & Nail Art"
  rating: number; // e.g. 4.9
  reviewsCount: number;
  avatar: string;
  bio: string;
  specialties: string[];
  location: string;
  isAvailable: boolean;
  phone: string;
}

export interface Service {
  id: string;
  name: string;
  category: 'uñas' | 'cabello' | 'masajes' | 'barberia';
  categoryLabel: string;
  durationMinutes: number;
  originalPrice: number;
  discountPrice?: number;
  discountPercentage?: number;
  description: string;
  includes: string[];
  image: string;
  recommendedProfessional: Professional;
  isPopular?: boolean;
  isWishlisted?: boolean;
  isPromotion?: boolean;
  rating: number;
  reviewsCount: number;
}

export interface CartItem {
  id: string;
  service: Service;
  selectedProfessional: Professional;
  selectedDate: string; // YYYY-MM-DD
  selectedTime: string; // HH:mm
  sessionsCount: number;
  notes?: string;
  pricePerSession: number;
  totalPrice: number;
}

export type BookingStatus = 'recibida' | 'profesional_asignado' | 'en_camino' | 'servicio_en_curso' | 'completado' | 'cancelado';

export interface Booking {
  id: string;
  items: CartItem[];
  userAddress: string;
  addressReference?: string;
  contactPhone: string;
  paymentMethod: 'card' | 'transfer' | 'qr';
  paymentDetails?: {
    cardLast4?: string;
    cardHolder?: string;
    transferRef?: string;
    qrReceiptRef?: string;
  };
  totalAmount: number;
  pointsEarned: number;
  status: BookingStatus;
  statusHistory: {
    status: BookingStatus;
    timestamp: string;
    note?: string;
  }[];
  assignedProfessional: Professional;
  estimatedArrivalMinutes: number;
  createdAt: string;
  scheduledDate: string;
  scheduledTime: string;
}

export interface PointTransaction {
  id: string;
  date: string;
  points: number; // positive for earned, negative for redeemed
  type: 'earn' | 'redeem';
  description: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  addressReference: string;
  glowPoints: number;
  pointsHistory: PointTransaction[];
  wishlistIds: string[];
}

export interface SpinWheelPrize {
  id: string;
  title: string;
  type: 'discount_percent' | 'free_service' | 'bonus_points';
  value: number; // e.g. 20 for 20% or bonus points amount
  requiredPoints: number;
  description: string;
  color: string;
}
