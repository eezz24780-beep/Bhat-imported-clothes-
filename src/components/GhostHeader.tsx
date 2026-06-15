import { useState, useEffect } from "react";
import { ShoppingBag, Settings, Store, Globe, Award, ShieldAlert, User } from "lucide-react";

interface GhostHeaderProps {
  cartCount: number;
  onCartOpen: () => void;
  onAccountOpen: () => void;
  currentView: "shop" | "admin";
  setCurrentView: (view: "shop" | "admin") => void;
  onCategoryFilter: (category: string) => void;
  activeCategory: string;
}

export default function GhostHeader({
  cartCount,
  onCartOpen,
  onAccountOpen,
  currentView,
  setCurrentView,
  onCategoryFilter,
  activeCategory
}: GhostHeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
        isScrolled
          ? "bg-white/85 backdrop-blur-md shadow-sm border-b border-gray-100 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        
        {/* Brand Information & Interactive View Toggle */}
        <div className="flex items-center gap-6">
          <div className="flex flex-col">
            <span
              className={`font-serif text-lg tracking-[0.25em] h-6 flex items-center transition-colors duration-300 ${
                isScrolled ? "text-luxury-black font-semibold" : "text-luxury-black md:text-white"
              }`}
            >
              BHAT
            </span>
            <span
              className={`text-[8px] uppercase tracking-[0.3em] font-light transition-colors duration-300 ${
                isScrolled ? "text-gray-500 font-medium" : "text-gray-400 md:text-gray-300"
              }`}
            >
              Imported Clothes
            </span>
          </div>

          {/* Quick View Switcher button with elegant border style */}
          <div className="hidden sm:flex items-center gap-1 bg-black/5 p-1 rounded-none border border-black/10">
            <button
              onClick={() => setCurrentView("shop")}
              className={`px-3 py-1 text-[10px] uppercase font-semibold tracking-widest transition-all duration-300 flex items-center gap-1 leading-none cursor-pointer ${
                currentView === "shop"
                  ? "bg-luxury-black text-white"
                  : "text-gray-500 hover:text-luxury-black"
              }`}
            >
              <Store className="w-3 h-3" />
              <span>Boutique</span>
            </button>
            <button
              onClick={() => setCurrentView("admin")}
              className={`px-3 py-1 text-[10px] uppercase font-semibold tracking-widest transition-all duration-300 flex items-center gap-1 leading-none cursor-pointer ${
                currentView === "admin"
                  ? "bg-luxury-black text-white font-bold"
                  : "text-gray-500 hover:text-luxury-black"
              }`}
            >
              <Settings className="w-3 h-3" />
              <span>Atelier Admin</span>
            </button>
          </div>
        </div>

        {/* Categories Menu Filter - Hidden if in Admin View */}
        {currentView === "shop" && (
          <nav className="hidden lg:flex items-center gap-8">
            {["all", "outerwear", "knitwear", "tailoring", "accessories"].map((cat) => (
              <button
                key={cat}
                onClick={() => onCategoryFilter(cat)}
                className={`text-[11px] uppercase tracking-[0.2em] font-semibold transition-all duration-300 relative py-1 cursor-pointer ${
                  activeCategory === cat
                    ? "text-luxury-black"
                    : isScrolled
                    ? "text-gray-400 hover:text-luxury-black"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                {cat}
                {activeCategory === cat && (
                  <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-luxury-black transition-transform duration-300" />
                )}
              </button>
            ))}
          </nav>
        )}

        {/* Actions section */}
        <div className="flex items-center gap-4">
          
          {/* Active indicator bar showing origin imports */}
          <div className="hidden xl:flex items-center gap-2 text-[10px] tracking-wider uppercase font-light text-gray-500">
            <Globe className="w-3 h-3 text-gray-400 animate-spin-slow" style={{ animationDuration: "12s" }} />
            <span className={`${isScrolled ? "text-gray-400" : "text-gray-300"}`}>Direct Atelier Courier</span>
          </div>

          {/* Quick Mobile view switcher */}
          <div className="sm:hidden flex items-center gap-1 bg-black/5 p-1 rounded-none">
            <button
              onClick={() => setCurrentView(currentView === "shop" ? "admin" : "shop")}
              className="p-1.5 text-luxury-black hover:text-gray-600"
              title="Toggle View"
            >
              {currentView === "shop" ? <Settings className="w-4 h-4" /> : <Store className="w-4 h-4" />}
            </button>
          </div>

          {/* VIP Account / Wishlist Button */}
          {currentView === "shop" && (
            <button
              onClick={onAccountOpen}
              className={`p-2 transition-transform duration-300 hover:scale-[1.05] flex items-center gap-2 cursor-pointer ${
                isScrolled ? "text-luxury-black" : "text-luxury-black md:text-white"
              }`}
              title="Atelier VIP Account & Wishlist"
            >
              <User className="w-5 h-5" />
              <div className="hidden xs:flex flex-col text-left leading-none">
                <span className="text-[8px] uppercase tracking-wider text-gray-400">Account</span>
                <span className={`text-[10px] font-bold font-mono ${
                  isScrolled ? "text-luxury-black" : "text-luxury-black md:text-white"
                }`}>
                  Wishlist
                </span>
              </div>
            </button>
          )}

          {/* Shopping Bag Button */}
          {currentView === "shop" && (
            <button
              onClick={onCartOpen}
              className={`relative p-2 transition-transform duration-300 hover:scale-[1.05] flex items-center gap-2 cursor-pointer ${
                isScrolled ? "text-luxury-black" : "text-luxury-black md:text-white"
              }`}
            >
              <ShoppingBag className="w-5 h-5" />
              <div className="flex flex-col text-left leading-none">
                <span className="text-[8px] uppercase tracking-wider text-gray-400">Bag</span>
                <span className={`text-[10px] font-bold font-mono ${
                  isScrolled ? "text-luxury-black" : "text-luxury-black md:text-white"
                }`}>
                  {cartCount} {cartCount === 1 ? "item" : "items"}
                </span>
              </div>

              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-luxury-black text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-white">
                  {cartCount}
                </span>
              )}
            </button>
          )}
        </div>

      </div>
    </header>
  );
}
