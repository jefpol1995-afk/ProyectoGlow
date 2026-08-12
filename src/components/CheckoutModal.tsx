import React, { useState, useEffect } from 'react';
import { CartItem, Booking } from '../types';
import { GlowCloseIcon, GlowCardIcon, GlowQRIcon, GlowLocationPinIcon, GlowSparkleIcon } from './GlowIcons';

interface CheckoutModalProps {
  isOpen: boolean;
  cartItems: CartItem[];
  userAddress: string;
  userPhone: string;
  onClose: () => void;
  onCompleteBooking: (bookingData: Partial<Booking>) => Promise<void>;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  cartItems,
  userAddress,
  userPhone,
  onClose,
  onCompleteBooking
}) => {
  const [address, setAddress] = useState(userAddress || 'Av. de los Granados N34-12 y Cumbayá');
  const [addressReference, setAddressReference] = useState('Edificio Alambra, Apto 4B');
  const [contactPhone, setContactPhone] = useState(userPhone || '+593 99 234 5678');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'transfer' | 'qr'>('card');

  // Card Form State
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  // Transfer / QR State
  const [transferRef, setTransferRef] = useState('');
  const [qrReceiptRef, setQrReceiptRef] = useState('');

  // UI State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalAmount = cartItems.reduce((acc, item) => acc + item.totalPrice, 0);

  // Card formatting helpers
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let raw = e.target.value.replace(/\D/g, '').slice(0, 16);
    let formatted = raw.match(/.{1,4}/g)?.join(' ') || raw;
    setCardNumber(formatted);
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let raw = e.target.value.replace(/\D/g, '').slice(0, 4);
    if (raw.length >= 2) {
      setCardExpiry(`${raw.slice(0, 2)}/${raw.slice(2)}`);
    } else {
      setCardExpiry(raw);
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    if (!address.trim()) {
      setValidationError('Ingresa la dirección completa de atención a domicilio.');
      return;
    }
    if (!contactPhone.trim()) {
      setValidationError('Ingresa un teléfono de contacto.');
      return;
    }

    if (paymentMethod === 'card') {
      if (cardNumber.replace(/\s/g, '').length < 15) {
        setValidationError('Ingresa un número de tarjeta válido (Visa / Mastercard).');
        return;
      }
      if (!cardHolder.trim()) {
        setValidationError('Ingresa el nombre del titular de la tarjeta.');
        return;
      }
      if (cardExpiry.length < 5) {
        setValidationError('Ingresa una fecha de expiración válida (MM/AA).');
        return;
      }
      if (cardCvv.length < 3) {
        setValidationError('Ingresa el código CVV.');
        return;
      }
    } else if (paymentMethod === 'transfer' && !transferRef.trim()) {
      setValidationError('Ingresa el número de comprobante o referencia de transferencia.');
      return;
    } else if (paymentMethod === 'qr' && !qrReceiptRef.trim()) {
      setValidationError('Ingresa el número de comprobante o código de transacción QR.');
      return;
    }

    setIsSubmitting(true);

    const bookingPayload: Partial<Booking> = {
      items: cartItems,
      userAddress: address,
      addressReference,
      contactPhone,
      paymentMethod,
      paymentDetails: {
        cardLast4: cardNumber ? cardNumber.slice(-4) : '4242',
        cardHolder: cardHolder || 'Titular',
        transferRef,
        qrReceiptRef
      },
      totalAmount,
      pointsEarned: totalAmount,
      status: 'recibida',
      assignedProfessional: cartItems[0]?.selectedProfessional,
      estimatedArrivalMinutes: 25,
      scheduledDate: cartItems[0]?.selectedDate || new Date().toISOString().split('T')[0],
      scheduledTime: cartItems[0]?.selectedTime || '16:00'
    };

    try {
      await onCompleteBooking(bookingPayload);
      setIsSubmitting(false);
      onClose();
    } catch (err) {
      setValidationError('Ocurrió un error al procesar la reserva. Intenta de nuevo.');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div onClick={onClose} className="fixed inset-0 glass-modal transition-opacity animate-fade-in" />

      <div className="relative w-full max-w-2xl bg-[#FFFBFA] rounded-3xl shadow-2xl border border-[#D4AF87]/30 z-10 overflow-hidden my-6 animate-pop-in flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-[#4A2545] to-[#63325c] text-[#FFFBFA] flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-extrabold tracking-widest text-[#D4AF87]">
              Finalizar Reserva
            </span>
            <h3 className="font-serif text-2xl font-bold mt-0.5">Pasarela de Pago & Dirección</h3>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-[#FFFBFA] flex items-center justify-center transition-all"
          >
            <GlowCloseIcon size={18} />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleFormSubmit} className="p-6 overflow-y-auto flex-1 space-y-6">
          
          {validationError && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs font-semibold rounded-xl text-center">
              {validationError}
            </div>
          )}

          {/* Section 1: Address Form */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-[#4A2545] uppercase tracking-wider flex items-center space-x-2">
              <GlowLocationPinIcon size={16} color="#4A2545" />
              <span>1. Dirección de Atención a Domicilio</span>
            </h4>

            <div className="grid grid-cols-1 gap-3">
              <div>
                <label className="text-[11px] font-semibold text-[#2E2E2E] block mb-1">
                  Dirección exacta *
                </label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Ej. Av. de los Granados N34-12 y Cumbayá"
                  className="w-full text-xs p-3 rounded-xl border border-[#D4AF87]/40 bg-white focus:outline-none focus:border-[#4A2545]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-[#2E2E2E] block mb-1">
                    Referencia / N° Apto / Casa
                  </label>
                  <input
                    type="text"
                    value={addressReference}
                    onChange={(e) => setAddressReference(e.target.value)}
                    placeholder="Ej. Edificio Alambra Apto 4B"
                    className="w-full text-xs p-3 rounded-xl border border-[#D4AF87]/40 bg-white focus:outline-none focus:border-[#4A2545]"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-[#2E2E2E] block mb-1">
                    Teléfono de Contacto *
                  </label>
                  <input
                    type="text"
                    required
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    placeholder="+593 99 234 5678"
                    className="w-full text-xs p-3 rounded-xl border border-[#D4AF87]/40 bg-white focus:outline-none focus:border-[#4A2545]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Payment Method Selector */}
          <div className="space-y-3 pt-4 border-t border-[#F3E1EC]">
            <h4 className="text-xs font-bold text-[#4A2545] uppercase tracking-wider flex items-center space-x-2">
              <GlowCardIcon size={16} color="#4A2545" />
              <span>2. Selecciona Método de Pago</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Option A: Card */}
              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`p-3.5 rounded-2xl border text-left flex flex-col justify-between transition-all ${
                  paymentMethod === 'card'
                    ? 'border-[#4A2545] bg-[#F3E1EC]/50 shadow-sm'
                    : 'border-[#D4AF87]/30 hover:border-[#B5739E]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <GlowCardIcon size={20} color="#4A2545" />
                  <span className="text-[10px] font-bold text-[#4A2545]">Visa / MC</span>
                </div>
                <span className="text-xs font-bold text-[#2E2E2E] mt-2">Tarjeta Crédito / Débito</span>
              </button>

              {/* Option B: Bank Transfer */}
              <button
                type="button"
                onClick={() => setPaymentMethod('transfer')}
                className={`p-3.5 rounded-2xl border text-left flex flex-col justify-between transition-all ${
                  paymentMethod === 'transfer'
                    ? 'border-[#4A2545] bg-[#F3E1EC]/50 shadow-sm'
                    : 'border-[#D4AF87]/30 hover:border-[#B5739E]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-lg">🏦</span>
                  <span className="text-[10px] font-bold text-[#B5739E]">Directo</span>
                </div>
                <span className="text-xs font-bold text-[#2E2E2E] mt-2">Transferencia Bancaria</span>
              </button>

              {/* Option C: Local QR JEP / Jardín Azuayo */}
              <button
                type="button"
                onClick={() => setPaymentMethod('qr')}
                className={`p-3.5 rounded-2xl border text-left flex flex-col justify-between transition-all ${
                  paymentMethod === 'qr'
                    ? 'border-[#4A2545] bg-[#F3E1EC]/50 shadow-sm'
                    : 'border-[#D4AF87]/30 hover:border-[#B5739E]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <GlowQRIcon size={20} color="#D4AF87" />
                  <span className="text-[10px] font-bold text-[#D4AF87]">JEP / Azuayo</span>
                </div>
                <span className="text-xs font-bold text-[#2E2E2E] mt-2">Código QR Cooperativa</span>
              </button>
            </div>

            {/* Payment Details Form Panels */}
            <div className="p-4 rounded-2xl bg-[#F3E1EC]/30 border border-[#D4AF87]/30 space-y-3">
              
              {/* Card Form */}
              {paymentMethod === 'card' && (
                <div className="space-y-3 animate-fade-in">
                  <div>
                    <label className="text-[10px] font-bold text-[#4A2545] uppercase">
                      Número de Tarjeta
                    </label>
                    <input
                      type="text"
                      placeholder="4532 1234 5678 9010"
                      value={cardNumber}
                      onChange={handleCardNumberChange}
                      className="w-full text-xs p-2.5 rounded-xl border border-[#D4AF87]/40 bg-white focus:outline-none focus:border-[#4A2545]"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-[#4A2545] uppercase">
                      Nombre del Titular
                    </label>
                    <input
                      type="text"
                      placeholder="Sofía Benítez"
                      value={cardHolder}
                      onChange={(e) => setCardHolder(e.target.value)}
                      className="w-full text-xs p-2.5 rounded-xl border border-[#D4AF87]/40 bg-white focus:outline-none focus:border-[#4A2545]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] font-bold text-[#4A2545] uppercase">
                        Expiración (MM/AA)
                      </label>
                      <input
                        type="text"
                        placeholder="08/28"
                        value={cardExpiry}
                        onChange={handleExpiryChange}
                        className="w-full text-xs p-2.5 rounded-xl border border-[#D4AF87]/40 bg-white focus:outline-none focus:border-[#4A2545]"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-[#4A2545] uppercase">
                        CVV
                      </label>
                      <input
                        type="password"
                        maxLength={4}
                        placeholder="123"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                        className="w-full text-xs p-2.5 rounded-xl border border-[#D4AF87]/40 bg-white focus:outline-none focus:border-[#4A2545]"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Transfer Details Panel */}
              {paymentMethod === 'transfer' && (
                <div className="space-y-3 animate-fade-in text-xs">
                  <div className="p-3 bg-white rounded-xl border border-[#D4AF87]/30 space-y-1">
                    <p className="font-bold text-[#4A2545]">Datos Bancarios para Transferencia:</p>
                    <p><strong>Banco:</strong> Banco Pichincha / Produbanco</p>
                    <p><strong>Cuenta corriente:</strong> 2100889420</p>
                    <p><strong>Titular:</strong> GlowHome Ecuador S.A.S.</p>
                    <p><strong>RUC:</strong> 1792883492001</p>
                    <p><strong>Email:</strong> pagos@glowhome.ec</p>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-[#4A2545] uppercase block mb-1">
                      Número de Comprobante / Referencia de Transferencia *
                    </label>
                    <input
                      type="text"
                      placeholder="Ej. TRX-9921820"
                      value={transferRef}
                      onChange={(e) => setTransferRef(e.target.value)}
                      className="w-full text-xs p-2.5 rounded-xl border border-[#D4AF87]/40 bg-white focus:outline-none focus:border-[#4A2545]"
                    />
                  </div>
                </div>
              )}

              {/* QR Code Panel */}
              {paymentMethod === 'qr' && (
                <div className="space-y-3 animate-fade-in text-xs text-center">
                  <div className="p-4 bg-white rounded-xl border border-[#D4AF87]/30 flex flex-col items-center space-y-2">
                    <span className="text-xs font-bold text-[#4A2545]">
                      Escanea el código QR desde la App JEP / Jardín Azuayo:
                    </span>

                    {/* QR Code Graphic Container */}
                    <div className="w-36 h-36 bg-[#4A2545] p-2 rounded-2xl shadow-md flex items-center justify-center">
                      <div className="w-full h-full bg-white rounded-xl p-2 flex flex-col items-center justify-center space-y-1">
                        <GlowQRIcon size={80} color="#4A2545" />
                        <span className="text-[8px] font-extrabold text-[#B5739E] tracking-widest uppercase">
                          JEP - AZUAYO
                        </span>
                      </div>
                    </div>

                    <p className="text-[10px] text-[#6B6B6B] max-w-xs">
                      Monto a transferir: <strong className="text-[#4A2545]">${totalAmount}</strong>.
                    </p>
                  </div>

                  <div className="text-left">
                    <label className="text-[10px] font-bold text-[#4A2545] uppercase block mb-1">
                      N° de Comprobante o Transacción QR *
                    </label>
                    <input
                      type="text"
                      placeholder="Ej. JEP-8849201"
                      value={qrReceiptRef}
                      onChange={(e) => setQrReceiptRef(e.target.value)}
                      className="w-full text-xs p-2.5 rounded-xl border border-[#D4AF87]/40 bg-white focus:outline-none focus:border-[#4A2545]"
                    />
                  </div>
                </div>
              )}

            </div>
          </div>

          {/* Submit Action Button */}
          <div className="pt-4 border-t border-[#D4AF87]/30 flex items-center justify-between">
            <div>
              <span className="text-[10px] uppercase text-[#6B6B6B] block">Total a Confirmar</span>
              <span className="text-2xl font-extrabold text-[#4A2545]">${totalAmount}</span>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="glow-gradient-btn px-8 py-3.5 rounded-2xl text-xs font-bold shadow-lg flex items-center space-x-2"
            >
              <GlowSparkleIcon size={16} color="#D4AF87" />
              <span>{isSubmitting ? 'Confirmando...' : `Confirmar Reserva ($${totalAmount})`}</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
