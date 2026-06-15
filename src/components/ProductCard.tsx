import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, ShoppingBag, Eye, Globe, Heart } from "lucide-react";
import { Product } from "../types";

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
  onQuickAdd: (product: Product, size: string) => void;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  key?: React.Key;
}

export default function ProductCard({
  product,
  onViewDetails,
  onQuickAdd,
  isWishlisted,
  onToggleWishlist,
}: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onViewDetails(product)}
      className="group bg-white flex flex-col relative border-b border-r border-gray-100 p-4 transition-all duration-300 cursor-pointer overflow-hidden"
    >
      
      {/* Brand Origin & Badges Row */}
      <div className="flex justify-between items-center mb-2 z-10 text-[9px] uppercase tracking-widest font-mono text-gray-400">
        <div className="flex items-center gap-1">
          <Globe className="w-3 h-3 text-gray-400" />
          <span>Atelier {product.originCountry}</span>
        </div>
        {product.isExclusive && (
          <span className="bg-gray-100 text-[#0B0B0B] border border-gray-200/50 px-2 py-0.5 font-medium text-[8px] inline-flex items-center gap-0.5">
            <Sparkles className="w-2.5 h-2.5 text-gray-500" />
            <span>Limited edition</span>
          </span>
        )}
      </div>

      {/* Cinematic Image container */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-luxury-offwhite mb-4">
        
        {/* Heart Wishlist Overlay button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
          className="absolute top-3 right-3 z-20 p-2 bg-white/90 hover:bg-white text-black border border-gray-200/50 hover:scale-110 active:scale-95 transition-all duration-200 cursor-pointer shadow-sm"
          title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart
            className={`w-3.5 h-3.5 transition-colors duration-200 ${
              isWishlisted ? "text-red-500 fill-red-500" : "text-gray-400 group-hover:text-black"
            }`}
          />
        </button>

        {/* Shimmer Screen loader background */}
        <div className="absolute inset-0 shimmer-screen pointer-events-none opacity-20" />

        {/* Primary Product Shot */}
        <motion.img
          src={product.primaryImage}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
          style={{
            opacity: isHovered ? 0 : 1,
            scale: isHovered ? 1.02 : 1,
          }}
          transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
        />

        {/* Secondary Fit Shot */}
        <motion.img
          src={product.secondaryImage}
          alt={`${product.name} lifestyle`}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
          style={{
            opacity: isHovered ? 1 : 0,
            scale: isHovered ? 1.02 : 1,
          }}
          transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
        />

        {/* Subtle detail overlay on Hover */}
        <div className="absolute inset-y-0 inset-x-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

        {/* Available Sizes Quick-Add Slide-Up overlay */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ y: "15%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "15%", opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-md p-3 border border-gray-200 flex flex-col items-center gap-2"
              onClick={(e) => e.stopPropagation()} // Stop opening PDP modal
            >
              <span className="text-[9px] uppercase tracking-widest text-[#0B0B0B] font-semibold">
                Quick Bag Sizing
              </span>
              <div className="flex gap-1 justify-center w-full">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => onQuickAdd(product, size)}
                    className="flex-1 border border-gray-100 hover:border-black hover:bg-black hover:text-white py-1.5 text-[10px] font-mono text-gray-700 transition-all duration-200 cursor-pointer"
                  >
                    {size}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Garment Details */}
      <div className="flex flex-col mt-auto">
        <h3 className="font-serif text-[13px] tracking-wide text-luxury-black line-clamp-1 group-hover:text-gray-600 transition-colors duration-300">
          {product.name}
        </h3>
        
        <div className="flex justify-between items-end mt-2">
          {/* Price blocks */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-medium text-luxury-black">
              ${product.price.toLocaleString()}
            </span>
            {product.originalPrice && (
              <span className="text-[10px] font-mono line-through text-gray-400">
                ${product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>

          {/* Quick Peek CTA */}
          <span className="text-[9px] uppercase tracking-widest text-gray-500 font-semibold group-hover:text-black group-hover:underline transition-all duration-300 flex items-center gap-0.5">
            <Eye className="w-3 h-3 text-gray-400 group-hover:text-black" />
            <span>Examine</span>
          </span>
        </div>

        {/* Fabrics Composition Preview labels */}
        <div className="flex flex-wrap gap-1 mt-2.5">
          {product.materials.map((mat, i) => (
            <span
              key={i}
              className="text-[8px] bg-luxury-offwhite text-gray-500 px-1.5 py-0.5 font-light"
            >
              {mat.percentage}% {mat.fabric}
            </span>
          ))}
        </div>
      </div>

    </motion.div>
  );
}
