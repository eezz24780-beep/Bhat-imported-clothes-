export interface MaterialComposition {
  fabric: string;
  percentage: number;
}

export interface ProductVariant {
  sku: string;
  size: string; // e.g. S, M, L, XL
  color: string; // e.g. Midnight Black, Pearl Ivory, Champagne Gold, Sage Green
  stock: number;
}

export interface CustomsData {
  hscode: string;          // HS Code for imported garments
  declaredValue: number;   // Declared value in USD for customs
  dutyRate: number;        // Import duty percentage (e.g. 0.12)
  clearancePort: string;   // Port of entry
}

export interface Product {
  id: string;
  name: string;
  category: "outerwear" | "knitwear" | "tailoring" | "accessories";
  price: number;
  originalPrice?: number;   // For displaying champagne gold discounts
  originCountry: string;    // e.g. Italy, France, Japan, South Korea
  materials: MaterialComposition[];
  description: string;
  customs: CustomsData;
  primaryImage: string;     // Sharp high-fashion product photo
  secondaryImage: string;   // Lifestyle / fit photo to swap on hover
  gallery: string[];        // Multi-angle detail shots
  sizes: string[];          // ['S', 'M', 'L', 'XL']
  colors: { name: string; hex: string }[];
  variants: ProductVariant[];
  fabricFlowFactor: number; // For interactive visual physics simulation (0.1 - 1.0)
  rating: number;
  reviewCount: number;
  isExclusive: boolean;
}

export interface CartItem {
  id: string; // Unique ID combining product + variant
  product: Product;
  variant: ProductVariant;
  quantity: number;
}

export type OrderStatus = "Pending" | "Processing" | "Shipped" | "Delivered";

export interface ShippingLabel {
  carrier: string;
  trackingNumber: string;
  labelUrl: string;
  generatedDate: string;
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  shippingAddress: {
    street: string;
    city: string;
    postalCode: string;
    country: string;
  };
  items: {
    productId: string;
    productName: string;
    sku: string;
    color: string;
    size: string;
    price: number;
    quantity: number;
  }[];
  couponCode?: string;
  discountAmount: number;
  subtotal: number;
  total: number;
  status: OrderStatus;
  createdAt: string;
  shippingLabel?: ShippingLabel;
}

export interface Coupon {
  code: string;
  type: "percentage" | "flat";
  value: number; // e.g., 15 for 15% off, or 50 for $50 off
  minSubtotal?: number;
  isActive: boolean;
  timesUsed: number;
}

export interface AnalyticsSnapshot {
  grossRevenue: number;
  totalOrders: number;
  averageOrderValue: number;
  topPerformingStyles: {
    style: string; // Product name
    quantitySold: number;
    revenue: number;
  }[];
  salesByCategory: {
    category: string;
    value: number;
  }[];
}

export interface ProductReview {
  id: string;
  productId: string;
  userName: string;
  userEmail: string;
  rating: number;
  comment: string;
  createdAt: string;
  verifiedPurchase: boolean;
}

