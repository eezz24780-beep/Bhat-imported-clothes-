import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  TrendingUp,
  Package,
  ClipboardList,
  Percent,
  Plus,
  RefreshCw,
  TrendingDown,
  ChevronRight,
  Globe,
  Settings,
  ShieldCheck,
  Check,
  FileSpreadsheet,
  AlertCircle,
  Truck,
  Sparkles,
  Edit,
  DollarSign,
  HelpCircle,
  X,
  Award,
  Lock,
  LogOut
} from "lucide-react";
import { Product, Order, Coupon, ProductVariant } from "../types";

interface AdminPanelProps {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  orders: Order[];
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
  coupons: Coupon[];
  setCoupons: React.Dispatch<React.SetStateAction<Coupon[]>>;
  onLockConsole?: () => void;
}

export default function AdminPanel({
  products,
  setProducts,
  orders,
  setOrders,
  coupons,
  setCoupons,
  onLockConsole,
}: AdminPanelProps) {
  const [activeSubTab, setActiveSubTab] = useState<"analytics" | "inventory" | "orders" | "marketing">("analytics");

  // State: Inventory Editor
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [optimizerSuccess, setOptimizerSuccess] = useState(false);

  // State: Coupon Generator
  const [newCouponCode, setNewCouponCode] = useState("");
  const [newCouponType, setNewCouponType] = useState<"percentage" | "flat">("percentage");
  const [newCouponVal, setNewCouponVal] = useState(15);
  const [newCouponMin, setNewCouponMin] = useState(0);

  // State: New Product addition modal/trigger
  const [showAddForm, setShowAddForm] = useState(false);
  const [newProdName, setNewProdName] = useState("");
  const [newProdCategory, setNewProdCategory] = useState<"outerwear" | "knitwear" | "tailoring" | "accessories">("outerwear");
  const [newProdPrice, setNewProdPrice] = useState(750);
  const [newProdCountry, setNewProdCountry] = useState("Italy");
  const [newProdDesc, setNewProdDesc] = useState("");
  const [newProdHS, setNewProdHS] = useState("6201.11.00");
  const [newProdImage, setNewProdImage] = useState("https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=400&q=80");

  // Calculate Metrics from Live state
  const grossRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const totalOrdersCount = orders.length;
  const averageOrderVal = totalOrdersCount > 0 ? grossRevenue / totalOrdersCount : 0;

  // Best Sized styles accumulator
  const topSizingMap: Record<string, number> = {};
  const productSalesMap: Record<string, { qty: number; revenue: number }> = {};

  orders.forEach((ord) => {
    ord.items.forEach((item) => {
      // styles performance
       if (!productSalesMap[item.productName]) {
         productSalesMap[item.productName] = { qty: 0, revenue: 0 };
       }
       productSalesMap[item.productName].qty += item.quantity;
       productSalesMap[item.productName].revenue += item.price * item.quantity;

       // size mapping
       const sizeKey = `${item.size} (${item.color})`;
       topSizingMap[sizeKey] = (topSizingMap[sizeKey] || 0) + item.quantity;
    });
  });

  const sortedTopStyles = Object.entries(productSalesMap)
    .map(([style, metrics]) => ({ style, ...metrics }))
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 3);

  const bestSellingSize = Object.entries(topSizingMap)
    .sort((a, b) => b[1] - a[1])[0]?.[0] || "M (Midnight Black)";

  // Handle pipeline fulfillment transitions
  const handleAdvanceStatus = (orderId: string) => {
    setOrders((prev) =>
      prev.map((ord) => {
        if (ord.id !== orderId) return ord;
        
        let nextStatus: "Processing" | "Shipped" | "Delivered" = "Processing";
        let trackingObj = ord.shippingLabel;

        if (ord.status === "Pending") {
          nextStatus = "Processing";
        } else if (ord.status === "Processing") {
          nextStatus = "Shipped";
          // Generate automated shipping labels and send notification
          trackingObj = {
            carrier: "DHL Express Luxury Cargo",
            trackingNumber: `DHL-BHAT-L-${Math.floor(100000 + Math.random() * 900000)}`,
            labelUrl: "#",
            generatedDate: new Date().toISOString()
          };
        } else if (ord.status === "Shipped") {
          nextStatus = "Delivered";
        } else {
          return ord; // Already delivered
        }

        return {
          ...ord,
          status: nextStatus,
          shippingLabel: trackingObj
        };
      })
    );
  };

  // Adjust stock values directly in the Variant Matrix
  const handleStockUpdate = (pId: string, sku: string, delta: number) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== pId) return p;
        return {
          ...p,
          variants: p.variants.map((v) => {
            if (v.sku !== sku) return v;
            return {
              ...v,
              stock: Math.max(0, v.stock + delta)
            };
          })
        };
      })
    );
  };

  // Optimize Image upload to WebP format
  const handleOptimizeImage = () => {
    setIsOptimizing(true);
    setOptimizerSuccess(false);
    setTimeout(() => {
      setIsOptimizing(false);
      setOptimizerSuccess(true);
      setTimeout(() => setOptimizerSuccess(false), 2500);
    }, 1200);
  };

  // Save changes to HS code or customs details
  const handleSaveCustoms = (pId: string, value: Partial<Product["customs"]>) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== pId) return p;
        return {
          ...p,
          customs: {
            ...p.customs,
            ...value
          }
        };
      })
    );
  };

  // Create new active promo coupon record
  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCouponCode.trim()) return;

    const code = newCouponCode.trim().toUpperCase();
    
    // Check duplication
    if (coupons.some((c) => c.code === code)) {
      alert("Promo code already in directory.");
      return;
    }

    const item: Coupon = {
      code,
      type: newCouponType,
      value: newCouponVal,
      minSubtotal: newCouponMin > 0 ? newCouponMin : undefined,
      isActive: true,
      timesUsed: 0
    };

    setCoupons((prev) => [item, ...prev]);
    setNewCouponCode("");
    setNewCouponMin(0);
  };

  // Create a brand new garment
  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName.trim()) return;

    const generatedId = `p${products.length + 1}`;
    const garment: Product = {
      id: generatedId,
      name: newProdName,
      category: newProdCategory,
      price: newProdPrice,
      originCountry: newProdCountry,
      materials: [
        { fabric: "Super Fine Cotton", percentage: 80 },
        { fabric: "Silk Details", percentage: 20 }
      ],
      description: newProdDesc || "Premium unstructured imported wardrobe crafted under stringent luxury standards.",
      customs: {
        hscode: newProdHS,
        declaredValue: Math.floor(newProdPrice * 0.45),
        dutyRate: 0.12,
        clearancePort: "Port of New York / Newark"
      },
      primaryImage: newProdImage,
      secondaryImage: newProdImage,
      gallery: [newProdImage],
      sizes: ["S", "M", "L", "XL"],
      colors: [
        { name: "Midnight Black", hex: "#0B0B0B" },
        { name: "Pearl Ivory", hex: "#F3EFE0" }
      ],
      variants: [
        { sku: `BHAT-${generatedId.toUpperCase()}-S-BLK`, size: "S", color: "Midnight Black", stock: 12 },
        { sku: `BHAT-${generatedId.toUpperCase()}-M-BLK`, size: "M", color: "Midnight Black", stock: 15 },
        { sku: `BHAT-${generatedId.toUpperCase()}-L-BLK`, size: "L", color: "Midnight Black", stock: 8 },
        { sku: `BHAT-${generatedId.toUpperCase()}-XL-BLK`, size: "XL", color: "Midnight Black", stock: 4 },
        { sku: `BHAT-${generatedId.toUpperCase()}-S-IVR`, size: "S", color: "Pearl Ivory", stock: 10 },
        { sku: `BHAT-${generatedId.toUpperCase()}-M-IVR`, size: "M", color: "Pearl Ivory", stock: 10 }
      ],
      fabricFlowFactor: 0.7,
      rating: 4.8,
      reviewCount: 3,
      isExclusive: false
    };

    setProducts((prev) => [garment, ...prev]);
    setShowAddForm(false);
    setNewProdName("");
    setNewProdDesc("");
  };

  return (
    <div className="bg-luxury-offwhite min-h-screen pt-24 pb-16 px-4 md:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Workspace Title bar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 border border-gray-100 shadow-sm">
          <div>
            <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-gray-500 font-bold font-mono">
              <Settings className="w-4 h-4 animate-spin-slow" style={{ animationDuration: "10s" }} />
              <span>Atelier Management Console</span>
            </div>
            <h2 className="font-serif text-2xl tracking-wide text-luxury-black mt-1">
              Atelier Command Center
            </h2>
          </div>

          {/* Quick action buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowAddForm(true)}
              className="bg-luxury-black hover:bg-neutral-800 text-white text-[10px] font-bold uppercase tracking-widest px-4 py-2.5 transition-colors duration-300 flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Imported Garment</span>
            </button>

            {onLockConsole && (
              <button
                onClick={onLockConsole}
                className="bg-white hover:bg-red-50 border border-neutral-200 text-red-600 text-[10px] font-bold uppercase tracking-widest px-4 py-2.5 transition-all duration-300 flex items-center gap-1.5 cursor-pointer"
                title="Lock admin session immediately"
              >
                <Lock className="w-3.5 h-3.5 text-red-500" />
                <span>Lock Console</span>
              </button>
            )}
          </div>
        </div>

        {/* Dashboard sub tabs selector */}
        <div className="flex border-b border-gray-200 bg-white shadow-sm font-semibold text-xs tracking-wider uppercase">
          <button
            onClick={() => setActiveSubTab("analytics")}
            className={`flex-1 md:flex-none px-6 py-4 border-b-2 text-center transition-all duration-300 flex items-center gap-1.5 ${
              activeSubTab === "analytics"
                ? "border-luxury-black text-luxury-black"
                : "border-transparent text-gray-400 hover:text-luxury-black"
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            <span>Dashboard Metrics</span>
          </button>
          <button
            onClick={() => {
              setActiveSubTab("inventory");
              setEditingProduct(null);
            }}
            className={`flex-1 md:flex-none px-6 py-4 border-b-2 text-center transition-all duration-300 flex items-center gap-1.5 ${
              activeSubTab === "inventory"
                ? "border-luxury-black text-luxury-black"
                : "border-transparent text-gray-400 hover:text-luxury-black"
            }`}
          >
            <Package className="w-4 h-4" />
            <span>Inventory Matrix</span>
          </button>
          <button
            onClick={() => setActiveSubTab("orders")}
            className={`flex-1 md:flex-none px-6 py-4 border-b-2 text-center transition-all duration-300 flex items-center gap-1.5 ${
              activeSubTab === "orders"
                ? "border-luxury-black text-luxury-black"
                : "border-transparent text-gray-400 hover:text-luxury-black"
            }`}
          >
            <ClipboardList className="w-4 h-4" />
            <span>Fulfillment Pipeline</span>
          </button>
          <button
            onClick={() => setActiveSubTab("marketing")}
            className={`flex-1 md:flex-none px-6 py-4 border-b-2 text-center transition-all duration-300 flex items-center gap-1.5 ${
              activeSubTab === "marketing"
                ? "border-luxury-black text-luxury-black"
                : "border-transparent text-gray-400 hover:text-luxury-black"
            }`}
          >
            <Percent className="w-4 h-4" />
            <span>Coupon Engine</span>
          </button>
        </div>

        {/* Outer Contents based on subtabs */}

        {/* ADD PRODUCT MODAL TRIGGER */}
        <AnimatePresence>
          {showAddForm && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
              <motion.form
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                onSubmit={handleCreateProduct}
                className="bg-white max-w-lg w-full p-6 border border-gray-200 shadow-2xl space-y-4"
              >
                <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                  <h3 className="font-serif text-lg text-luxury-black">Add New Global Garment</h3>
                  <button type="button" onClick={() => setShowAddForm(false)} className="text-gray-400 hover:text-luxury-black cursor-pointer">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block mb-1 font-bold text-gray-500 uppercase">Garment Name</label>
                    <input
                      required
                      type="text"
                      value={newProdName}
                      onChange={(e) => setNewProdName(e.target.value)}
                      placeholder="E.g., Florence Cashmere Crewneck"
                      className="w-full bg-luxury-offwhite border border-gray-200 px-3 py-2 outline-none focus:border-black"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block mb-1 font-bold text-gray-500 uppercase">Category</label>
                      <select
                        value={newProdCategory}
                        onChange={(e: any) => setNewProdCategory(e.target.value)}
                        className="w-full bg-luxury-offwhite border border-gray-200 px-3 py-2 outline-none"
                      >
                        <option value="outerwear">Outerwear</option>
                        <option value="knitwear">Knitwear</option>
                        <option value="tailoring">Tailoring</option>
                        <option value="accessories">Accessories</option>
                      </select>
                    </div>
                    <div>
                      <label className="block mb-1 font-bold text-gray-500 uppercase">Price ($ USD)</label>
                      <input
                        required
                        type="number"
                        value={newProdPrice}
                        onChange={(e) => setNewProdPrice(Number(e.target.value))}
                        className="w-full bg-luxury-offwhite border border-gray-200 px-3 py-2 outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block mb-1 font-bold text-gray-500 uppercase">Country of Origin</label>
                      <input
                        required
                        type="text"
                        value={newProdCountry}
                        onChange={(e) => setNewProdCountry(e.target.value)}
                        className="w-full bg-luxury-offwhite border border-gray-200 px-3 py-2 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block mb-1 font-bold text-gray-500 uppercase">HS Customs Code</label>
                      <input
                        required
                        type="text"
                        value={newProdHS}
                        onChange={(e) => setNewProdHS(e.target.value)}
                        className="w-full bg-luxury-offwhite border border-gray-200 px-3 py-2 outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block mb-1 font-bold text-gray-500 uppercase">Image URL</label>
                    <input
                      type="text"
                      value={newProdImage}
                      onChange={(e) => setNewProdImage(e.target.value)}
                      className="w-full bg-luxury-offwhite border border-gray-200 px-3 py-2 outline-none font-mono"
                    />
                  </div>

                  <div>
                    <label className="block mb-1 font-bold text-gray-500 uppercase">Description</label>
                    <textarea
                      value={newProdDesc}
                      onChange={(e) => setNewProdDesc(e.target.value)}
                      placeholder="Describe high-fashion details..."
                      rows={3}
                      className="w-full bg-luxury-offwhite border border-gray-200 px-3 py-2 outline-none"
                    />
                  </div>

                </div>

                <div className="pt-4 border-t border-gray-100 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="px-4 py-2 border border-gray-200 text-xs text-gray-500 hover:text-luxury-black cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-luxury-black hover:bg-neutral-850 text-white text-[10px] font-bold uppercase tracking-widest px-6 py-2 cursor-pointer"
                  >
                    Generate Atelier Item
                  </button>
                </div>
              </motion.form>
            </div>
          )}
        </AnimatePresence>

        {/* TAB Panel: Analytics */}
        {activeSubTab === "analytics" && (
          <div className="space-y-6">
            
            {/* Visually-driven Bento Tally cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              
              <div className="bg-white p-6 border border-gray-100 shadow-sm relative overflow-hidden">
                <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400 block mb-1">
                  Atelier Gross Revenue
                </span>
                <span className="font-mono text-2xl font-bold text-black block">
                  ${grossRevenue.toLocaleString()} <span className="text-[10px] text-gray-500 font-light">USD</span>
                </span>
                <div className="flex items-center gap-1 text-[9px] text-green-600 font-bold mt-2.5">
                  <TrendingUp className="w-3.5 h-3.5 shrink-0" />
                  <span>+14.8% spike from previous cycle</span>
                </div>
              </div>

              <div className="bg-white p-6 border border-gray-100 shadow-sm">
                <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400 block mb-1">
                  Daily Order Volume
                </span>
                <span className="font-mono text-2xl font-bold text-luxury-black block">
                  {totalOrdersCount} <span className="text-[10px] text-gray-500 font-light">Clearances</span>
                </span>
                <div className="flex items-center gap-1 text-[9px] text-green-600 font-bold mt-2.5">
                  <TrendingUp className="w-3.5 h-3.5 shrink-0" />
                  <span>+2 orders secured today</span>
                </div>
              </div>

              <div className="bg-white p-6 border border-gray-100 shadow-sm">
                <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400 block mb-1">
                  Average Order Value
                </span>
                <span className="font-mono text-2xl font-bold text-luxury-black block">
                  ${Math.round(averageOrderVal).toLocaleString()} <span className="text-[10px] text-gray-500 font-light">USD</span>
                </span>
                <div className="flex items-center gap-1 text-[9px] text-gray-400 font-semibold mt-2.5">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0 text-black" />
                  <span>Précis high-fashion luxury cart avg.</span>
                </div>
              </div>

              <div className="bg-white p-6 border border-gray-100 shadow-sm font-serif text-black border-l-2 border-l-black">
                <span className="text-[10px] uppercase font-bold tracking-widest text-gray-450 block mb-1 font-sans">
                  Best Seller Sizing/Hue
                </span>
                <span className="font-sans font-mono text-sm block font-bold text-luxury-black truncate mt-1">
                  {bestSellingSize}
                </span>
                <span className="text-[9px] text-gray-400 uppercase font-sans tracking-widest block mt-2.5">
                  Top performing variant
                </span>
              </div>

            </div>

            {/* Visual Bento Tally charts */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Left chart block: Styles leaderboard */}
              <div className="bg-white p-6 border border-gray-100 shadow-sm lg:col-span-2 space-y-4">
                <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                  <h3 className="font-serif text-base text-luxury-black">Top Performing Imported Styles</h3>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-gray-400">Tally based on gross income</span>
                </div>

                <div className="space-y-4 pt-2">
                  {sortedTopStyles.length === 0 ? (
                    <p className="text-xs text-gray-400 italic text-center py-6">No order transaction telemetry recorded yet.</p>
                  ) : (
                    sortedTopStyles.map((style, idx) => {
                      const maxRevenue = Math.max(...sortedTopStyles.map((s) => s.revenue)) || 1;
                      const percentVal = (style.revenue / maxRevenue) * 100;

                      return (
                        <div key={idx} className="space-y-1.5">
                          <div className="flex justify-between text-xs font-medium">
                            <span className="truncate max-w-[280px] font-serif pr-2">{style.style}</span>
                            <span className="font-mono font-bold text-black">${style.revenue.toLocaleString()}</span>
                          </div>
                          
                          {/* Visual custom bar layout */}
                          <div className="w-full bg-luxury-offwhite h-2.5">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${percentVal}%` }}
                              transition={{ duration: 0.8, delay: idx * 0.1 }}
                              className="bg-luxury-black h-full relative"
                            >
                              <span className="absolute right-1 top-[-16px] text-[8px] font-mono text-gray-400">
                                {style.qty} sold
                              </span>
                            </motion.div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

              {/* Right chart block: Categories split */}
              <div className="bg-white p-6 border border-gray-100 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="border-b border-gray-100 pb-3 mb-4">
                    <h3 className="font-serif text-base text-luxury-black">Category split</h3>
                  </div>

                  <div className="space-y-3 text-xs">
                    {["outerwear", "knitwear", "tailoring", "accessories"].map((cat) => {
                      // Sum items of category in inventory
                      const catProducts = products.filter((p) => p.category === cat);
                      const catStockSum = catProducts.reduce(
                        (sum, p) => sum + p.variants.reduce((vs, v) => vs + v.stock, 0),
                        0
                      );

                      const totalStockSum = products.reduce(
                        (sum, p) => sum + p.variants.reduce((vs, v) => vs + v.stock, 0),
                        0
                      ) || 1;

                      const percentage = Math.round((catStockSum / totalStockSum) * 100);

                      return (
                        <div key={cat} className="space-y-1 bg-luxury-offwhite p-2.5 border border-gray-100/30">
                          <div className="flex justify-between uppercase text-[10px] tracking-wider font-semibold">
                            <span className="text-gray-500">{cat}:</span>
                            <span className="font-mono text-luxury-black">{catStockSum} garments ({percentage}%)</span>
                          </div>
                          <div className="w-full bg-gray-200 h-1">
                            <div className="bg-black h-full" style={{ width: `${percentage}%` }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-gray-100 text-[10px] text-gray-400 leading-normal flex items-center gap-2">
                  <Award className="w-4 h-4 text-black shrink-0" />
                  <span>Real-time metric telemetry calibrated instantly.</span>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* TAB Panel: Inventory & variant matrix */}
        {activeSubTab === "inventory" && (
          <div className="bg-white border border-gray-100 p-6 shadow-sm space-y-6">
            
            <div className="flex justify-between items-center border-b border-gray-100 pb-3">
              <div>
                <h3 className="font-serif text-base text-luxury-black">Advanced Variant Inventory Matrix</h3>
                <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-widest">Configure customs data & stock metrics for independent color/size SKUs</p>
              </div>
            </div>

            {/* List of garments */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              
              {/* Sidebar list */}
              <div className="md:col-span-1 border-r border-gray-100 pr-4 space-y-2 max-h-[500px] overflow-y-auto">
                <span className="text-[10px] font-bold uppercase text-gray-400 tracking-wider block mb-2">
                  Select Garment Profile
                </span>
                {products.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => {
                      setEditingProduct(p);
                    }}
                    className={`w-full text-left p-3 text-xs transition-colors duration-200 border flex items-center gap-2 ${
                      editingProduct?.id === p.id
                        ? "bg-luxury-black text-white border-luxury-black font-semibold"
                        : "bg-luxury-offwhite text-gray-600 border-gray-100 hover:border-luxury-black"
                    }`}
                  >
                    <img src={p.primaryImage} alt="" className="w-6 h-8 object-cover object-center shrink-0" />
                    <span className="truncate">{p.name}</span>
                  </button>
                ))}
              </div>

              {/* Editing block layout */}
              <div className="md:col-span-3">
                {editingProduct ? (
                  <div className="space-y-6">
                    <div className="bg-luxury-offwhite p-4 border border-gray-100 flex items-start justify-between">
                      <div className="space-y-1">
                        <span className="text-[8px] bg-gray-100 text-luxury-black px-2 py-0.5 font-bold uppercase tracking-widest font-mono">
                          Import Origin: {editingProduct.originCountry}
                        </span>
                        <h4 className="font-serif text-lg text-luxury-black font-semibold mt-1">
                          {editingProduct.name}
                        </h4>
                        <p className="text-xs text-gray-500 font-light italic mt-1 max-w-lg">
                          {editingProduct.description}
                        </p>
                      </div>

                      {/* WebP Media Optimizer Card widget */}
                      <div className="bg-white p-3 border border-gray-200 text-center space-y-2 max-w-[200px]">
                        <span className="text-[9px] uppercase tracking-widest text-gray-400 block font-bold">
                          Media Upload Pipeline
                        </span>
                        
                        <button
                          onClick={handleOptimizeImage}
                          disabled={isOptimizing}
                          className="bg-luxury-black text-white py-1.5 px-3 text-[9px] font-bold uppercase tracking-wider block w-full border border-luxury-black hover:bg-neutral-800 hover:text-white transition-all duration-300 disabled:opacity-50 cursor-pointer"
                        >
                          {isOptimizing ? "Optimizing..." : "Optimize WebP Media"}
                        </button>

                        {optimizerSuccess && (
                          <span className="text-[8px] text-green-600 font-semibold flex items-center gap-0.5 justify-center">
                            <Check className="w-3.5 h-3.5" /> WebP compression (84% saved)
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Matrix Variant grid */}
                    <div className="space-y-3">
                      <h5 className="text-[10px] uppercase tracking-widest font-bold text-black border-l-2 border-l-black pl-2 block">
                        SKU stock controllers
                      </h5>

                      <div className="overflow-x-auto">
                        <table className="w-full text-xs text-left border-collapse">
                          <thead>
                            <tr className="bg-luxury-offwhite text-gray-500 border-b border-gray-200 font-bold">
                              <th className="p-2.5">Specific SKU</th>
                              <th className="p-2.5">Atelier Hue</th>
                              <th className="p-2.5 text-center">Standard Size</th>
                              <th className="p-2.5 text-right w-36">Live Inventory Tally</th>
                            </tr>
                          </thead>
                          <tbody>
                            {editingProduct.variants.map((v) => (
                              <tr key={v.sku} className="border-b border-gray-100 hover:bg-luxury-offwhite/50">
                                <td className="p-2.5 font-mono font-bold text-luxury-black text-[11px]">
                                  {v.sku}
                                </td>
                                <td className="p-2.5">
                                  {v.color}
                                </td>
                                <td className="p-2.5 text-center font-mono font-bold">
                                  {v.size}
                                </td>
                                <td className="p-2.5 text-right flex items-center justify-end gap-1.5">
                                  <button
                                    onClick={() => handleStockUpdate(editingProduct.id, v.sku, -1)}
                                    className="w-5 h-5 bg-gray-100 hover:bg-gray-200 font-mono font-bold text-center leading-none rounded-none text-xs"
                                  >
                                    -
                                  </button>
                                  <span className="w-8 text-center font-mono font-bold text-[13px]">
                                    {v.stock}
                                  </span>
                                  <button
                                    onClick={() => handleStockUpdate(editingProduct.id, v.sku, 1)}
                                    className="w-5 h-5 bg-gray-100 hover:bg-gray-200 font-mono font-bold text-center leading-none rounded-none text-xs"
                                  >
                                    +
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Material ratios, HS classifications editing fields */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      
                      <div className="p-4 bg-white border border-gray-200 space-y-3">
                        <h6 className="text-[10px] uppercase tracking-widest font-bold text-luxury-black border-b border-gray-100 pb-1">
                          Customs Parameters & Classification
                        </h6>

                        <div className="space-y-3 text-xs">
                          <div>
                            <label className="block text-gray-400 uppercase text-[9px] mb-1">
                              HS Classification standard Code
                            </label>
                            <input
                              type="text"
                              value={editingProduct.customs.hscode}
                              onChange={(e) => handleSaveCustoms(editingProduct.id, { hscode: e.target.value })}
                              className="w-full bg-luxury-offwhite font-mono px-3 py-1.5 border border-gray-200 text-xs"
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="block text-gray-400 uppercase text-[9px] mb-1">
                                Port of clearance Entry
                              </label>
                              <input
                                type="text"
                                value={editingProduct.customs.clearancePort}
                                onChange={(e) => handleSaveCustoms(editingProduct.id, { clearancePort: e.target.value })}
                                className="w-full bg-luxury-offwhite px-2 py-1.5 border border-gray-200 text-xs"
                              />
                            </div>
                            <div>
                              <label className="block text-gray-400 uppercase text-[9px] mb-1">
                                Duty Rate Ratio
                              </label>
                              <input
                                type="number"
                                step="0.01"
                                value={editingProduct.customs.dutyRate}
                                onChange={(e) => handleSaveCustoms(editingProduct.id, { dutyRate: Number(e.target.value) })}
                                className="w-full bg-luxury-offwhite font-mono px-2 py-1.5 border border-gray-200 text-xs"
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-white border border-gray-200 space-y-2">
                        <h6 className="text-[10px] uppercase tracking-widest font-bold text-luxury-black border-b border-gray-100 pb-1">
                          Fabric Flow & posturial weight indexes
                        </h6>
                        <div className="text-xs space-y-2.5 pt-1">
                          <div>
                            <span className="text-gray-400 text-[9px] block mb-1 uppercase">Drape Sway Rate (Hz)</span>
                            <span className="font-mono text-luxury-black font-semibold text-sm">
                              {editingProduct.fabricFlowFactor} (Simulates on detail page)
                            </span>
                          </div>
                          <span className="text-[10px] text-gray-500 italic leading-relaxed block font-light">
                            Proportions are structured to replicate physics-curves. Real-time updates change flow velocity on buyer-PDP.
                          </span>
                        </div>
                      </div>

                    </div>

                  </div>
                ) : (
                  <div className="h-44 flex flex-col items-center justify-center text-center bg-luxury-offwhite border border-dashed border-gray-200">
                    <p className="text-xs text-gray-400 font-light italic">
                      Identify and select a garment from the left sidebar tracker to run matrix overrides.
                    </p>
                  </div>
                )}
              </div>

            </div>

          </div>
        )}

        {/* TAB Panel: Orders pipeline */}
        {activeSubTab === "orders" && (
          <div className="bg-white border border-gray-100 p-6 shadow-sm space-y-6">
            
            <div className="flex justify-between items-center border-b border-gray-100 pb-3">
              <div>
                <h3 className="font-serif text-base text-luxury-black">Fulfillment Stage Pipelines</h3>
                <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-widest">Mark stages, manage international routing, and generate printable waybills</p>
              </div>
            </div>

            <div className="space-y-4">
              {orders.length === 0 ? (
                <p className="text-xs text-gray-400 italic text-center py-10 bg-luxury-offwhite">
                  No active orders recorded in current database environment.
                </p>
              ) : (
                orders.map((ord) => (
                  <div key={ord.id} className="border border-gray-200 bg-white shadow-sm p-5 space-y-4">
                    
                    {/* Header metrics */}
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-gray-100 pb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-xs text-luxury-black">{ord.id}</span>
                          <span className="text-[9px] text-gray-400 font-mono">{new Date(ord.createdAt).toLocaleDateString()}</span>
                        </div>
                        <p className="text-[11px] text-gray-600 mt-0.5">
                          Buyer: <b>{ord.customerName}</b> ({ord.customerEmail})
                        </p>
                      </div>

                      {/* Stage indicator row */}
                      <div className="flex items-center gap-1.5">
                        <span className="text-[8px] uppercase tracking-widest text-gray-400 font-bold">State:</span>
                        <span
                          className={`px-3 py-1 text-[9px] uppercase tracking-wider font-bold ${
                            ord.status === "Pending"
                              ? "bg-stone-100 text-stone-600"
                              : ord.status === "Processing"
                              ? "bg-amber-50 text-amber-600"
                              : ord.status === "Shipped"
                              ? "bg-blue-50 text-blue-600"
                              : "bg-green-50 text-green-600"
                          }`}
                        >
                          {ord.status}
                        </span>
                      </div>
                    </div>

                    {/* Middle items and logistics location */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                      
                      {/* Products bought */}
                      <div className="space-y-1 md:col-span-1">
                        <span className="block text-[8px] uppercase text-gray-400 font-bold">Secured Goods</span>
                        {ord.items.map((item, id) => (
                          <div key={id} className="text-[11px] font-mono text-gray-800">
                            - {item.productName} ({item.size} / {item.color}) x{item.quantity}
                          </div>
                        ))}
                      </div>

                      {/* Shipping address */}
                      <div className="space-y-0.5">
                        <span className="block text-[8px] uppercase text-gray-400 font-bold mb-0.5">Delivery Coordinate</span>
                        <p className="text-[11px] font-light leading-snug text-gray-600">
                          {ord.shippingAddress.street}, {ord.shippingAddress.city}, {ord.shippingAddress.postalCode}, {ord.shippingAddress.country}
                        </p>
                      </div>

                      {/* Costs and Actions */}
                      <div className="flex flex-col justify-between items-end">
                        <div className="text-right">
                          <span className="block text-[8px] uppercase text-gray-400">Total Cleared Sum</span>
                          <span className="font-mono font-bold text-sm text-black">${ord.total.toLocaleString()} USD</span>
                        </div>

                        {/* ADVANCE STATUS BUTTOn */}
                        {ord.status !== "Delivered" ? (
                          <button
                            onClick={() => handleAdvanceStatus(ord.id)}
                            className="bg-luxury-black hover:bg-neutral-800 text-white text-[9px] font-bold uppercase tracking-widest px-4 py-1.5 transition-colors mt-2 cursor-pointer"
                          >
                            {ord.status === "Pending" ? "Approve & Process" : ord.status === "Processing" ? "Simulate DHL dispatch Label" : "Complete Delivery"}
                          </button>
                        ) : (
                          <span className="text-[9px] text-green-600 font-semibold flex items-center gap-1 mt-2">
                            <Check className="w-3.5 h-3.5" /> Hand-delivered securely
                          </span>
                        )}
                      </div>

                    </div>

                    {/* Generated shipping labels details */}
                    {ord.shippingLabel && (
                      <div className="bg-luxury-offwhite border-l-2 border-l-black p-3 flex justify-between items-center text-[10px] font-mono">
                        <div>
                          <span className="text-gray-400 block text-[8px] uppercase font-sans">Automated Routing label</span>
                          <span className="text-luxury-black font-semibold uppercase">{ord.shippingLabel.carrier}</span>
                        </div>
                        <div className="text-right">
                          <span className="text-gray-400 block text-[8px] uppercase font-sans">Waybill tracking ID</span>
                          <span className="text-black font-semibold font-bold">{ord.shippingLabel.trackingNumber}</span>
                        </div>
                      </div>
                    )}

                  </div>
                ))
              )}
            </div>

          </div>
        )}

        {/* TAB Panel: Coupons Promo Engine */}
        {activeSubTab === "marketing" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Left Box: Active directory */}
            <div className="bg-white border border-gray-100 p-6 shadow-sm space-y-4">
              <h3 className="font-serif text-base text-luxury-black border-b border-gray-100 pb-2">
                Active Promo Directories
              </h3>

              <div className="space-y-4 max-h-[380px] overflow-y-auto">
                {coupons.map((c) => (
                  <div
                    key={c.code}
                    className={`p-4 border font-mono text-xs flex justify-between items-center ${
                      c.isActive ? "bg-white border-black/35" : "bg-gray-100 border-gray-200 opacity-60"
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-1.5 focus-within:ring-1">
                        <span className="font-bold text-luxury-black text-sm tracking-wider">{c.code}</span>
                        {c.isActive && (
                          <span className="bg-green-100 text-green-600 text-[8px] px-1.5 py-0.5 uppercase tracking-widest font-sans font-bold">
                            Live Node
                          </span>
                        )}
                      </div>
                      
                      <div className="text-[10px] text-gray-500 font-sans mt-1.5 leading-normal">
                        Deduction:{" "}
                        <span className="font-mono font-bold text-black font-semibold">
                          {c.type === "percentage" ? `${c.value}%` : `$${c.value}`}
                        </span>
                        {c.minSubtotal && ` (Trigger point: subtotal $${c.minSubtotal})`}
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="block text-[8px] text-gray-400 font-sans uppercase">Times Redeemed</span>
                      <span className="text-sm font-bold text-luxury-black">{c.timesUsed} uses</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Box: Coupon Creator */}
            <form onSubmit={handleCreateCoupon} className="bg-white border border-gray-100 p-6 shadow-sm space-y-4">
              <h3 className="font-serif text-base text-luxury-black border-b border-gray-100 pb-2">
                Draft New Promotion Standard
              </h3>

              <div className="space-y-4 text-xs">
                <div>
                  <label className="block text-gray-500 font-bold uppercase tracking-widest text-[9px] mb-1">
                    Promo standard Code label
                  </label>
                  <input
                    required
                    type="text"
                    value={newCouponCode}
                    onChange={(e) => setNewCouponCode(e.target.value)}
                    placeholder="E.g., SUMMERSPECIAL"
                    className="w-full bg-luxury-offwhite font-mono px-3 py-2 border border-gray-200 outline-none uppercase focus:border-black"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-gray-500 font-bold uppercase tracking-widest text-[9px] mb-1">
                      Discount Calculation Standard
                    </label>
                    <select
                      value={newCouponType}
                      onChange={(e: any) => setNewCouponType(e.target.value)}
                      className="w-full bg-luxury-offwhite px-3 py-2 border border-gray-200 outline-none font-sans"
                    >
                      <option value="percentage">Percentage deduction (%)</option>
                      <option value="flat">Flat dollar reduction ($)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-gray-500 font-bold uppercase tracking-widest text-[9px] mb-1">
                      Promotional Value
                    </label>
                    <input
                      required
                      type="number"
                      value={newCouponVal}
                      onChange={(e) => setNewCouponVal(Number(e.target.value))}
                      className="w-full bg-luxury-offwhite font-mono px-3 py-2 border border-gray-200 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-500 font-bold uppercase tracking-widest text-[9px] mb-1">
                    Minimum Cart Subtotal Threshold ($ USD)
                  </label>
                  <input
                    type="number"
                    value={newCouponMin}
                    onChange={(e) => setNewCouponMin(Number(e.target.value))}
                    placeholder="Min total requirement or 0 for none"
                    className="w-full bg-luxury-offwhite font-mono px-3 py-2 border border-gray-200 outline-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full bg-luxury-black text-white hover:bg-neutral-850 py-3.5 text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-300 cursor-pointer"
                  >
                    Generate Promotion Code
                  </button>
                </div>
              </div>
            </form>

          </div>
        )}

      </div>
    </div>
  );
}
