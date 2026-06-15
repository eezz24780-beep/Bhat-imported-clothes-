import { Product, Order, Coupon, AnalyticsSnapshot } from "../types";

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Verona Cashmere Trench Coat",
    category: "outerwear",
    price: 1850,
    originalPrice: 2200,
    originCountry: "Italy",
    materials: [
      { fabric: "Mongolian Virgin Cashmere", percentage: 90 },
      { fabric: "Mulberry Silk Lining", percentage: 10 }
    ],
    description: "An iconic, unstructured trench silhouette designed for fluid drape and supreme warmth. Tailored in Verona, Italy, from double-faced cashmere with Hand-finished seams, refined notch lapels, and a sweeping self-belt.",
    customs: {
      hscode: "6201.11.00",
      declaredValue: 850,
      dutyRate: 0.15,
      clearancePort: "Port of New York / Newark"
    },
    primaryImage: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Midnight Black", hex: "#0B0B0B" },
      { name: "Pearl Ivory", hex: "#F3EFE0" },
      { name: "Camel Tan", hex: "#C19A6B" }
    ],
    variants: [
      { sku: "BHAT-TRENCH-S-BLK", size: "S", color: "Midnight Black", stock: 12 },
      { sku: "BHAT-TRENCH-M-BLK", size: "M", color: "Midnight Black", stock: 18 },
      { sku: "BHAT-TRENCH-L-BLK", size: "L", color: "Midnight Black", stock: 8 },
      { sku: "BHAT-TRENCH-XL-BLK", size: "XL", color: "Midnight Black", stock: 4 },

      { sku: "BHAT-TRENCH-S-IVR", size: "S", color: "Pearl Ivory", stock: 6 },
      { sku: "BHAT-TRENCH-M-IVR", size: "M", color: "Pearl Ivory", stock: 10 },
      { sku: "BHAT-TRENCH-L-IVR", size: "L", color: "Pearl Ivory", stock: 5 },
      { sku: "BHAT-TRENCH-XL-IVR", size: "XL", color: "Pearl Ivory", stock: 2 },

      { sku: "BHAT-TRENCH-S-CAM", size: "S", color: "Camel Tan", stock: 15 },
      { sku: "BHAT-TRENCH-M-CAM", size: "M", color: "Camel Tan", stock: 20 },
      { sku: "BHAT-TRENCH-L-CAM", size: "L", color: "Camel Tan", stock: 12 },
      { sku: "BHAT-TRENCH-XL-CAM", size: "XL", color: "Camel Tan", stock: 5 }
    ],
    fabricFlowFactor: 0.85,
    rating: 4.9,
    reviewCount: 38,
    isExclusive: true
  },
  {
    id: "p2",
    name: "Kyoto Deconstructed Silk Knit",
    category: "knitwear",
    price: 680,
    originCountry: "Japan",
    materials: [
      { fabric: "Habotai Mulberry Silk", percentage: 70 },
      { fabric: "Organic Giza Cotton", percentage: 30 }
    ],
    description: "Crafted on rare flatbed knitting looms in Kyoto, this sweater features a highly breathable deconstructed waffle stitch. Extremely soft fluid flow, raw-edge neck collar details, and slightly elongated sleeves for an elegant editorial look.",
    customs: {
      hscode: "6110.20.00",
      declaredValue: 320,
      dutyRate: 0.08,
      clearancePort: "Port of Los Angeles"
    },
    primaryImage: "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?auto=format&fit=crop&w=800&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Pearl Ivory", hex: "#F3EFE0" },
      { name: "Sage Green", hex: "#708238" }
    ],
    variants: [
      { sku: "BHAT-SILK-S-IVR", size: "S", color: "Pearl Ivory", stock: 15 },
      { sku: "BHAT-SILK-M-IVR", size: "M", color: "Pearl Ivory", stock: 22 },
      { sku: "BHAT-SILK-L-IVR", size: "L", color: "Pearl Ivory", stock: 14 },

      { sku: "BHAT-SILK-S-SGE", size: "S", color: "Sage Green", stock: 8 },
      { sku: "BHAT-SILK-M-SGE", size: "M", color: "Sage Green", stock: 12 },
      { sku: "BHAT-SILK-L-SGE", size: "L", color: "Sage Green", stock: 6 }
    ],
    fabricFlowFactor: 0.95,
    rating: 4.8,
    reviewCount: 46,
    isExclusive: false
  },
  {
    id: "p3",
    name: "Atelier Wool Double-Breasted Blazer",
    category: "tailoring",
    price: 1450,
    originalPrice: 1650,
    originCountry: "France",
    materials: [
      { fabric: "Super 140s Merino Wool", percentage: 100 }
    ],
    description: "An architectural masterpiece in tailoring. Featuring structuring shoulder pads, dual champagne satin linings, a double-breasted 6-button front configuration, and clean side vents. Perfect for dapper trans-seasonal statements.",
    customs: {
      hscode: "6203.31.00",
      declaredValue: 610,
      dutyRate: 0.175,
      clearancePort: "Port of Seattle"
    },
    primaryImage: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Midnight Black", hex: "#0B0B0B" },
      { name: "Atlantic Navy", hex: "#1D2A44" }
    ],
    variants: [
      { sku: "BHAT-SUIT-S-BLK", size: "S", color: "Midnight Black", stock: 5 },
      { sku: "BHAT-SUIT-M-BLK", size: "M", color: "Midnight Black", stock: 8 },
      { sku: "BHAT-SUIT-L-BLK", size: "L", color: "Midnight Black", stock: 7 },
      { sku: "BHAT-SUIT-XL-BLK", size: "XL", color: "Midnight Black", stock: 3 },

      { sku: "BHAT-SUIT-S-NVY", size: "S", color: "Atlantic Navy", stock: 4 },
      { sku: "BHAT-SUIT-M-NVY", size: "M", color: "Atlantic Navy", stock: 6 },
      { sku: "BHAT-SUIT-L-NVY", size: "L", color: "Atlantic Navy", stock: 5 },
      { sku: "BHAT-SUIT-XL-NVY", size: "XL", color: "Atlantic Navy", stock: 2 }
    ],
    fabricFlowFactor: 0.4,
    rating: 5.0,
    reviewCount: 22,
    isExclusive: true
  },
  {
    id: "p4",
    name: "Genoa Napa Leather Oversized Duffle",
    category: "accessories",
    price: 1100,
    originCountry: "Italy",
    materials: [
      { fabric: "Full-Grain Napa Calf Leather", percentage: 85 },
      { fabric: "Antique Gold Brass Hardware", percentage: 15 }
    ],
    description: "The ultimate travel companion. Individually Hand-crafted in Genoa, Italy, in buttery, durable napa leather. Features hand-painted raw edges, a detachable shoulder strap, dual interior zip pockets, and generous champagne lining storage.",
    customs: {
      hscode: "4202.91.00",
      declaredValue: 480,
      dutyRate: 0.06,
      clearancePort: "Port of New York / Newark"
    },
    primaryImage: "https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&w=800&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: ["One Size"],
    colors: [
      { name: "Espresso Brown", hex: "#3B2F2F" },
      { name: "Midnight Black", hex: "#0B0B0B" }
    ],
    variants: [
      { sku: "BHAT-DUFF-OS-BRN", size: "One Size", color: "Espresso Brown", stock: 9 },
      { sku: "BHAT-DUFF-OS-BLK", size: "One Size", color: "Midnight Black", stock: 14 }
    ],
    fabricFlowFactor: 0.3,
    rating: 4.85,
    reviewCount: 15,
    isExclusive: false
  },
  {
    id: "p5",
    name: "Seoul Structured heavy Weight Loopback Hoodie",
    category: "knitwear",
    price: 340,
    originCountry: "South Korea",
    materials: [
      { fabric: "Mercerized Giza French Terry Cotton", percentage: 100 }
    ],
    description: "A luxury upgrade to everyday leisure. Cut in an ultra-dense, 500 GSM loopback cotton sourced and spun in Seoul. Featuring an elegant double-layered hood, dropped shoulders, hidden side seam pockets, and structured ribbed elastic cuffs.",
    customs: {
      hscode: "6110.20.20",
      declaredValue: 130,
      dutyRate: 0.165,
      clearancePort: "Port of Oakland"
    },
    primaryImage: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Pearl Ivory", hex: "#F3EFE0" },
      { name: "Sage Green", hex: "#708238" },
      { name: "Midnight Black", hex: "#0B0B0B" }
    ],
    variants: [
      { sku: "BHAT-HD-S-IVR", size: "S", color: "Pearl Ivory", stock: 18 },
      { sku: "BHAT-HD-M-IVR", size: "M", color: "Pearl Ivory", stock: 24 },
      { sku: "BHAT-HD-L-IVR", size: "L", color: "Pearl Ivory", stock: 16 },
      { sku: "BHAT-HD-XL-IVR", size: "XL", color: "Pearl Ivory", stock: 8 },

      { sku: "BHAT-HD-S-SGE", size: "S", color: "Sage Green", stock: 10 },
      { sku: "BHAT-HD-M-SGE", size: "M", color: "Sage Green", stock: 15 },
      { sku: "BHAT-HD-L-SGE", size: "L", color: "Sage Green", stock: 12 },
      { sku: "BHAT-HD-XL-SGE", size: "XL", color: "Sage Green", stock: 4 },

      { sku: "BHAT-HD-S-BLK", size: "S", color: "Midnight Black", stock: 20 },
      { sku: "BHAT-HD-M-BLK", size: "M", color: "Midnight Black", stock: 30 },
      { sku: "BHAT-HD-L-BLK", size: "L", color: "Midnight Black", stock: 25 },
      { sku: "BHAT-HD-XL-BLK", size: "XL", color: "Midnight Black", stock: 10 }
    ],
    fabricFlowFactor: 0.6,
    rating: 4.78,
    reviewCount: 31,
    isExclusive: false
  },
  {
    id: "p6",
    name: "Parisian Silk Collar Evening Blazer",
    category: "tailoring",
    price: 1690,
    originalPrice: 1950,
    originCountry: "France",
    materials: [
      { fabric: "Super 150s Merino Wool", percentage: 80 },
      { fabric: "Habotai Mulberry Silk Details", percentage: 20 }
    ],
    description: "Crafted in Paris with meticulous handiwork. Refined with a contrasting Habotai silk shawl collar, elegant padded lining, single silk button enclosure, and functional jetted breast pocket. Ideal for high-end night galas.",
    customs: {
      hscode: "6203.11.15",
      declaredValue: 750,
      dutyRate: 0.18,
      clearancePort: "Port of New York / Newark"
    },
    primaryImage: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Midnight Black", hex: "#0B0B0B" }
    ],
    variants: [
      { sku: "BHAT-EVB-S-BLK", size: "S", color: "Midnight Black", stock: 4 },
      { sku: "BHAT-EVB-M-BLK", size: "M", color: "Midnight Black", stock: 7 },
      { sku: "BHAT-EVB-L-BLK", size: "L", color: "Midnight Black", stock: 4 }
    ],
    fabricFlowFactor: 0.5,
    rating: 4.95,
    reviewCount: 19,
    isExclusive: true
  }
];

