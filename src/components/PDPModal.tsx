import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Check, Globe, HelpCircle, ShieldAlert, Sparkles, Scale, Info, Play, RotateCcw, Heart, Star, MessageSquare } from "lucide-react";
import { Product, ProductVariant, ProductReview, Order } from "../types";
import LiquidButton from "./LiquidButton";
import { SIZE_RECOMMENDER_CHART } from "../data/mockData";

interface PDPModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToBag: (product: Product, variant: ProductVariant, quantity: number) => void;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  reviews: ProductReview[];
  onAddReview: (productId: string, rating: number, comment: string) => void;
  currentUser: { email: string; name: string };
  onSimulatePurchase: (productId: string) => void;
  orders: Order[];
}

export default function PDPModal({
  product,
  onClose,
  onAddToBag,
  isWishlisted,
  onToggleWishlist,
  reviews,
  onAddReview,
  currentUser,
  onSimulatePurchase,
  orders,
}: PDPModalProps) {
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [activeImage, setActiveImage] = useState("");
  const [qnt, setQnt] = useState(1);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [isVideoSwaying, setIsVideoSwaying] = useState(true);

  // Leave active review form states
  const [userRating, setUserRating] = useState(5);
  const [userComment, setUserComment] = useState("");
  const [submittedReviewStatus, setSubmittedReviewStatus] = useState(false);

  // Zoom magnifier states
  const [zoomStyle, setZoomStyle] = useState<React.CSSProperties>({ display: "none" });
  const zoomContainerRef = useRef<HTMLDivElement | null>(null);

  // Fabric Flow Canvas ref
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Initialize selections when product changes
  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors[0]?.name || "");
      setSelectedSize(product.sizes[0] || "");
      setActiveImage(product.primaryImage);
      setQnt(1);
    }
  }, [product]);

  // Animated physical fabric flow simulation loop
  useEffect(() => {
    if (!product || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let time = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const w = canvas.width;
      const h = canvas.height;

      // Draw elegant fabric folds background
      const gradient = ctx.createLinearGradient(0, 0, w, h);
      gradient.addColorStop(0, "#F5F5F5");
      gradient.addColorStop(0.5, "#EAEAEA");
      gradient.addColorStop(1, "#F0F0FF");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);

      // Render physical fluid fabric waving lines based on fabricFlowFactor
      ctx.lineWidth = 1.5;
      const waveCount = 5;
      const speed = isVideoSwaying ? product.fabricFlowFactor * 0.05 : 0;

      for (let i = 0; i < waveCount; i++) {
        ctx.beginPath();
        const alpha = 0.12 + (i / waveCount) * 0.08;
        ctx.strokeStyle = `rgba(11, 11, 11, ${alpha})`;

        const amplitude = 15 + i * 4;
        const wavelength = 50 + i * 15;
        const offset = i * (h / waveCount);

        for (let x = 0; x <= w; x++) {
          const y = offset + Math.sin(x / wavelength + time + i) * amplitude;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Center text watermark
      ctx.font = "italic 9px Playfair Display";
      ctx.fillStyle = "rgba(11, 11, 11, 0.45)";
      ctx.fillText(`${product.originCountry} Fabric Flow Simulation (${product.fabricFlowFactor} Hz)`, 15, h - 15);

      time += speed;
      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [product, isVideoSwaying]);

  if (!product) return null;

  // Find active variant SKU and stock
  const activeVariant = product.variants.find(
    (v) => v.size === selectedSize && v.color === selectedColor
  ) || product.variants[0];

  const activeStock = activeVariant ? activeVariant.stock : 0;

  // Resolve Reviews & dynamic stats
  const productReviews = reviews.filter((r) => r.productId === product.id);
  const avgRating =
    productReviews.length > 0
      ? productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length
      : product.rating || 5;

  const hasPurchased = orders.some(
    (order) =>
      order.customerEmail.trim().toLowerCase() === currentUser.email.trim().toLowerCase() &&
      order.items.some((item) => item.productId === product.id)
  );

  // Zoom Handler on Primary High-res Image
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!zoomContainerRef.current) return;
    const { left, top, width, height } = zoomContainerRef.current.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;

    const xPercent = (x / width) * 100;
    const yPercent = (y / height) * 100;

    setZoomStyle({
      display: "block",
      backgroundImage: `url(${activeImage})`,
      backgroundPosition: `${xPercent}% ${yPercent}%`,
      backgroundSize: "220%",
      left: `${x}px`,
      top: `${y}px`,
      transform: "translate(-50%, -50%)",
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({ display: "none" });
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex justify-end">
        {/* Full Slider Overlay Container */}
        <motion.div
          initial={{ x: "100%", opacity: 0.9 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: "100%", opacity: 0.9 }}
          transition={{ type: "spring", damping: 25, stiffness: 180 }}
          className="bg-white w-full max-w-5xl h-full shadow-2xl relative overflow-y-auto flex flex-col md:flex-row border-l border-gray-200"
        >
          {/* Close Trigger Button */}
          <button
            onClick={onClose}
            className="absolute top-6 left-6 z-50 bg-luxury-black text-white hover:bg-neutral-800 p-2.5 transition-colors duration-300 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left Block: Gallery, Magnifier Zoom and Physical Fiber flow video */}
          <div className="w-full md:w-1/2 bg-luxury-offwhite p-6 flex flex-col justify-between border-r border-gray-100 pt-20">
            <div>
              {/* Product title breadcrumb */}
              <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-gray-400 mb-4 font-mono">
                <span>Atelier</span>
                <span>/</span>
                <span>{product.category}</span>
                <span>/</span>
                <span className="text-gray-950 font-semibold">{product.originCountry}</span>
              </div>

              {/* Master Display Image with detailed zoomed-lens container */}
              <div
                ref={zoomContainerRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="relative aspect-[3/4] w-full overflow-hidden bg-white border border-gray-100 cursor-zoom-in mb-4"
              >
                <img
                  src={activeImage}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />

                {/* Interactive Circular Magnifier Lens lens */}
                <div
                  className="absolute pointer-events-none rounded-full border-2 border-black/35 shadow-2xl w-36 h-36 bg-no-repeat"
                  style={zoomStyle}
                />
              </div>

              {/* Gallery Thumbnails */}
              <div className="flex gap-2">
                {product.gallery.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(img)}
                    className={`w-16 h-20 border overflow-hidden transition-all duration-300 ${
                      activeImage === img ? "border-black scale-105" : "border-gray-200"
                    }`}
                  >
                    <img src={img} alt="Detail" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </button>
                ))}
              </div>
            </div>

            {/* Simulated Live-Fabric-Flow Video player loop */}
            <div className="mt-8 border border-gray-200 p-4 bg-white">
              <div className="flex justify-between items-center mb-2">
                <span className="text-[10px] uppercase font-mono tracking-widest text-luxury-black flex items-center gap-1.5">
                  <Play className="w-3.5 h-3.5 text-black" />
                  <span>Fabric-Flow Motion Analysis</span>
                </span>
                <button
                  onClick={() => setIsVideoSwaying(!isVideoSwaying)}
                  className="text-[9px] uppercase tracking-wider text-gray-500 hover:text-luxury-black flex items-center gap-1"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>{isVideoSwaying ? "Pause Simulation" : "Resume Flow"}</span>
                </button>
              </div>
              <canvas
                ref={canvasRef}
                width={400}
                height={120}
                className="w-full bg-luxury-offwhite border border-gray-100 h-28"
              />
              <p className="text-[9px] text-gray-400 mt-1.5 leading-relaxed">
                Our dynamic loop evaluates how Italian cashmere and Japanese raw silk behave on physical movement. Simulated drape flow rating represents high responsiveness to air current and bodily posture.
              </p>
            </div>
          </div>

          {/* Right Block: Content, variants selection & checkout trigger */}
          <div className="w-full md:w-1/2 p-8 pt-20 flex flex-col justify-between">
            <div className="space-y-6">
              
              {/* Manufacturer Lineage */}
              <div className="flex items-center gap-2">
                <span className="bg-luxury-black text-white px-2 py-0.5 text-[8px] uppercase tracking-widest font-mono">
                  Atelier Sourced
                </span>
                <span className="font-serif italic text-xs text-[#0B0B0B]">
                  Direct import from {product.originCountry}
                </span>
              </div>

              {/* Title & Price */}
              <div>
                <div className="flex items-center gap-1.5 mb-2">
                  <div className="flex text-yellow-500">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-3 h-3 ${
                          star <= Math.round(avgRating) ? "fill-yellow-500 text-yellow-500" : "text-gray-200"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-mono text-[10px] text-gray-500">
                    {avgRating.toFixed(1)} ({productReviews.length} reviews)
                  </span>
                </div>
                <h2 className="font-serif text-2xl tracking-wide text-luxury-black mb-1">
                  {product.name}
                </h2>
                <div className="flex items-center gap-3 pt-1">
                  <span className="font-mono text-lg font-semibold text-luxury-black">
                    ${product.price.toLocaleString()} USD
                  </span>
                  {product.originalPrice && (
                    <span className="font-mono text-xs line-through text-gray-400">
                      ${product.originalPrice.toLocaleString()}
                    </span>
                  )}
                  <span className="text-[8px] bg-gray-100 text-black px-2 py-1 uppercase tracking-widest font-medium">
                    Import Pre-cleared
                  </span>
                </div>
              </div>

              {/* Composition and Description */}
              <div className="space-y-2 border-t border-gray-100 pt-4">
                <h4 className="text-[10px] uppercase tracking-widest font-bold text-gray-400">
                  Curated Profile
                </h4>
                <p className="text-xs text-gray-600 leading-relaxed font-light font-sans">
                  {product.description}
                </p>
              </div>

              {/* Material Composition details */}
              <div className="grid grid-cols-2 gap-2 bg-luxury-offwhite p-3 border border-gray-100">
                {product.materials.map((m, idx) => (
                  <div key={idx} className="flex justify-between items-center text-[11px]">
                    <span className="text-gray-500 font-light">{m.fabric}:</span>
                    <span className="font-mono font-medium text-luxury-black">{m.percentage}%</span>
                  </div>
                ))}
              </div>

              {/* Custom Variant: Color Picker */}
              <div className="space-y-2">
                <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400 block">
                  Select Atelier Shade: <span className="text-luxury-black font-semibold uppercase">{selectedColor}</span>
                </span>
                <div className="flex gap-3">
                  {product.colors.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setSelectedColor(c.name)}
                      className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 cursor-pointer ${
                        selectedColor === c.name
                          ? "border-black scale-105"
                          : "border-gray-200 hover:border-luxury-black"
                      }`}
                      style={{ backgroundColor: c.hex }}
                      title={c.name}
                    >
                      {selectedColor === c.name && (
                        <div
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: c.name === "Pearl Ivory" ? "#0b0b0b" : "#ffffff" }}
                        />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Variant: Size Picker with Guide drawer trigger */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400">
                    Select Size
                  </span>
                  <button
                    onClick={() => setShowSizeGuide(!showSizeGuide)}
                    className="text-[10px] uppercase tracking-widest text-[#0B0B0B] hover:underline font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>View Size Converter</span>
                  </button>
                </div>
                
                {/* Size guide interactive conversion map */}
                {showSizeGuide && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    className="p-3 bg-luxury-offwhite border border-gray-200 text-[10px] space-y-2 overflow-hidden"
                  >
                    <div className="flex justify-between font-bold border-b border-gray-200 pb-1 text-luxury-black">
                      <span>Atelier Sizing</span>
                      <span>US Metric</span>
                      <span>Japan Style</span>
                      <span>Chest Width</span>
                    </div>
                    {Object.entries(SIZE_RECOMMENDER_CHART).map(([k, convert]) => (
                      <div key={k} className="flex justify-between font-mono text-gray-500">
                        <span className="font-bold text-luxury-black">{k}</span>
                        <span>Suite {convert.us}</span>
                        <span>{convert.japan}</span>
                        <span>{convert.chest}</span>
                      </div>
                    ))}
                  </motion.div>
                )}

                <div className="flex gap-2">
                  {product.sizes.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`flex-1 py-2 text-xs font-mono border transition-all duration-300 ${
                        selectedSize === sz
                          ? "bg-luxury-black text-white border-luxury-black"
                          : "border-gray-200 text-gray-500 hover:border-luxury-black"
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              {/* Live stock and HS code analytics box */}
              <div className="bg-luxury-offwhite p-3 border border-gray-100 flex justify-between items-center">
                <div className="flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4 text-[#0B0B0B]" />
                  <div className="text-[10px]">
                    <span className="text-gray-400 block uppercase">HS Customs Classification</span>
                    <span className="font-mono text-luxury-black font-semibold">{product.customs.hscode}</span>
                  </div>
                </div>
                <div className="text-right text-[10px]">
                  <span className="text-gray-400 block uppercase">Live Atelier Stock</span>
                  <span className={`font-mono font-semibold ${activeStock > 5 ? "text-green-600" : "text-amber-600"}`}>
                    {activeStock} available
                  </span>
                </div>
              </div>

              {/* Quantity pick */}
              <div className="flex items-center gap-3 border-t border-gray-100 pt-4">
                <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400">
                  Qty :
                </span>
                <div className="flex items-center border border-gray-200">
                  <button
                    onClick={() => setQnt((q) => Math.max(1, q - 1))}
                    className="px-3 py-1 font-mono hover:bg-gray-100 text-sm"
                  >
                    -
                  </button>
                  <span className="px-4 font-mono text-xs font-semibold">{qnt}</span>
                  <button
                    onClick={() => setQnt((q) => Math.min(activeStock || 10, q + 1))}
                    className="px-3 py-1 font-mono hover:bg-gray-100 text-sm"
                  >
                    +
                  </button>
                </div>
              </div>

            </div>

            {/* Add To Bag Primary CTA Button & Wishlist inline toggle */}
            <div className="pt-8 border-t border-gray-100 space-y-3">
              <div className="flex gap-2">
                <LiquidButton
                  onClick={() => {
                    if (activeVariant) {
                      onAddToBag(product, activeVariant, qnt);
                    }
                  }}
                  disabled={activeStock === 0}
                  className="flex-[4] bg-luxury-black text-white text-xs uppercase tracking-[0.25em] py-4 hover:bg-neutral-800 font-bold border border-luxury-black flex justify-center items-center gap-2 transition-all duration-300"
                >
                  {activeStock > 0 ? "Add to luxury Bag" : "Sold Out at Atelier"}
                </LiquidButton>

                <button
                  onClick={() => onToggleWishlist(product.id)}
                  className={`flex-1 flex items-center justify-center border transition-all duration-300 cursor-pointer ${
                    isWishlisted
                      ? "bg-red-50 border-red-200 text-red-500 hover:bg-red-100"
                      : "bg-white border-gray-200 text-gray-500 hover:border-black hover:text-black"
                  }`}
                  title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? "fill-red-500 text-red-500" : ""}`} />
                </button>
              </div>

              <div className="flex justify-between text-[9px] uppercase tracking-widest text-gray-400 font-mono">
                <span>Free Air-Priority courier</span>
                <span>Port clearance: {product.customs.clearancePort}</span>
              </div>
            </div>

            {/* Customer Reviews & Quality Assessments Section */}
            <div className="pt-8 mt-8 border-t border-gray-200 space-y-6">
              <div className="flex justify-between items-center">
                <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-luxury-black flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Verified Assessments</span>
                </h4>
                <span className="font-mono text-[9px] text-gray-400">
                  {productReviews.length} records compiled
                </span>
              </div>

              {/* Rating score stats row */}
              <div className="bg-[#FAF9F6] p-4 border border-gray-150 flex items-center justify-between">
                <div>
                  <span className="block text-[8px] uppercase tracking-widest text-gray-400 font-mono">Average Rating</span>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="font-serif text-xl font-bold text-black">{avgRating.toFixed(1)}</span>
                    <div className="flex text-yellow-500">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-3 h-3 ${
                            star <= Math.round(avgRating) ? "fill-yellow-500 text-yellow-500" : "text-gray-200"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                
                <span className="text-[7px] tracking-widest uppercase font-mono text-[#0B0B0B]/60 bg-gray-100 border border-neutral-200 px-2 py-0.5 font-bold">
                  Certified 100% Authentic
                </span>
              </div>

              {/* Customer submission container / Verified notice buyer */}
              <div className="bg-white border border-gray-150 p-4 space-y-3">
                {hasPurchased ? (
                  <div className="space-y-3">
                    <div className="flex items-center gap-1.5 text-green-700 text-[10px] uppercase tracking-widest font-bold">
                      <Sparkles className="w-4 h-4" />
                      <span>Verified Procured Custom Review</span>
                    </div>

                    {submittedReviewStatus ? (
                      <p className="text-[10px] text-green-600 font-bold font-mono tracking-wide">
                        ✓ Review recorded in active store. See assessments below.
                      </p>
                    ) : (
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          onAddReview(product.id, userRating, userComment);
                          setSubmittedReviewStatus(true);
                          setUserComment("");
                          setUserRating(5);
                          setTimeout(() => setSubmittedReviewStatus(false), 5000);
                        }}
                        className="space-y-3 text-xs"
                      >
                        {/* Rating select stars onClick */}
                        <div className="flex items-center gap-1">
                          <span className="text-[10px] uppercase tracking-wider text-gray-400 font-mono mr-2">
                            Star Rating:
                          </span>
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setUserRating(star)}
                              className="p-0.5 cursor-pointer"
                            >
                              <Star
                                className={`w-4 h-4 ${
                                  star <= userRating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
                                }`}
                              />
                            </button>
                          ))}
                        </div>

                        {/* Comment Text */}
                        <div className="space-y-1">
                          <textarea
                            required
                            value={userComment}
                            onChange={(e) => setUserComment(e.target.value)}
                            placeholder="Review wool thickness, cashmere sheen, seam density, or DHL Courier speeds..."
                            className="w-full bg-neutral-50 border border-gray-200 p-2 text-xs outline-none focus:border-black h-20 font-sans"
                          />
                        </div>

                        <button
                          type="submit"
                          className="w-full bg-black hover:bg-neutral-800 text-white py-2 text-[10px] uppercase tracking-[0.15em] font-bold cursor-pointer transition-colors"
                        >
                          Publish Verified Review
                        </button>
                      </form>
                    )}
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <p className="text-[9px] uppercase tracking-wider text-gray-400 leading-normal font-medium">
                      🔒 Written reviews are exclusive to verified buyers who procured this imported garment.
                    </p>
                    <button
                      onClick={() => onSimulatePurchase(product.id)}
                      className="text-[#0B0B0B] text-[9px] uppercase tracking-widest font-mono font-bold hover:underline cursor-pointer block text-left"
                    >
                      ✦ Simulate VIP purchase on your account to review instantly
                    </button>
                  </div>
                )}
              </div>

              {/* Review Lists */}
              <div className="space-y-4 pt-2">
                {productReviews.length === 0 ? (
                  <p className="text-xs text-gray-400 italic font-light">No reviews compiled for this limited archival item yet.</p>
                ) : (
                  productReviews.map((rev) => (
                    <div key={rev.id} className="border-b border-gray-100 pb-4 last:border-b-0 space-y-1.5 text-left">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="font-serif font-semibold text-xs text-black block">
                            {rev.userName}
                          </span>
                          {rev.verifiedPurchase && (
                            <span className="text-[7px] tracking-widest uppercase font-mono font-bold text-green-700 bg-green-50 border border-green-200 px-1.5 py-0.5 mt-1 inline-block">
                              Verified Procurement
                            </span>
                          )}
                        </div>
                        <span className="font-mono text-[8px] text-gray-400 uppercase">
                          {new Date(rev.createdAt).toLocaleDateString()}
                        </span>
                      </div>

                      {/* Stars */}
                      <div className="flex text-yellow-500">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-3 h-3 ${
                              star <= rev.rating ? "fill-yellow-500 text-yellow-500" : "text-gray-200"
                            }`}
                          />
                        ))}
                      </div>

                      <p className="text-xs text-gray-700 leading-relaxed font-sans italic">
                        "{rev.comment}"
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
