import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Trash2, Tag, ShieldCheck, Ticket, Check, Sparkles } from "lucide-react";
import { CartItem, Coupon } from "../types";
import { INITIAL_COUPONS } from "../data/mockData";
import LiquidButton from "./LiquidButton";

interface SideCartProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  recentAddedId: string | null;
  onUpdateQty: (id: string, qty: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: (appliedCode: string, discount: number) => void;
}

export default function SideCart({
  isOpen,
  onClose,
  cartItems,
  recentAddedId,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
}: SideCartProps) {
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [couponError, setCouponError] = useState("");
  const [couponSuccess, setCouponSuccess] = useState("");

  // Subtotal calculation
  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  // Auto clear coupon if cart becomes empty
  useEffect(() => {
    if (cartItems.length === 0) {
      setAppliedCoupon(null);
      setCouponSuccess("");
    }
  }, [cartItems]);

  // Handle Promo Code redemption check
  const handleApplyCoupon = () => {
    setCouponError("");
    setCouponSuccess("");

    if (!couponInput.trim()) {
      setCouponError("Please type a promo code.");
      return;
    }

    const cleanedCode = couponInput.trim().toUpperCase();
    const found = INITIAL_COUPONS.find((c) => c.code === cleanedCode);

    if (!found) {
      setCouponError("Invalid luxury promo standard.");
      return;
    }

    if (!found.isActive) {
      setCouponError("This exclusive standard has expired.");
      return;
    }

    if (found.minSubtotal && subtotal < found.minSubtotal) {
      setCouponError(`Exclusive cart subtotal must exceed $${found.minSubtotal}.`);
      return;
    }

    setAppliedCoupon(found);
    setCouponSuccess(`Standard Applied: Save ${found.type === "percentage" ? `${found.value}%` : `$${found.value}`}!`);
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponInput("");
    setCouponSuccess("");
  };

  // Discount reduction tally
  let discountAmount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.type === "percentage") {
      discountAmount = subtotal * (appliedCoupon.value / 100);
    } else {
      discountAmount = appliedCoupon.value;
    }
  }

  const finalTotal = Math.max(0, subtotal - discountAmount);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop Blur layer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          />

          {/* Drawer container */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="relative bg-white w-full max-w-md h-full shadow-2xl flex flex-col z-10 border-l border-gray-200"
          >
            {/* Header */}
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-luxury-black text-white">
              <div>
                <h3 className="font-serif text-lg tracking-wider text-white">Your Atelier Bag</h3>
                <p className="text-[9px] uppercase tracking-widest text-gray-400">Locked Global Selections</p>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 hover:text-gray-300 transition-colors duration-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* List of custom items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <span className="shimmer-screen w-12 h-12 rounded-full flex items-center justify-center text-luxury-black/30">
                    👜
                  </span>
                  <div>
                    <h4 className="font-serif text-sm tracking-widest uppercase font-semibold text-luxury-black">
                      Bag is Vacant
                    </h4>
                    <p className="text-xs text-gray-400 font-light max-w-[200px] mt-1 leading-relaxed">
                      Select your required imported clothes and sizes to populate this drawer.
                    </p>
                  </div>
                </div>
              ) : (
                cartItems.map((item) => {
                  const isNewlyAdded = item.id === recentAddedId;

                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex gap-3 p-3 border border-gray-100 transition-all duration-300 relative ${
                        isNewlyAdded
                          ? "ring-1 ring-black shadow-sm bg-neutral-50"
                          : "bg-white hover:bg-luxury-offwhite"
                      }`}
                    >
                      {/* Highlight label for Ajax addition action */}
                      {isNewlyAdded && (
                        <span className="absolute -top-2.5 -left-1 bg-black text-white text-[7px] uppercase tracking-widest font-bold px-2 py-0.5 border border-white z-25">
                          Newly Secured
                        </span>
                      )}

                      {/* Item photo */}
                      <img
                        src={item.product.primaryImage}
                        alt={item.product.name}
                        referrerPolicy="no-referrer"
                        className="w-16 h-20 object-cover bg-gray-50 border border-gray-200/50"
                      />

                      {/* Item content metrics */}
                      <div className="flex-1 flex flex-col justify-between text-xs">
                        <div>
                          <div className="flex justify-between items-start gap-1">
                            <h4 className="font-serif font-medium text-luxury-black tracking-wide line-clamp-1">
                              {item.product.name}
                            </h4>
                            <button
                              onClick={() => onRemoveItem(item.id)}
                              className="text-gray-400 hover:text-red-500 p-0.5"
                              title="Delete Item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          
                          {/* Selected Variant details */}
                          <div className="flex gap-2 text-[9px] uppercase tracking-wide font-mono text-gray-500 mt-1">
                            <span>S: {item.variant.size}</span>
                            <span>•</span>
                            <span className="truncate max-w-[90px]">C: {item.variant.color}</span>
                          </div>
                          
                          {/* Origin tag */}
                          <span className="text-[8px] uppercase font-mono tracking-widest text-gray-500 inline-block mt-0.5">
                            Atelier {item.product.originCountry}
                          </span>
                        </div>

                        {/* Adjust qty and Price tally */}
                        <div className="flex justify-between items-center mt-2 pt-1 border-t border-dashed border-gray-100">
                          <div className="flex items-center border border-gray-200 text-[10px]">
                            <button
                              onClick={() => {
                                if (item.quantity > 1) {
                                  onUpdateQty(item.id, item.quantity - 1);
                                }
                              }}
                              className="px-2 py-0.5 hover:bg-gray-100 text-gray-500"
                            >
                              -
                            </button>
                            <span className="px-2.5 font-mono text-luxury-black font-semibold">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                              className="px-2 py-0.5 hover:bg-gray-100 text-gray-500"
                            >
                              +
                            </button>
                          </div>

                          <span className="font-mono text-xs font-semibold text-luxury-black">
                            ${(item.product.price * item.quantity).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })
              )}
            </div>

            {/* Segment: Custom Promo Coupon Section and Price summary */}
            {cartItems.length > 0 && (
              <div className="p-6 border-t border-gray-100 bg-luxury-offwhite space-y-4">
                
                {/* Coupon Input Line */}
                <div className="space-y-1.5">
                  <label className="text-[9px] uppercase tracking-widest text-gray-400 block font-bold">
                    Exclusive Atelier Promo Code
                  </label>
                  
                  {!appliedCoupon ? (
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <input
                          type="text"
                          value={couponInput}
                          onChange={(e) => setCouponInput(e.target.value)}
                          placeholder="E.g., BHATGOLD, EXCLUSIVE100"
                          className="w-full bg-white border border-gray-200 px-3 py-2 text-xs uppercase font-mono tracking-wider focus:outline-none focus:border-black"
                        />
                        <Ticket className="absolute right-2.5 top-2.5 w-4 h-4 text-gray-300" />
                      </div>
                      <button
                        onClick={handleApplyCoupon}
                        className="bg-luxury-black hover:bg-gray-800 text-white px-4 py-2 transition-all duration-300 text-[10px] font-bold uppercase tracking-widest cursor-pointer"
                      >
                        Apply
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between bg-white px-3 py-2 border border-black/30 text-xs">
                      <div className="flex items-center gap-1.5 text-black">
                        <Check className="w-4 h-4 text-black" />
                        <span className="font-mono font-bold tracking-widest">{appliedCoupon.code}</span>
                      </div>
                      <button
                        onClick={handleRemoveCoupon}
                        className="text-[10px] text-red-500 hover:underline uppercase tracking-wide font-semibold cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  )}

                  {/* Coupon feedback blocks */}
                  {couponError && (
                    <p className="text-[10px] text-red-600 font-light flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-600 inline-block" />
                      {couponError}
                    </p>
                  )}
                  {couponSuccess && (
                    <p className="text-[10px] text-green-600 font-light flex items-center gap-1">
                      <Check className="w-3 h-3 text-green-600" />
                      {couponSuccess}
                    </p>
                  )}
                </div>

                {/* Subtotals & Totals summary block */}
                <div className="space-y-2 text-xs border-t border-dashed border-gray-200 pt-3">
                  <div className="flex justify-between text-gray-500">
                    <span>Subtotal:</span>
                    <span className="font-mono">${subtotal.toLocaleString()}</span>
                  </div>

                  {discountAmount > 0 && (
                    <div className="flex justify-between text-black font-semibold">
                      <span className="flex items-center gap-1">
                        <Tag className="w-3 h-3 text-black" />
                        <span>Exclusive Discount:</span>
                      </span>
                      <span className="font-mono">-${discountAmount.toLocaleString()}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-gray-500">
                    <span>Priority Courier Logistics:</span>
                    <span className="text-green-600 uppercase text-[10px] font-bold">Complimentary</span>
                  </div>

                  <div className="flex justify-between text-sm font-bold text-luxury-black pt-2 border-t border-gray-200">
                    <span className="font-serif">Estimated Total:</span>
                    <span className="font-mono tracking-tight text-base text-black">
                      ${finalTotal.toLocaleString()} USD
                    </span>
                  </div>
                </div>

                {/* Secure checkout dispatch button */}
                <div className="pt-2">
                  <LiquidButton
                    onClick={() => onCheckout(appliedCoupon ? appliedCoupon.code : "", discountAmount)}
                    className="w-full bg-luxury-black hover:bg-black hover:text-white text-white text-xs uppercase tracking-[0.25em] font-extrabold py-4 border border-luxury-black flex justify-center items-center gap-2 transition-all duration-300 cursor-pointer"
                  >
                    <span>Secure Checkout</span>
                  </LiquidButton>

                  <div className="flex justify-center items-center gap-1 text-[9px] uppercase tracking-widest text-gray-400 mt-3 font-mono">
                    <ShieldCheck className="w-3.5 h-3.5 text-gray-400" />
                    <span>Précis 256-bit encrypted gateway</span>
                  </div>
                </div>

              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
