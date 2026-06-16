import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Globe, Award, Sparkles, AlertCircle, Compass, Truck, Scale, ShieldCheck, Tag, Heart } from "lucide-react";
import { Product, CartItem, Order, Coupon, ProductVariant, ProductReview } from "./types";
import { INITIAL_PRODUCTS, INITIAL_COUPONS, INITIAL_ORDERS, INITIAL_REVIEWS } from "./data/mockData";

// Components
import GhostHeader from "./components/GhostHeader";
import ProductCard from "./components/ProductCard";
import PDPModal from "./components/PDPModal";
import SideCart from "./components/SideCart";
import CheckoutModal from "./components/CheckoutModal";
import AdminPanel from "./components/AdminPanel";
import FloatingBubbles from "./components/FloatingBubbles";
import AccountModal from "./components/AccountModal";
import AdminLogin from "./components/AdminLogin";
import AboutPage from "./components/AboutPage";
import ContactPage from "./components/ContactPage";

export default function App() {
  // Master Synced Datastore states (syncs to LocalStorage for full persistence!)
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem("bhat_products");
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem("bhat_orders");
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  const [coupons, setCoupons] = useState<Coupon[]>(() => {
    const saved = localStorage.getItem("bhat_coupons");
    return saved ? JSON.parse(saved) : INITIAL_COUPONS;
  });

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem("bhat_cart");
    return saved ? JSON.parse(saved) : [];
  });

  // Wishlist, Reviews & Member Profile states
  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem("bhat_wishlist");
    return saved ? JSON.parse(saved) : [];
  });

  const [reviews, setReviews] = useState<ProductReview[]>(() => {
    const saved = localStorage.getItem("bhat_reviews");
    return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem("bhat_current_user");
    return saved
      ? JSON.parse(saved)
      : {
          name: "VIP Guest",
          email: "mujtabamohd80@gmail.com",
          street: "720 Fifth Avenue",
          city: "New York",
          postalCode: "10019",
          country: "United States",
        };
  });

  const [isAccountOpen, setIsAccountOpen] = useState(false);

  // Secure admin session state initialized with sessionStorage longevity
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() => {
    const saved = sessionStorage.getItem("bhat_admin_authenticated");
    return saved === "true";
  });

  // UI Control states
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [currentView, setCurrentView] = useState<"shop" | "admin" | "about" | "contact">("shop");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  
  // Ajax visual pulse track
  const [recentAddedId, setRecentAddedId] = useState<string | null>(null);

  // Checkout pricing state proxy
  const [appliedPromo, setAppliedPromo] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState(0);

  // Sync state to local storage to simulate backend database longevity
  useEffect(() => {
    localStorage.setItem("bhat_products", JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem("bhat_orders", JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem("bhat_coupons", JSON.stringify(coupons));
  }, [coupons]);

  useEffect(() => {
    localStorage.setItem("bhat_cart", JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem("bhat_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem("bhat_reviews", JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem("bhat_current_user", JSON.stringify(currentUser));
  }, [currentUser]);

  // Wishlist and Review Handlers
  const handleToggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      } else {
        return [...prev, productId];
      }
    });
  };

  const handleUpdateProfile = (updated: any) => {
    setCurrentUser(updated);
  };

  const handleAddReview = (productId: string, rating: number, comment: string) => {
    const newReview: ProductReview = {
      id: `rev-${Date.now()}`,
      productId,
      userName: currentUser.name,
      userEmail: currentUser.email,
      rating,
      comment,
      createdAt: new Date().toISOString(),
      verifiedPurchase: true,
    };
    setReviews((prev) => [newReview, ...prev]);

    // Also update overall average on the products list so they match
    setProducts((prevProducts) =>
      prevProducts.map((p) => {
        if (p.id === productId) {
          const productReviews = [newReview, ...reviews.filter((r) => r.productId === productId)];
          const newAvg = productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length;
          return {
            ...p,
            rating: Number(newAvg.toFixed(1)),
            reviewCount: productReviews.length,
          };
        }
        return p;
      })
    );
  };

  const handleSimulatePurchase = (productId: string) => {
    const p = products.find((prod) => prod.id === productId);
    if (!p) return;
    
    const newOrder: Order = {
      id: `ORD-MOCK-${Math.floor(10000 + Math.random() * 90000)}`,
      customerName: currentUser.name,
      customerEmail: currentUser.email,
      shippingAddress: {
        street: currentUser.street,
        city: currentUser.city,
        postalCode: currentUser.postalCode,
        country: currentUser.country,
      },
      items: [
        {
          productId: p.id,
          productName: p.name,
          sku: p.variants[0]?.sku || `BHAT-${p.id}-M`,
          color: p.variants[0]?.color || p.colors[0]?.name || "Neutral",
          size: p.variants[0]?.size || p.sizes[0] || "M",
          price: p.price,
          quantity: 1,
        },
      ],
      discountAmount: 0,
      subtotal: p.price,
      total: p.price,
      status: "Delivered",
      createdAt: new Date().toISOString(),
    };

    setOrders((prev) => [newOrder, ...prev]);
  };

  // Cart Handlers
  const handleAddToBag = (product: Product, variant: ProductVariant, quantity: number) => {
    const itemId = `${product.id}-${variant.sku}`;

    setCartItems((prevItems) => {
      const existing = prevItems.find((i) => i.id === itemId);
      if (existing) {
        return prevItems.map((i) =>
          i.id === itemId ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [...prevItems, { id: itemId, product, variant, quantity }];
    });

    // Fire Ajax sidecart drawer instantly and pulse newly added item
    setRecentAddedId(itemId);
    setIsCartOpen(true);
    setSelectedProduct(null); // Close PDP modal for seamless workflow

    // Prune newly added indicator pulse after 3 seconds
    setTimeout(() => {
      setRecentAddedId(null);
    }, 4500);
  };

  const handleQuickAdd = (product: Product, size: string) => {
    // Locate correct variant matching selected size standard
    const variant = product.variants.find((v) => v.size === size) || product.variants[0];
    handleAddToBag(product, variant, 1);
  };

  const handleUpdateQty = (itemId: string, newQty: number) => {
    setCartItems((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, quantity: newQty } : item))
    );
  };

  const handleRemoveItem = (itemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  // Launch Encrypted checkout flow
  const handleOpenCheckout = (promo: string, discount: number) => {
    setAppliedPromo(promo);
    setAppliedDiscount(discount);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  // Final Order placement success - update inventory and analytics metrics
  const handleOrderSuccess = (customerDetails: {
    customerName: string;
    customerEmail: string;
    street: string;
    city: string;
    postalCode: string;
    country: string;
  }) => {
    const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
    const total = Math.max(0, subtotal - appliedDiscount);

    const newOrder: Order = {
      id: `ORD-${Math.floor(10000 + Math.random() * 90000)}`,
      customerName: customerDetails.customerName,
      customerEmail: customerDetails.customerEmail,
      shippingAddress: {
        street: customerDetails.street,
        city: customerDetails.city,
        postalCode: customerDetails.postalCode,
        country: customerDetails.country,
      },
      items: cartItems.map((c) => ({
        productId: c.product.id,
        productName: c.product.name,
        sku: c.variant.sku,
        color: c.variant.color,
        size: c.variant.size,
        price: c.product.price,
        quantity: c.quantity,
      })),
      couponCode: appliedPromo || undefined,
      discountAmount: appliedDiscount,
      subtotal,
      total,
      status: "Pending",
      createdAt: new Date().toISOString(),
    };

    // Update orders pipeline
    setOrders((prev) => [newOrder, ...prev]);

    // Lower stock values in Product inventory variants
    setProducts((prevProd) =>
      prevProd.map((p) => {
        const matchingCartItems = cartItems.filter((c) => c.product.id === p.id);
        if (matchingCartItems.length === 0) return p;

        return {
          ...p,
          variants: p.variants.map((v) => {
            const bought = matchingCartItems.find((c) => c.variant.sku === v.sku);
            if (!bought) return v;
            return {
              ...v,
              stock: Math.max(0, v.stock - bought.quantity),
            };
          }),
        };
      })
    );

    // Increase coupon timesUsed if applicable
    if (appliedPromo) {
      setCoupons((prevC) =>
        prevC.map((c) => (c.code === appliedPromo ? { ...c, timesUsed: c.timesUsed + 1 } : c))
      );
    }

    // Flush active shopping bag
    setCartItems([]);
  };

  const handleAdminLoginSuccess = () => {
    setIsAdminAuthenticated(true);
    sessionStorage.setItem("bhat_admin_authenticated", "true");
  };

  const handleAdminLogout = () => {
    setIsAdminAuthenticated(false);
    sessionStorage.removeItem("bhat_admin_authenticated");
    setCurrentView("shop");
  };

  // Filter Catalog by selected category tab
  const filteredProducts =
    activeCategory === "all"
      ? products
      : products.filter((p) => p.category === activeCategory);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  return (
    <div className="relative min-h-screen bg-white text-luxury-black font-sans selection:bg-luxury-black selection:text-white">
      
      {/* Editorial Navigation Ghost Header */}
      <GhostHeader
        cartCount={cartCount}
        onCartOpen={() => setIsCartOpen(true)}
        currentView={currentView}
        setCurrentView={setCurrentView}
        onCategoryFilter={setActiveCategory}
        activeCategory={activeCategory}
        onAccountOpen={() => setIsAccountOpen(true)}
      />

      <AnimatePresence mode="wait">
        {currentView === "shop" ? (
          <motion.div
            key="boutique-front"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col"
          >
            {/* Cinematic Parallax Hero Banner */}
            <section className="relative h-[100vh] flex items-center justify-center overflow-hidden bg-luxury-black">
              {/* Backing image loop / elegant high-fashion landscape */}
              <div className="absolute inset-0 z-0">
                <img
                  src="https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=1920&q=80"
                  alt="High fashion background aesthetic"
                  className="w-full h-full object-cover object-top opacity-35 scale-[1.03] filter blur-[1px]"
                />
                {/* Visual elegant vignette shadow */}
                <div className="absolute inset-0 bg-gradient-to-b from-luxury-black/30 via-luxury-black/50 to-luxury-black/95 z-10" />
              </div>

              {/* Parallax typographic titles core */}
              <div className="relative z-20 text-center max-w-3xl px-6 space-y-6 pt-16">
                
                <motion.div
                  initial={{ y: 25, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="inline-flex items-center gap-2 border border-white/25 px-4 py-1.5 bg-black/45 rounded-none shadow-sm backdrop-blur-md self-center justify-self-center mx-auto"
                >
                  <Award className="w-3.5 h-3.5 text-white/80" />
                  <span className="text-[9px] uppercase tracking-[0.3em] font-medium text-white block mt-0.5 leading-none">
                    Import Sourcing Atelier Est. 2026
                  </span>
                </motion.div>

                <div className="space-y-2">
                  <motion.h1
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="font-serif text-4xl sm:text-6xl tracking-wider text-white select-none leading-none"
                  >
                    BHAT ARCHIVAL
                  </motion.h1>
                  <motion.p
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="text-[10px] sm:text-xs uppercase tracking-[0.4em] text-gray-300 font-light"
                  >
                    Curators of Exclusive Sourced Global Couture
                  </motion.p>
                </div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.7 }}
                  className="pt-6"
                >
                  <button
                    onClick={() => {
                      const el = document.getElementById("catalog-curation");
                      el?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="group relative px-8 py-3.5 bg-white text-luxury-black text-[10px] uppercase tracking-[0.3em] font-bold overflow-hidden transition-all duration-500 hover:bg-luxury-black hover:text-white border border-white cursor-pointer"
                  >
                    <span className="relative z-10">Explore Collection</span>
                    <div className="absolute inset-0 bg-luxury-black translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                  </button>
                </motion.div>
              </div>

              {/* Scroll indicator animation */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3"
              >
                <span className="text-[8px] uppercase tracking-[0.4em] text-gray-400 font-medium">Scroll to Discover</span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-white/40 to-transparent" />
              </motion.div>
            </section>

            {/* Catalog Grid Section */}
            <section id="catalog-curation" className="py-24 px-6 max-w-7xl mx-auto w-full space-y-16">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-gray-100 pb-12">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-luxury-black/40">
                    <Compass className="w-4 h-4" />
                    <span className="text-[9px] uppercase tracking-[0.3em] font-bold">The Archive</span>
                  </div>
                  <h2 className="font-serif text-3xl tracking-tight text-luxury-black">Seasonal Curation</h2>
                  <p className="text-xs text-gray-500 max-w-md leading-relaxed uppercase tracking-wider">
                    Hand-selected imported silhouettes characterized by superior craftsmanship and timeless architectural integrity.
                  </p>
                </div>
                
                <div className="flex items-center gap-4 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
                  {["all", "outerwear", "knitwear", "tailoring", "accessories"].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`whitespace-nowrap px-4 py-2 text-[10px] uppercase tracking-widest font-bold transition-all duration-300 border cursor-pointer ${
                        activeCategory === cat
                          ? "bg-luxury-black text-white border-luxury-black"
                          : "bg-transparent text-gray-400 border-gray-100 hover:border-gray-300 hover:text-luxury-black"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
                {filteredProducts.map((product, idx) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onQuickAdd={handleQuickAdd}
                    onClick={() => setSelectedProduct(product)}
                    isWishlisted={wishlist.includes(product.id)}
                    onToggleWishlist={handleToggleWishlist}
                    index={idx}
                  />
                ))}
              </div>

              {filteredProducts.length === 0 && (
                <div className="py-32 text-center space-y-4">
                  <Sparkles className="w-8 h-8 text-gray-200 mx-auto" />
                  <p className="text-xs uppercase tracking-widest text-gray-400 font-medium">No archived pieces found in this category.</p>
                </div>
              )}
            </section>

            {/* Brand Values / Trust Section */}
            <section className="bg-neutral-50 border-y border-gray-100 py-20 px-6">
              <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center border border-gray-100">
                    <Truck className="w-5 h-5 text-luxury-black" />
                  </div>
                  <h4 className="text-[11px] uppercase tracking-[0.2em] font-bold">Global Logistics</h4>
                  <p className="text-[10px] text-gray-500 leading-relaxed uppercase tracking-widest px-4">Insured expedited transit from international ateliers directly to your doorstep.</p>
                </div>
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center border border-gray-100">
                    <Scale className="w-5 h-5 text-luxury-black" />
                  </div>
                  <h4 className="text-[11px] uppercase tracking-[0.2em] font-bold">Ethical Sourcing</h4>
                  <p className="text-[10px] text-gray-500 leading-relaxed uppercase tracking-widest px-4">We maintain strict provenance standards, ensuring fair-trade and sustainable production.</p>
                </div>
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center border border-gray-100">
                    <ShieldCheck className="w-5 h-5 text-luxury-black" />
                  </div>
                  <h4 className="text-[11px] uppercase tracking-[0.2em] font-bold">Quality Mandate</h4>
                  <p className="text-[10px] text-gray-500 leading-relaxed uppercase tracking-widest px-4">Every garment undergoes a rigorous 12-point inspection before archival release.</p>
                </div>
              </div>
            </section>

            {/* Footer with minimal aesthetics */}
            <footer className="bg-luxury-black text-white py-20 px-6">
              <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-white/10 pb-16">
                <div className="md:col-span-2 space-y-6">
                  <div className="flex flex-col">
                    <span className="font-serif text-2xl tracking-[0.3em]">BHAT</span>
                    <span className="text-[9px] uppercase tracking-[0.4em] text-gray-500 font-light">Imported Clothes</span>
                  </div>
                  <p className="text-[10px] text-gray-400 max-w-sm leading-relaxed uppercase tracking-widest">
                    A destination for the discerning individual, offering a curated selection of international high-fashion imports that transcend seasonal trends.
                  </p>
                </div>
                
                <div className="space-y-6">
                  <h5 className="text-[11px] uppercase tracking-widest font-bold">Concierge</h5>
                  <ul className="space-y-3 text-[10px] uppercase tracking-widest text-gray-500">
                    <li><a href="#" className="hover:text-white transition-colors">Shipping Registry</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Returns & Exchanges</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Size Manifesto</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Contact Atelier</a></li>
                  </ul>
                </div>

                <div className="space-y-6">
                  <h5 className="text-[11px] uppercase tracking-widest font-bold">The House</h5>
                  <ul className="space-y-3 text-[10px] uppercase tracking-widest text-gray-500">
                    <li><a href="#" className="hover:text-white transition-colors">Our Provenance</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Atelier Locations</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Terms of Carriage</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Privacy Encryption</a></li>
                  </ul>
                </div>
              </div>

              <div className="max-w-7xl mx-auto pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
                <p className="text-[9px] uppercase tracking-widest text-gray-600 font-mono">
                  &copy; 2026 BHAT IMPORTED CLOTHES. ALL RIGHTS RESERVED.
                </p>
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-[9px] uppercase tracking-widest text-gray-600 font-mono">System Secure</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-gray-600" />
                    <span className="text-[9px] uppercase tracking-widest text-gray-600 font-mono">SSL Encrypted</span>
                  </div>
                </div>
              </div>
            </footer>
          </motion.div>
        ) : currentView === "about" ? (
          <div className="pt-24 min-h-screen">
            <AboutPage onBack={() => setCurrentView("shop")} />
          </div>
        ) : currentView === "contact" ? (
          <div className="pt-24 min-h-screen">
            <ContactPage onBack={() => setCurrentView("shop")} />
          </div>
        ) : (
          <motion.div
            key="admin-console"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            {!isAdminAuthenticated ? (
              <AdminLogin
                onLoginSuccess={handleAdminLoginSuccess}
                onCancel={() => setCurrentView("shop")}
              />
            ) : (
              <AdminPanel
                products={products}
                orders={orders}
                coupons={coupons}
                onUpdateProducts={setProducts}
                onUpdateOrders={setOrders}
                onUpdateCoupons={setCoupons}
                onLogout={handleAdminLogout}
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>
          <motion.div
            key="boutique-front"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col"
          >
            {/* Cinematic Parallax Hero Banner */}
            <section className="relative h-[100vh] flex items-center justify-center overflow-hidden bg-luxury-black">
              {/* Backing image loop / elegant high-fashion landscape */}
              <div className="absolute inset-0 z-0">
                <img
                  src="https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=1920&q=80"
                  alt="High fashion background aesthetic"
                  className="w-full h-full object-cover object-top opacity-35 scale-[1.03] filter blur-[1px]"
                />
                {/* Visual elegant vignette shadow */}
                <div className="absolute inset-0 bg-gradient-to-b from-luxury-black/30 via-luxury-black/50 to-luxury-black/95 z-10" />
              </div>

              {/* Parallax typographic titles core */}
              <div className="relative z-20 text-center max-w-3xl px-6 space-y-6 pt-16">
                
                <motion.div
                  initial={{ y: 25, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="inline-flex items-center gap-2 border border-white/25 px-4 py-1.5 bg-black/45 rounded-none shadow-sm backdrop-blur-md self-center justify-self-center mx-auto"
                >
                  <Award className="w-3.5 h-3.5 text-white/80" />
                  <span className="text-[9px] uppercase tracking-[0.3em] font-medium text-white block mt-0.5 leading-none">
                    Import Sourcing Atelier Est. 2026
                  </span>
                </motion.div>

                <div className="space-y-2">
                  <motion.h1
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="font-serif text-4xl sm:text-6xl tracking-wider text-white select-none leading-none"
                  >
                    BHAT ARCHIVAL
                  </motion.h1>
                  <motion.p
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="text-[10px] sm:text-xs uppercase tracking-[0.4em] text-gray-300 font-light"
                  >
                    Curators of Exclusive Sourced Global Couture
                  </motion.p>
                </div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1.2, delay: 0.8 }}
                  className="pt-6"
                >
                  <a
                    href="#collections"
                    className="border border-white hover:bg-white hover:text-luxury-black text-white text-[10px] uppercase font-bold tracking-[0.25em] px-8 py-3.5 transition-all duration-300 inline-block bg-transparent"
                  >
                    Examine Collectors Edition
                  </a>
                </motion.div>

                {/* Micro metrics strip */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 1 }}
                  className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-xl mx-auto pt-16 text-center border-t border-white/10"
                >
                  <div className="space-y-0.5">
                    <span className="text-[13px] font-mono font-bold text-white/90 leading-none">Paris</span>
                    <span className="block text-[8px] uppercase text-gray-400">Tailoring</span>
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[13px] font-mono font-bold text-white/90 leading-none">Florence</span>
                    <span className="block text-[8px] uppercase text-gray-400">Luxury trench</span>
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[13px] font-mono font-bold text-white/90 leading-none">Kyoto</span>
                    <span className="block text-[8px] uppercase text-gray-400">Mulberry Silk</span>
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[13px] font-mono font-bold text-white/90 leading-none">Seoul</span>
                    <span className="block text-[8px] uppercase text-gray-400">Cotton Terry</span>
                  </div>
                </motion.div>

              </div>
            </section>

            {/* Curated Product Collections Block */}
            <section id="collections" className="bg-white py-16 scroll-mt-10 border-b border-gray-150">
              <div className="max-w-7xl mx-auto px-6">
                
                {/* Heading section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-3 border-b border-gray-150 pb-6 mb-8">
                  <div>
                    <span className="text-[9px] uppercase tracking-widest text-[#0B0B0B]/60 font-bold font-mono">
                      Shop our Curated Vaults
                    </span>
                    <h2 className="font-serif text-3xl text-luxury-black mt-1">
                      Collectors Archival Selections
                    </h2>
                  </div>

                  {/* Desktop Category selector */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {["all", "outerwear", "knitwear", "tailoring", "accessories"].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`px-4 py-1.5 text-[10px] uppercase tracking-wider transition-all duration-200 border cursor-pointer ${
                          activeCategory === cat
                            ? "bg-luxury-black text-white border-luxury-black"
                            : "bg-white text-gray-500 border-gray-200 hover:border-luxury-black hover:text-luxury-black"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Grid list of Product Card interactions */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-gray-100">
                  {filteredProducts.map((p) => (
                    <ProductCard
                      key={p.id}
                      product={p}
                      onViewDetails={setSelectedProduct}
                      onQuickAdd={handleQuickAdd}
                      isWishlisted={wishlist.includes(p.id)}
                      onToggleWishlist={handleToggleWishlist}
                    />
                  ))}
                </div>

              </div>
            </section>

            {/* Curated Bento Trust section: High fashion standards */}
            <section className="bg-luxury-offwhite py-16 border-b border-gray-150">
              <div className="max-w-7xl mx-auto px-6 space-y-12">
                <div className="text-center space-y-2">
                  <span className="text-[9px] uppercase tracking-widest text-[#0B0B0B]/60 font-bold font-mono block">
                    Why Import with Bhat?
                  </span>
                  <h3 className="font-serif text-2xl text-luxury-black">
                    Authenticity Clearances & Standards
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  
                  {/* trust card 1 */}
                  <div className="bg-white p-6 border border-gray-100 shadow-sm relative space-y-3">
                    <Globe className="w-8 h-8 text-[#0B0B0B]" />
                    <h4 className="font-serif text-base text-luxury-black">Direct Import Licencing</h4>
                    <p className="text-xs text-gray-500 font-light leading-relaxed font-sans">
                      Our collections originate in certified European and East Asian boutiques. All customs documentation, HS tariffs assessments, and international port entries are managed under direct licenses.
                    </p>
                  </div>

                  {/* trust card 2 */}
                  <div className="bg-white p-6 border border-gray-100 shadow-sm relative space-y-3">
                    <ShieldCheck className="w-8 h-8 text-[#0B0B0B]" />
                    <h4 className="font-serif text-base text-luxury-black">Assured Authentication</h4>
                    <p className="text-xs text-gray-500 font-light leading-relaxed font-sans">
                      Every Verona Trench coat or Kyoto silk sweater carries embedded QR-authenticity credentials verified at clearance docks. No imitation fabrics are permitted on shipping vessels.
                    </p>
                  </div>

                  {/* trust card 3 */}
                  <div className="bg-white p-6 border border-gray-100 shadow-sm relative space-y-3">
                    <Truck className="w-8 h-8 text-[#0B0B0B]" />
                    <h4 className="font-serif text-base text-luxury-black">Complementary DHL VIP Air</h4>
                    <p className="text-xs text-gray-500 font-light leading-relaxed font-sans">
                      Your items deliver in temperature-controlled dapper archival boxes directly to your physical door coordinates. Safe from posturial wrinkles, damp climates, and logistic friction.
                    </p>
                  </div>

                </div>
              </div>
            </section>

            {/* Editorial Footer */}
            <footer className="bg-luxury-black text-white pt-16 pb-8 border-t border-gray-800">
              <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8 mb-12 text-xs">
                
                <div className="space-y-4">
                  <span className="font-serif text-xl tracking-[0.2em] block text-white">BHAT IMPORTS</span>
                  <p className="text-gray-400 font-light leading-normal pr-4 uppercase text-[9px] tracking-wide">
                    Atelier-sourced imported clothes representing pure geometric structures, pristine cashmere textures, and dapper global postures.
                  </p>
                  <p className="text-gray-400 tracking-widest text-[10px] font-mono">EST. 2026 atelier portfolio</p>
                </div>

                <div className="space-y-3">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400 block">
                    Curated source regions
                  </span>
                  <div className="space-y-1.5 font-light text-gray-400 uppercase text-[10px] tracking-wider">
                    <p>Florence, Italy — Trench Cashmere</p>
                    <p>Paris, France — Structured Suits/Wool</p>
                    <p>Kyoto, Japan — Habotai Mulberry Silk</p>
                    <p>Seoul, South Korea — heavy Loopback Terry</p>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400 block">
                    Store Assistance
                  </span>
                  <div className="space-y-1 text-gray-400">
                    <p className="hover:text-white cursor-pointer hover:underline">Sizing Charts Converter</p>
                    <p className="hover:text-white cursor-pointer hover:underline">White-Glove VIP Tracking</p>
                    <p className="hover:text-white cursor-pointer hover:underline">Duties & Import Clearance Policy</p>
                    <p className="hover:text-white cursor-pointer hover:underline">Professional Garment Care Guide</p>
                    <p className="hover:text-white cursor-pointer hover:underline">Personal stylist concierge helpline</p>
                  </div>
                </div>

                <div className="space-y-4 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400 block mb-2">Atelier portal credentials</span>
                    <p className="text-gray-400 pr-2 uppercase text-[9px] tracking-wide">Manage collections, adjust variant stocks, and trace DHL fulfillment states.</p>
                  </div>
                  <div>
                    <button
                      onClick={() => {
                        window.scrollTo(0, 0);
                        setCurrentView("admin");
                      }}
                      className="bg-white hover:bg-black border border-white hover:border-black text-black hover:text-white font-extrabold text-[9px] uppercase tracking-widest py-2.5 px-4 transition-all duration-300 inline-block w-full text-center cursor-pointer"
                    >
                      Enter Atelier Admin Console
                    </button>
                  </div>
                </div>

              </div>
              <div className="max-w-7xl mx-auto px-6 border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center text-[10px] text-gray-500 tracking-wider font-mono">
                <span>© 2026 Bhat Imported Clothes Atelier. All standard copy protection protocols enforced.</span>
                <span>Port clearance index: NYC-LAX-OAK</span>
              </div>
            </footer>

          </motion.div>
        ) : !isAdminAuthenticated ? (
          /* Secure Admin Login System Checkpoint */
          <motion.div
            key="admin-login-back"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <AdminLogin
              onLoginSuccess={handleAdminLoginSuccess}
              onCancel={() => setCurrentView("shop")}
            />
          </motion.div>
        ) : (
          /* TAB Panel: Admin Panel Dashboard */
          <motion.div
            key="admin-back"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <AdminPanel
              products={products}
              setProducts={setProducts}
              orders={orders}
              setOrders={setOrders}
              coupons={coupons}
              setCoupons={setCoupons}
              onLockConsole={handleAdminLogout}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL OVERLAYS */}

      {/* Floating Concierge FAB (Interactive sizing converted standards) */}
      <FloatingBubbles />

      {/* Product Detail Page (PDP Modal) with Canvas fabric physics & Zoom magnifier */}
      <PDPModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToBag={handleAddToBag}
        isWishlisted={selectedProduct ? wishlist.includes(selectedProduct.id) : false}
        onToggleWishlist={handleToggleWishlist}
        reviews={reviews}
        onAddReview={handleAddReview}
        currentUser={currentUser}
        onSimulatePurchase={handleSimulatePurchase}
        orders={orders}
      />

      {/* Account Drawer Dashboard for Wishlist, Credentials, and Orders */}
      <AccountModal
        isOpen={isAccountOpen}
        onClose={() => setIsAccountOpen(false)}
        currentUser={currentUser}
        onUpdateProfile={handleUpdateProfile}
        wishlist={wishlist}
        onToggleWishlist={handleToggleWishlist}
        products={products}
        orders={orders}
        reviews={reviews}
        onAddReview={handleAddReview}
        onQuickAdd={handleQuickAdd}
        onViewProductDetails={(p) => setSelectedProduct(p)}
      />

      {/* Shopping Cart Drawer */}
      <SideCart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        recentAddedId={recentAddedId}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleOpenCheckout}
      />

      {/* Checkout Forms & validation modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        subtotal={cartSubtotal}
        discountAmount={appliedDiscount}
        couponCode={appliedPromo}
        onOrderSuccess={handleOrderSuccess}
      />

    </div>
  );
}
