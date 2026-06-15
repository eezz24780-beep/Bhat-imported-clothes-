import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Lock, CheckCircle, ArrowRight, Award, Compass, CreditCard, ShoppingBag, ShieldCheck } from "lucide-react";
import { CartItem } from "../types";
import LiquidButton from "./LiquidButton";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  subtotal: number;
  discountAmount: number;
  couponCode: string;
  onOrderSuccess: (orderData: {
    customerName: string;
    customerEmail: string;
    street: string;
    city: string;
    postalCode: string;
    country: string;
  }) => void;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  cartItems,
  subtotal,
  discountAmount,
  couponCode,
  onOrderSuccess,
}: CheckoutModalProps) {
  // Input states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [zip, setZip] = useState("");
  const [country, setCountry] = useState("USA");
  
  // Payment card states
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");

  // Touch/Blur tracking states for active error highlight
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  // State transitions
  const [isProcessing, setIsProcessing] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [newOrderId, setNewOrderId] = useState("");

  // Clean form values
  const finalTotal = Math.max(0, subtotal - discountAmount);

  // Field validation functions
  const isNameValid = name.trim().length >= 3;
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isStreetValid = street.trim().length >= 5;
  const isCityValid = city.trim().length >= 2;
  const isZipValid = zip.trim().length >= 4;
  const isCardValid = cardNumber.replace(/\s/g, "").length === 16;
  const isExpiryValid = /^(0[1-9]|1[0-2])\/?([0-9]{2})$/.test(cardExpiry);
  const isCvvValid = /^[0-9]{3}$/.test(cardCvv);

  const isFormValid =
    isNameValid &&
    isEmailValid &&
    isStreetValid &&
    isCityValid &&
    isZipValid &&
    isCardValid &&
    isExpiryValid &&
    isCvvValid;

  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  // Safe credit card formatting
  const formatCardNum = (val: string) => {
    const raw = val.replace(/\D/g, "");
    const limited = raw.substring(0, 16);
    const parts = [];
    for (let i = 0; i < limited.length; i += 4) {
      parts.push(limited.substring(i, i + 4));
    }
    setCardNumber(parts.join(" "));
  };

  // Safe expiry formatting
  const formatExpiry = (val: string) => {
    const raw = val.replace(/\D/g, "");
    if (raw.length <= 2) {
      setCardExpiry(raw);
    } else {
      setCardExpiry(`${raw.substring(0, 2)}/${raw.substring(2, 4)}`);
    }
  };

  const handlePurchase = () => {
    if (!isFormValid || isProcessing) return;

    setIsProcessing(true);

    // Simulate clearing payment with elite merchant gateway
    setTimeout(() => {
      setIsProcessing(false);
      setIsDone(true);
      
      const generatedOrdId = `ORD-${Math.floor(10000 + Math.random() * 90000)}`;
      setNewOrderId(generatedOrdId);

      onOrderSuccess({
        customerName: name,
        customerEmail: email,
        street,
        city,
        postalCode: zip,
        country,
      });
    }, 1800);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-md">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-none border border-gray-200 shadow-2xl flex flex-col md:flex-row relative"
          >
            {/* Close Toggle */}
            <button
              onClick={onClose}
              disabled={isProcessing}
              className="absolute top-4 right-4 z-10 p-1 bg-luxury-black text-white hover:text-gray-300 disabled:opacity-30 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {!isDone ? (
              <>
                {/* Left side: Billing Form Inputs */}
                <div className="w-full md:w-3/5 p-6 md:p-8 space-y-6">
                  <div>
                    <h3 className="font-serif text-xl tracking-wider text-luxury-black">Checkout Atelier</h3>
                    <p className="text-[10px] uppercase tracking-widest text-gray-500 font-mono block mt-1">
                      Direct Import Procurement Protocol
                    </p>
                  </div>

                  {/* Customer Information segment */}
                  <div className="space-y-3">
                    <h4 className="text-[11px] uppercase tracking-widest font-bold text-black border-b border-black pb-1">
                      1. VIP Buyer Credentials
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[9px] uppercase tracking-widest text-gray-400 font-semibold block mb-1">
                          Full Name
                        </label>
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          onBlur={() => handleBlur("name")}
                          placeholder="Sophia Lauren"
                           className={`w-full bg-luxury-offwhite text-xs px-3 py-2 border transition-colors duration-200 outline-none ${
                            touched.name && !isNameValid
                              ? "border-red-400 focus:border-red-500 bg-red-50/10"
                              : "border-gray-200 focus:border-black"
                          }`}
                        />
                      </div>
                      <div>
                        <label className="text-[9px] uppercase tracking-widest text-gray-400 font-semibold block mb-1">
                          Email Address
                        </label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          onBlur={() => handleBlur("email")}
                          placeholder="sophia@luxury.com"
                          className={`w-full bg-luxury-offwhite text-xs px-3 py-2 border transition-colors duration-200 outline-none ${
                            touched.email && !isEmailValid
                              ? "border-red-400 focus:border-red-500 bg-red-50/10"
                              : "border-gray-200 focus:border-black"
                          }`}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Shipping logistics info */}
                  <div className="space-y-3">
                    <h4 className="text-[11px] uppercase tracking-widest font-bold text-black border-b border-black pb-1">
                      2. Global Courier Destination
                    </h4>

                    <div className="space-y-3">
                      <div>
                        <label className="text-[9px] uppercase tracking-widest text-gray-400 font-semibold block mb-1">
                          Street Address
                        </label>
                        <input
                          type="text"
                          value={street}
                          onChange={(e) => setStreet(e.target.value)}
                          onBlur={() => handleBlur("street")}
                          placeholder="Penthouse Suite, Fifth Avenue 720"
                          className={`w-full bg-luxury-offwhite text-xs px-3 py-2 border transition-colors duration-200 outline-none ${
                            touched.street && !isStreetValid
                              ? "border-red-400 focus:border-red-500 bg-red-50/10"
                              : "border-gray-200 focus:border-black"
                          }`}
                        />
                      </div>

                      <div className="grid grid-cols-3 gap-3">
                        <div className="col-span-2">
                          <label className="text-[9px] uppercase tracking-widest text-gray-400 font-semibold block mb-1">
                            City
                          </label>
                          <input
                            type="text"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            onBlur={() => handleBlur("city")}
                            placeholder="New York"
                            className={`w-full bg-luxury-offwhite text-xs px-3 py-2 border transition-colors duration-200 outline-none ${
                              touched.city && !isCityValid
                                ? "border-red-400 focus:border-red-500 bg-red-50/10"
                                : "border-gray-200 focus:border-black"
                            }`}
                          />
                        </div>
                        <div>
                          <label className="text-[9px] uppercase tracking-widest text-gray-400 font-semibold block mb-1">
                            Postal Code
                          </label>
                          <input
                            type="text"
                            value={zip}
                            onChange={(e) => setZip(e.target.value)}
                            onBlur={() => handleBlur("zip")}
                            placeholder="10019"
                            className={`w-full bg-luxury-offwhite text-xs px-3 py-2 border transition-colors duration-200 outline-none ${
                              touched.zip && !isZipValid
                                ? "border-red-400 focus:border-red-500 bg-red-50/10"
                                : "border-gray-200 focus:border-black"
                            }`}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-[9px] uppercase tracking-widest text-gray-400 font-semibold block mb-1">
                            Country
                          </label>
                          <select
                            value={country}
                            onChange={(e) => setCountry(e.target.value)}
                            className="w-full bg-luxury-offwhite text-xs px-3 py-2 border border-gray-200 focus:border-black outline-none"
                          >
                            <option value="USA">United States</option>
                            <option value="Japan">Japan (Japan imports)</option>
                            <option value="UK">United Kingdom</option>
                            <option value="France">France (Paris imports)</option>
                            <option value="Italy">Italy (Florence imports)</option>
                            <option value="South Korea">South Korea (Seoul imports)</option>
                          </select>
                        </div>
                        <div>
                          <label className="text-[9px] uppercase tracking-widest text-gray-400 font-semibold block mb-1">
                            Logistic Carrier
                          </label>
                          <div className="w-full bg-luxury-offwhite text-xs px-3 py-2 border border-gray-200 italic font-medium text-gray-600 block">
                            DHL Express Air (Priority)
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Vault Card payment info */}
                  <div className="space-y-3">
                    <h4 className="text-[11px] uppercase tracking-widest font-bold text-black border-b border-black pb-1 flex items-center gap-1.5">
                      <CreditCard className="w-4 h-4" />
                      <span>3. Secure Payment Vault (Card details)</span>
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="sm:col-span-2">
                        <label className="text-[9px] uppercase tracking-widest text-gray-400 font-semibold block mb-1">
                          16-Digit Card Number
                        </label>
                        <input
                          type="text"
                          value={cardNumber}
                          onChange={(e) => formatCardNum(e.target.value)}
                          onBlur={() => handleBlur("cardNumber")}
                          placeholder="4111 8820 9410 4910"
                          className={`w-full bg-luxury-offwhite font-mono text-xs px-3 py-2 border transition-colors duration-200 outline-none ${
                            touched.cardNumber && !isCardValid
                              ? "border-red-400 focus:border-red-500 bg-red-50/10"
                              : "border-gray-200 focus:border-black"
                          }`}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="text-[9px] uppercase tracking-widest text-gray-400 font-semibold block mb-1">
                            Exp (MM/YY)
                          </label>
                          <input
                            type="text"
                            value={cardExpiry}
                            onChange={(e) => formatExpiry(e.target.value)}
                            onBlur={() => handleBlur("expiry")}
                            placeholder="12/28"
                            className={`w-full bg-luxury-offwhite font-mono text-xs px-3 py-2 border transition-colors duration-200 outline-none ${
                              touched.expiry && !isExpiryValid
                                ? "border-red-400 focus:border-red-500 bg-red-50/10"
                                : "border-gray-200 focus:border-black"
                            }`}
                          />
                        </div>
                        <div>
                          <label className="text-[9px] uppercase tracking-widest text-gray-400 font-semibold block mb-1">
                            CVV
                          </label>
                          <input
                            type="password"
                            maxLength={3}
                            value={cardCvv}
                            onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ""))}
                            onBlur={() => handleBlur("cvv")}
                            placeholder="***"
                            className={`w-full bg-luxury-offwhite font-mono text-xs px-3 py-2 border transition-colors duration-200 outline-none ${
                              touched.cvv && !isCvvValid
                                ? "border-red-400 focus:border-red-500 bg-red-50/10"
                                : "border-gray-200 focus:border-black"
                            }`}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right side: Cart Summary sidebar */}
                <div className="w-full md:w-2/5 p-6 md:p-8 bg-luxury-offwhite border-t md:border-t-0 md:border-l border-gray-100 flex flex-col justify-between">
                  <div className="space-y-4">
                    <h3 className="text-xs uppercase tracking-widest font-bold text-luxury-black border-b border-gray-200 pb-1">
                      Purchase Overview
                    </h3>

                    {/* Cart Items list preview */}
                    <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
                      {cartItems.map((item) => (
                        <div key={item.id} className="flex gap-2 text-xs border-b border-gray-100 pb-2 bg-white p-2">
                          <img
                            src={item.product.primaryImage}
                            alt=""
                            className="w-10 h-12 object-cover object-center bg-gray-50 shrink-0"
                          />
                          <div className="flex-1 truncate">
                            <h4 className="font-serif text-[11px] truncate text-luxury-black font-semibold">
                              {item.product.name}
                            </h4>
                            <p className="text-[9px] text-gray-400 lowercase font-mono">
                              {item.variant.size} • {item.variant.color} • x{item.quantity}
                            </p>
                          </div>
                          <span className="font-mono text-[11px] font-medium text-luxury-black">
                            ${(item.product.price * item.quantity).toLocaleString()}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Cost tally list */}
                    <div className="space-y-2 text-xs border-t border-dashed border-gray-200 pt-3 text-gray-600">
                      <div className="flex justify-between">
                        <span>Items Subtotal:</span>
                        <span className="font-mono">${subtotal.toLocaleString()}</span>
                      </div>

                      {discountAmount > 0 && (
                        <div className="flex justify-between text-black font-semibold">
                          <span>Applied Luxury Code:</span>
                          <span className="font-mono">-${discountAmount.toLocaleString()}</span>
                        </div>
                      )}

                      <div className="flex justify-between text-luxury-black font-medium border-t border-gray-200 pt-2 text-sm">
                        <span className="font-serif">Global Sum:</span>
                        <span className="text-black font-semibold font-mono text-sm">
                          ${finalTotal.toLocaleString()} USD
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Purchase Button and live feedback */}
                  <div className="space-y-3 pt-6 border-t border-gray-200">
                    
                    {/* Live validation feedback tag */}
                    <div className="bg-white p-3 border border-gray-200 rounded-none text-[10px] space-y-1.5 leading-none">
                      <div className="flex items-center gap-1.5 text-gray-500">
                        <ShieldCheck className="w-3.5 h-3.5 text-black" />
                        <span className="font-bold uppercase tracking-wider text-luxury-black">Vault Status:</span>
                      </div>
                      
                      {!isFormValid ? (
                        <p className="text-red-500 font-light italic">
                          Please complete all credit cards and shipping details accurately above...
                        </p>
                      ) : (
                        <p className="text-green-600 font-semibold flex items-center gap-1 animate-pulse">
                          <span className="w-1.5 h-1.5 rounded-full bg-green-600 inline-block" />
                          Buyer values compliant. Encrypted node clearance verified!
                        </p>
                      )}
                    </div>

                    <LiquidButton
                      onClick={handlePurchase}
                      disabled={!isFormValid || isProcessing}
                      className={`w-full bg-luxury-black hover:bg-black hover:text-white text-white text-[10px] uppercase font-bold tracking-[0.2em] py-4 transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer`}
                    >
                      {isProcessing ? (
                        <span className="shimmer-screen w-full text-center tracking-widest inline-block animate-pulse">
                          Transacting Secure Node...
                        </span>
                      ) : (
                        "Finalize Atelier Pursuit"
                      )}
                    </LiquidButton>

                    <div className="flex justify-center items-center gap-1.5 text-[9px] uppercase tracking-widest text-gray-400 font-mono">
                      <Lock className="w-3.5 h-3.5 text-gray-400" />
                      <span>DHL VIP white-glove logistics</span>
                    </div>

                  </div>
                </div>
              </>
            ) : (
              /* Success screen panel */
              <div className="w-full p-8 md:p-12 text-center flex flex-col items-center justify-center space-y-6">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", damping: 12, stiffness: 100 }}
                  className="bg-neutral-100 p-4 rounded-full border border-black/15"
                >
                  <CheckCircle className="w-16 h-16 text-black" />
                </motion.div>

                <div className="space-y-2">
                  <span className="font-serif text-2xl tracking-wider text-luxury-black block">
                    Pursuit Finalized & Secured
                  </span>
                  <span className="text-xs uppercase tracking-widest text-black font-bold font-mono">
                    Order ID: {newOrderId}
                  </span>
                  <p className="text-xs text-gray-500 font-light max-w-md mx-auto leading-relaxed pt-2">
                    Congratulations <b>{name}</b>. Your selection has been pre-cleared by our customs brokers and handed over to DHL VIP Air Priority curators. Tracking updates have been dispatched to <b>{email}</b>.
                  </p>
                </div>

                {/* DHL Mock Shipping label */}
                <div className="bg-luxury-offwhite border border-dashed border-gray-300 p-5 rounded-none max-w-sm w-full font-mono text-left text-[10px] space-y-3 relative overflow-hidden">
                  <div className="text-center font-bold border-b border-gray-200 pb-1 uppercase tracking-widest text-black">
                    VIP DHL Air-Express Waybill
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-gray-500">
                    <div>
                      <span className="block text-[8px] uppercase">Importer</span>
                      <span className="text-luxury-black font-semibold">{name}</span>
                    </div>
                    <div>
                      <span className="block text-[8px] uppercase">Destination Port</span>
                      <span className="text-luxury-black font-semibold">{city}, {country}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-gray-500">
                    <div>
                      <span className="block text-[8px] uppercase font-bold text-luxury-black">Pre-Cleared Tax</span>
                      <span className="text-green-600 font-bold">INCLUDED - $0.00</span>
                    </div>
                    <div>
                      <span className="block text-[8px] uppercase">Courier Package</span>
                      <span className="text-luxury-black font-semibold">Archival Box {cartItems.length} pcs</span>
                    </div>
                  </div>

                  <div className="border-t border-gray-200 pt-2 flex justify-between items-center bg-white p-2">
                    <div>
                      <span className="block text-[8px] text-gray-400 lowercase">Tracking standards</span>
                      <span className="text-luxury-black text-[9px] font-bold">DHL-BHAT-Luxury-{Math.floor(100000 + Math.random() * 900000)}</span>
                    </div>
                    <span className="bg-black text-white text-[8px] px-2 py-0.5 font-bold uppercase">
                      VIP COURIER
                    </span>
                  </div>

                  {/* Ambient absolute graphics watermark */}
                  <div className="absolute right-2 top-2 text-stone-200 select-none pointer-events-none text stroke text-sm opacity-20">
                    BHAT
                  </div>
                </div>

                <div>
                  <button
                    onClick={onClose}
                    className="bg-luxury-black text-white hover:bg-neutral-800 px-8 py-3 text-xs uppercase tracking-widest font-semibold transition-colors duration-300 border border-luxury-black cursor-pointer"
                  >
                    Return to Boutique
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