export const INITIAL_COUPONS: Coupon[] = [
  {
    code: "BHATGOLD",
    type: "percentage",
    value: 15,
    minSubtotal: 500,
    isActive: true,
    timesUsed: 140
  },
  {
    code: "EXCLUSIVE100",
    type: "flat",
    value: 100,
    minSubtotal: 1000,
    isActive: true,
    timesUsed: 62
  },
  {
    code: "VERONAWELCOME",
    type: "percentage",
    value: 10,
    isActive: true,
    timesUsed: 215
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: "ORD-94821",
    customerName: "Sophia Lauren",
    customerEmail: "sophia.lauren@vip.com",
    shippingAddress: {
      street: "Rue de l'Université, 45",
      city: "Paris",
      postalCode: "75007",
      country: "France"
    },
    items: [
      {
        productId: "p1",
        productName: "Verona Cashmere Trench Coat",
        sku: "BHAT-TRENCH-M-BLK",
        color: "Midnight Black",
        size: "M",
        price: 1850,
        quantity: 1
      },
      {
        productId: "p5",
        productName: "Seoul Structured heavy Weight Loopback Hoodie",
        sku: "BHAT-HD-M-IVR",
        color: "Pearl Ivory",
        size: "M",
        price: 340,
        quantity: 1
      }
    ],
    couponCode: "BHATGOLD",
    discountAmount: 328.5,
    subtotal: 2190,
    total: 1861.5,
    status: "Delivered",
    createdAt: "2026-06-10T14:32:00.000Z",
    shippingLabel: {
      carrier: "DHL Express Luxury Delivery",
      trackingNumber: "DHL-BHAT-Luxury-992019",
      labelUrl: "#",
      generatedDate: "2026-06-10T16:00:00.000Z"
    }
  },
  {
    id: "ORD-84201",
    customerName: "Kenzo Tanaka",
    customerEmail: "kenz.tan@avantgarde.jp",
    shippingAddress: {
      street: "Omotesando Hills, Shibuya",
      city: "Tokyo",
      postalCode: "150-0001",
      country: "Japan"
    },
    items: [
      {
        productId: "p2",
        productName: "Kyoto Deconstructed Silk Knit",
        sku: "BHAT-SILK-S-SGE",
        color: "Sage Green",
        size: "S",
        price: 680,
        quantity: 1
      }
    ],
    discountAmount: 0,
    subtotal: 680,
    total: 680,
    status: "Shipped",
    createdAt: "2026-06-12T09:12:00.000Z",
    shippingLabel: {
      carrier: "FedEx International Priority",
      trackingNumber: "FX-BHAT-9842104",
      labelUrl: "#",
      generatedDate: "2026-06-12T11:45:00.000Z"
    }
  },
  {
    id: "ORD-72149",
    customerName: "Alessandro Rossi",
    customerEmail: "rossi.alessandro@menswear.it",
    shippingAddress: {
      street: "Via Monte Napoleone, 12",
      city: "Milan",
      postalCode: "20121",
      country: "Italy"
    },
    items: [
      {
        productId: "p3",
        productName: "Atelier Wool Double-Breasted Blazer",
        sku: "BHAT-SUIT-XL-NVY",
        color: "Atlantic Navy",
        size: "XL",
        price: 1450,
        quantity: 1
      }
    ],
    couponCode: "EXCLUSIVE100",
    discountAmount: 100,
    subtotal: 1450,
    total: 1350,
    status: "Processing",
    createdAt: "2026-06-14T18:44:00.000Z"
  },
  {
    id: "ORD-49210",
    customerName: "Gisele Bündchen",
    customerEmail: "gisele@runway.br",
    shippingAddress: {
      street: "Fifth Avenue, 720",
      city: "New York",
      postalCode: "10019",
      country: "USA"
    },
    items: [
      {
        productId: "p1",
        productName: "Verona Cashmere Trench Coat",
        sku: "BHAT-TRENCH-S-CAM",
        color: "Camel Tan",
        size: "S",
        price: 1850,
        quantity: 1
      }
    ],
    discountAmount: 0,
    subtotal: 1850,
    total: 1850,
    status: "Pending",
    createdAt: "2026-06-15T08:10:00.000Z"
  }
];

