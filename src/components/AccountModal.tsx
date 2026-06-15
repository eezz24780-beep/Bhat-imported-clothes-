import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Heart, Trash2, ShoppingBag, MapPin, Star, Sparkles, MessageSquare, ShieldCheck, User } from "lucide-react";
import { Product, Order, ProductReview } from "../types";

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: {
    name: string;
    email: string;
    street: string;
    city: string;
    postalCode: string;
    country: string;
  };
  onUpdateProfile: (updated: { name: string; email: string; street: string; city: string; postalCode: string; country: string }) => void;
  wishlist: string[];
  onToggleWishlist: (productId: string) => void;
  products: Product[];
  orders: Order[];
  reviews: ProductReview[];
  onAddReview: (productId: string, rating: number, comment: string) => void;
  onQuickAdd: (product: Product, size: string) => void;
  onViewProductDetails: (product: Product) => void;
}

export default function AccountModal({
  isOpen,
  onClose,
  currentUser,
  onUpdateProfile,
  wishlist,
  onToggleWishlist,
  products,
  orders,
  reviews,
  onAddReview,
  onQuickAdd,
  onViewProductDetails,
}: AccountModalProps) {
  const [activeTab, setActiveTab] = useState<"wishlist" | "orders" | "profile">("wishlist");
  const [editingName, setEditingName] = useState(currentUser.name);
  const [editingEmail, setEditingEmail] = useState(currentUser.email);
  const [editingStreet, setEditingStreet] = useState(currentUser.street);
  const [editingCity, setEditingCity] = useState(currentUser.city);
  const [editingPostalCode, setEditingPostalCode] = useState(currentUser.postalCode);
  const [editingCountry, setEditingCountry] = useState(currentUser.country);
  const [profileMsg, setProfileMsg] = useState("");

  // Review states (held per order-item review click)
  const [reviewProductId, setReviewProductId] = useState<string | null>(null);
  const [reviewOrderId, setReviewOrderId] = useState<string | null>(null);
  const [reviewRating, setReviewRating] = useState<number>(5);
  const [reviewComment, setReviewComment] = useState<string>("");

  if (!isOpen) return null;

  // Resolve products inside wishlist
  const wishlistedItems = products.filter((p) => wishlist.includes(p.id));

  // Resolve orders belonging to this user email
  const userOrders = orders.filter(
    (o) => o.customerEmail.trim().toLowerCase() === currentUser.email.trim().toLowerCase()
  );

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      name: editingName,
      email: editingEmail,
      street: editingStreet,
      city: editingCity,
      postalCode: editingPostalCode,
      country: editingCountry,
    });
    setProfileMsg("Atelier Profile updated successfully.");
    setTimeout(() => setProfileMsg(""), 3000);
  };

  const handlePostReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewProductId) return;
    onAddReview(reviewProductId, reviewRating, reviewComment);
    setReviewProductId(null);
    setReviewOrderId(null);
    setReviewComment("");
    setReviewRating(5);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Background dark backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black"
        id="account-modal-backdrop"
      />

      {/* Account Drawer Panel content */}
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="relative bg-white w-full max-w-lg h-full shadow-2xl flex flex-col z-10 border-l border-gray-200"
        id="account-modal-body"
      >
        {/* Elegant Header */}
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-luxury-black text-white">
          <div>
            <div className="flex items-center gap-1.5">
              <User className="w-5 h-5 text-white" />
              <h3 className="font-serif text-lg tracking-wider text-white">Your Atelier Account</h3>
            </div>
            <p className="text-[9px] uppercase tracking-widest text-gray-400 mt-1">
              Member Tier: <span className="text-white font-semibold">Platinum Sourced VIP</span>
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 hover:text-gray-300 transition-colors duration-200 cursor-pointer"
            id="close-account-modal-btn"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab switchers */}
        <div className="flex border-b border-gray-100 bg-gray-50 text-[10px] uppercase tracking-widest font-mono">
          <button
            onClick={() => {
              setActiveTab("wishlist");
              setReviewProductId(null);
            }}
            className={`flex-1 py-3 text-center border-r border-gray-100 transition-colors duration-200 cursor-pointer ${
              activeTab === "wishlist" ? "bg-white text-black font-semibold border-b-2 border-b-black" : "text-gray-500 hover:text-black"
            }`}
          >
            Wishlist ({wishlistedItems.length})
          </button>
          <button
            onClick={() => {
              setActiveTab("orders");
              setReviewProductId(null);
            }}
            className={`flex-1 py-3 text-center border-r border-gray-100 transition-colors duration-200 cursor-pointer ${
              activeTab === "orders" ? "bg-white text-black font-semibold border-b-2 border-b-black" : "text-gray-500 hover:text-black"
            }`}
          >
            Shipments ({userOrders.length})
          </button>
          <button
            onClick={() => {
              setActiveTab("profile");
              setReviewProductId(null);
            }}
            className={`flex-1 py-3 text-center transition-colors duration-200 cursor-pointer ${
              activeTab === "profile" ? "bg-white text-black font-semibold border-b-2 border-b-black" : "text-gray-500 hover:text-black"
            }`}
          >
            Credentials
          </button>
        </div>

        {/* Scrolling Inner content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <AnimatePresence mode="wait">
            {/* WISHLIST TAB */}
            {activeTab === "wishlist" && (
              <motion.div
                key="wishlist-pane"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                {wishlistedItems.length === 0 ? (
                  <div className="text-center py-16 space-y-3">
                    <Heart className="w-12 h-12 text-gray-200 mx-auto" />
                    <h4 className="font-serif text-sm text-gray-500">Your Wishlist is currently empty</h4>
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider leading-relaxed max-w-xs mx-auto">
                      Review our boutique garments and secure items onto your wishlist for custom tracking.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <p className="text-[9px] uppercase tracking-widest text-gray-400 font-mono">
                      Curated & Saved Imports
                    </p>
                    <div className="grid grid-cols-1 gap-4">
                      {wishlistedItems.map((item) => (
                        <div
                          key={item.id}
                          className="flex gap-4 p-3 bg-white border border-gray-100 hover:bg-neutral-50 transition-colors duration-200 relative group"
                        >
                          {/* Image */}
                          <div
                            className="w-16 h-20 bg-neutral-100 overflow-hidden shrink-0 cursor-pointer"
                            onClick={() => {
                              onViewProductDetails(item);
                              onClose();
                            }}
                          >
                            <img
                              src={item.primaryImage}
                              alt={item.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                          
                          {/* Info */}
                          <div className="flex flex-col flex-1 justify-between py-0.5">
                            <div>
                              <h4
                                className="font-serif text-xs text-luxury-black font-semibold cursor-pointer hover:underline"
                                onClick={() => {
                                  onViewProductDetails(item);
                                  onClose();
                                }}
                              >
                                {item.name}
                              </h4>
                              <span className="text-[8px] uppercase font-mono tracking-widest text-gray-400 block mt-0.5">
                                Origin: {item.originCountry}
                              </span>
                            </div>
                            
                            <div className="flex items-center justify-between">
                              <span className="font-mono text-xs font-semibold text-black">
                                ${item.price.toLocaleString()}
                              </span>
                              
                              <div className="flex gap-2">
                                <button
                                  onClick={() => onQuickAdd(item, item.sizes[0] || "M")}
                                  className="text-[9px] uppercase tracking-widest font-mono bg-black hover:bg-neutral-800 text-white px-2 py-1 flex items-center gap-1 cursor-pointer"
                                  title="Add First Size to Bag"
                                >
                                  <ShoppingBag className="w-2.5 h-2.5" />
                                  <span>Bag</span>
                                </button>
                                
                                <button
                                  onClick={() => onToggleWishlist(item.id)}
                                  className="text-gray-400 hover:text-red-500 duration-200 transition-colors p-1 cursor-pointer"
                                  title="Remove from wishlist"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* SHIPMENTS / PAST ORDERS TAB */}
            {activeTab === "orders" && (
              <motion.div
                key="orders-pane"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                {userOrders.length === 0 ? (
                  <div className="text-center py-16 space-y-2">
                    <ShoppingBag className="w-12 h-12 text-gray-200 mx-auto" />
                    <h4 className="font-serif text-sm text-gray-500">No shipments found</h4>
                    <p className="text-[10px] text-gray-400 uppercase tracking-wilder">
                      Any orders secured using <span className="font-semibold text-black underline">{currentUser.email}</span> will populate here.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-5">
                    <p className="text-[9px] uppercase tracking-widest text-gray-400 font-mono">
                      Verified Procurement log
                    </p>
                    
                    {userOrders.map((ord) => (
                      <div
                        key={ord.id}
                        className="border border-gray-150 p-4 space-y-3 bg-neutral-50/50"
                      >
                        {/* Order Header details */}
                        <div className="flex justify-between items-start border-b border-gray-100 pb-2">
                          <div>
                            <span className="font-mono text-xs font-bold text-black block">
                              {ord.id}
                            </span>
                            <span className="text-[8px] text-gray-400 font-mono block">
                              Placed: {new Date(ord.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                          
                          <div className="text-right">
                            <span className={`text-[8px] uppercase font-bold px-2 py-0.5 shrink-0 inline-block font-mono ${
                              ord.status === "Delivered"
                                ? "bg-green-100 text-green-800"
                                : ord.status === "Shipped"
                                ? "bg-blue-100 text-blue-800 animate-pulse"
                                : "bg-yellow-100 text-yellow-800"
                            }`}>
                              ● {ord.status}
                            </span>
                            <span className="block font-mono font-semibold text-xs text-black mt-1">
                              ${ord.total.toLocaleString()} USD
                            </span>
                          </div>
                        </div>

                        {/* Order Items list */}
                        <div className="space-y-2">
                          {ord.items.map((it, idx) => {
                            const productObj = products.find((p) => p.id === it.productId);
                            const hasReviewed = reviews.some(
                              (rev) => rev.productId === it.productId && rev.userEmail.trim().toLowerCase() === currentUser.email.trim().toLowerCase()
                            );

                            return (
                              <div
                                key={idx}
                                className="flex justify-between items-center text-xs border-b border-gray-100/50 pb-1.5 last:border-b-0 last:pb-0"
                              >
                                <div>
                                  <span className="font-serif font-medium text-luxury-black text-xs block">
                                    {it.productName}
                                  </span>
                                  <span className="text-[8px] uppercase text-gray-400 font-mono block">
                                    SKU: {it.sku} · Color: {it.color} · Size: {it.size}
                                  </span>
                                </div>
                                <div className="text-right flex items-center gap-3">
                                  <span className="font-mono text-gray-600 text-xs text-right">
                                    x{it.quantity}
                                  </span>

                                  {/* Dynamic star click reviews */}
                                  {hasReviewed ? (
                                    <span className="text-[8px] uppercase tracking-widest text-green-600 font-bold bg-green-50 px-1.5 py-0.5 border border-green-200">
                                      Reviewed
                                    </span>
                                  ) : (
                                    <button
                                      onClick={() => {
                                        setReviewProductId(it.productId);
                                        setReviewOrderId(ord.id);
                                        setReviewComment("");
                                        setReviewRating(5);
                                      }}
                                      className="text-[9px] uppercase tracking-widest font-bold font-mono text-black hover:bg-black hover:text-white border border-black px-2 py-0.5 cursor-pointer transition-all"
                                    >
                                      Review
                                    </button>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        {/* DHL Mock routing section */}
                        {ord.shippingLabel && (
                          <div className="bg-white border-l-2 border-black p-2 text-[9px] font-mono mt-1 text-gray-600 flex justify-between items-center">
                            <div>
                              <span className="text-gray-400 text-[7px] block uppercase">Waybill Express Courier</span>
                              <span className="font-bold uppercase">{ord.shippingLabel.carrier}</span>
                            </div>
                            <div className="text-right">
                              <span className="text-gray-400 text-[7px] block uppercase">Tracking ID</span>
                              <span className="font-bold underline text-black">{ord.shippingLabel.trackingNumber}</span>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}

                    {/* Single-Item Interactive Review Form Overlay inside orders tab */}
                    {reviewProductId && (
                      <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-neutral-900 text-white p-4 border border-black space-y-3 relative rounded-none mt-2"
                      >
                        <h4 className="font-serif text-xs text-white flex items-center gap-1.5 border-b border-neutral-800 pb-1.5">
                          <MessageSquare className="w-4 h-4 text-white" />
                          <span>Submit Verified Atelier Review</span>
                        </h4>
                        
                        <div className="text-[10px] text-neutral-400">
                          Product:{" "}
                          <span className="text-white font-medium">
                            {products.find((p) => p.id === reviewProductId)?.name}
                          </span>
                        </div>

                        <form onSubmit={handlePostReview} className="space-y-3">
                          {/* Star Rating Select */}
                          <div className="flex items-center gap-1 bg-black/30 p-1.5">
                            <span className="text-[9px] uppercase tracking-wider text-neutral-400 font-mono mr-2">
                              Your Assessment:
                            </span>
                            {[1, 2, 3, 4, 5].map((star) => (
                              <button
                                key={star}
                                type="button"
                                onClick={() => setReviewRating(star)}
                                className="p-0.5 cursor-pointer"
                              >
                                <Star
                                  className={`w-4 h-4 ${
                                    star <= reviewRating ? "text-yellow-400 fill-yellow-400" : "text-neutral-500"
                                  }`}
                                />
                              </button>
                            ))}
                          </div>

                          {/* Written Assessment */}
                          <div className="space-y-1">
                            <label className="text-[9px] uppercase tracking-widest text-[#999] font-mono block">
                              Comments / Fit report
                            </label>
                            <textarea
                              required
                              value={reviewComment}
                              onChange={(e) => setReviewComment(e.target.value)}
                              placeholder="Review fit characteristics, fabric weave, and shipping state..."
                              className="w-full bg-neutral-800 border border-neutral-700 p-2 text-xs text-white outline-none focus:border-white h-20 placeholder-neutral-500"
                            />
                          </div>

                          <div className="flex gap-2 text-[9px] font-bold uppercase tracking-widest font-mono">
                            <button
                              type="submit"
                              className="bg-white text-black hover:bg-neutral-100 flex-1 py-2 font-bold cursor-pointer"
                            >
                              Post verified review
                            </button>
                            <button
                              type="button"
                              onClick={() => setReviewProductId(null)}
                              className="bg-transparent text-neutral-400 hover:text-white border border-neutral-700 px-3 cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        </form>
                      </motion.div>
                    )}
                  </div>
                )}
              </motion.div>
            )}

            {/* CREDENTIALS TAB */}
            {activeTab === "profile" && (
              <motion.div
                key="profile-pane"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                <div className="border border-gray-150 p-4 space-y-4 bg-white">
                  <div className="flex items-center gap-2">
                    <User className="w-5 h-5 text-black shrink-0" />
                    <div>
                      <h4 className="font-serif text-sm text-luxury-black font-semibold">
                        VIP Profile Coordinates
                      </h4>
                      <p className="text-[9px] uppercase tracking-widest text-gray-400">
                        Edit checkout autocompletion structures
                      </p>
                    </div>
                  </div>

                  <form onSubmit={handleSaveProfile} className="space-y-3.5 pt-2">
                    {/* Buyer Name */}
                    <div className="space-y-1">
                      <label className="text-[9px] uppercase tracking-widest text-gray-400 font-mono block">
                        VIP Customer Name
                      </label>
                      <input
                        required
                        type="text"
                        value={editingName}
                        onChange={(e) => setEditingName(e.target.value)}
                        className="w-full bg-neutral-50 border border-gray-200 px-3 py-2 text-xs outline-none focus:border-black font-sans"
                      />
                    </div>

                    {/* Buyer Email */}
                    <div className="space-y-1">
                      <label className="text-[9px] uppercase tracking-widest text-gray-400 font-mono block">
                        VIP Account Email
                      </label>
                      <input
                        required
                        type="email"
                        value={editingEmail}
                        onChange={(e) => setEditingEmail(e.target.value)}
                        className="w-full bg-neutral-50 border border-gray-200 px-3 py-2 text-xs outline-none focus:border-black font-sans"
                      />
                    </div>

                    {/* Shipping Address details */}
                    <div className="pt-2 border-t border-gray-100 space-y-3">
                      <span className="text-[9px] uppercase tracking-widest text-gray-400 font-mono block">
                        Default Air Carriage Destination
                      </span>

                      <div className="space-y-1">
                        <label className="text-[8px] text-gray-400 uppercase">Street Address</label>
                        <input
                          type="text"
                          value={editingStreet}
                          onChange={(e) => setEditingStreet(e.target.value)}
                          className="w-full bg-neutral-50 border border-gray-200 px-2 py-1.5 text-xs outline-none focus:border-black"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="text-[8px] text-gray-400 uppercase">City</label>
                          <input
                            type="text"
                            value={editingCity}
                            onChange={(e) => setEditingCity(e.target.value)}
                            className="w-full bg-neutral-50 border border-gray-200 px-2 py-1.5 text-xs outline-none focus:border-black"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[8px] text-gray-400 uppercase">Postal Code</label>
                          <input
                            type="text"
                            value={editingPostalCode}
                            onChange={(e) => setEditingPostalCode(e.target.value)}
                            className="w-full bg-neutral-50 border border-gray-200 px-2 py-1.5 text-xs outline-none focus:border-black font-mono"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[8px] text-gray-400 uppercase">Country</label>
                        <input
                          type="text"
                          value={editingCountry}
                          onChange={(e) => setEditingCountry(e.target.value)}
                          className="w-full bg-neutral-50 border border-gray-200 px-2 py-1.5 text-xs outline-none focus:border-black"
                        />
                      </div>
                    </div>

                    {profileMsg && (
                      <p className="text-[10px] text-green-600 font-bold font-mono tracking-wide">
                        ✓ {profileMsg}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full bg-black hover:bg-neutral-800 text-white py-3 leading-none text-[10px] uppercase tracking-widest font-bold cursor-pointer"
                    >
                      Update Profile Coordinates
                    </button>
                  </form>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Elegant Footer */}
        <div className="bg-luxury-offwhite p-4 border-t border-gray-100 flex items-center gap-1.5 text-[9px] uppercase tracking-widest text-gray-500 justify-center">
          <ShieldCheck className="w-4 h-4 text-black" />
          <span>Accredited Atelier Membership</span>
        </div>
      </motion.div>
    </div>
  );
}