export const SIZE_RECOMMENDER_CHART = {
  S: { us: "36", uk: "36", eu: "46", japan: "1 / Small", chest: "35-37 in", sleeve: "32-33 in" },
  M: { us: "38", uk: "38", eu: "48", japan: "2 / Medium", chest: "38-40 in", sleeve: "33-34 in" },
  L: { us: "40", uk: "40", eu: "50", japan: "3 / Large", chest: "41-43 in", sleeve: "34-35 in" },
  XL: { us: "42", uk: "42", eu: "52", japan: "4 / Extra Large", chest: "44-46 in", sleeve: "35-36 in" }
};

export const FAQ_HELP_GUIDE = [
  {
    q: "How do customs and import duties work?",
    a: "We pre-clear all luxury orders through local customs. All import duties and local taxes are fully included in the displayed price — there will be absolutely no extra fees upon delivery."
  },
  {
    q: "Are the international sizes consistent?",
    a: "Our items are sourced globally. An Italian Trench is cut differently than a South Korean Hoodie. Use our interactive Size Guide on any Product Detail Page to see exact metric conversions for US, EU, UK, and Japanese standards."
  },
  {
    q: "What is your high-fashion delivery policy?",
    a: "We ship exclusively via white-glove couriers (DHL Express VIP or FedEx International Priority) in premium archival, temperature-controlled boxes. Standard delivery takes 3-5 business days globally."
  },
  {
    q: "How do I care for the Verona Cashmere?",
    a: "We recommend professional dry clean only. Cashmere is a natural fiber with structural memory; airing it out between occasional wears maintains the silk lining drape and the soft hand feel."
  }
];

export const INITIAL_REVIEWS: any[] = [
  {
    id: "r1",
    productId: "p1",
    userName: "Charlotte Gainsbourg",
    userEmail: "charlotte@gains.fr",
    rating: 5,
    comment: "Absolutely breathtaking. The virgin cashmere drapes spectacularly, and the silk lining feels incredibly luxurious. Highly recommend for chilly Parisian mornings.",
    createdAt: "2026-05-12T14:30:00.000Z",
    verifiedPurchase: true
  },
  {
    id: "r2",
    productId: "p1",
    userName: "James Cooper",
    userEmail: "james.cooper@editorial.co.uk",
    rating: 4,
    comment: "Extremely fine tailoring. Fits perfectly. Note that the Verona cut runs slightly larger than typical US outerwear, which is ideal for layering over knits.",
    createdAt: "2026-06-02T10:15:00.000Z",
    verifiedPurchase: true
  },
  {
    id: "r3",
    productId: "p2",
    userName: "Koji Tamaki",
    userEmail: "koji@tamaki.jp",
    rating: 5,
    comment: "This waffle stitch cashmere-silk blend has a magnificent sheen in natural light. A quiet masterwork of Kyoto craftmanship.",
    createdAt: "2026-05-28T09:44:00.000Z",
    verifiedPurchase: true
  },
  {
    id: "r4",
    productId: "p3",
    userName: "Gisele Bündchen",
    userEmail: "gisele@runway.br",
    rating: 5,
    comment: "The structure on this double-breasted blazer is sublime. Sharp shoulder pads and a heavy dapper drape.",
    createdAt: "2026-06-14T20:10:00.000Z",
    verifiedPurchase: true
  }
];

