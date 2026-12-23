export type ProductCategory = 
  | 'ALL'
  | 'NEW ARRIVALS'
  | 'DRESSES'
  | 'EVENING WEAR'
  | 'READY TO WEAR'
  | 'SIGNATURE PIECES'
  | 'ACCESSORIES';

export type ProductSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'CUSTOM';

export interface ProductVariant {
  id: string;
  size: ProductSize | string;
  color: string;
  colorHex: string;
  sku: string;
  inventory: number;
  price?: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  tagline?: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  category: ProductCategory;
  collectionId?: string;
  collectionName?: string;
  images: string[];
  colors: { name: string; hex: string }[];
  sizes: string[];
  variants: ProductVariant[];
  sku: string;
  inventory: number;
  featured: boolean;
  isNewArrival?: boolean;
  status: 'ACTIVE' | 'DRAFT' | 'ARCHIVED';
  details: {
    material: string;
    care: string;
    fit: string;
    origin: string;
    shippingInfo?: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface Collection {
  id: string;
  name: string;
  slug: string;
  season: string;
  year: number;
  tagline: string;
  description: string;
  heroImage: string;
  lookbookImages: string[];
  featured: boolean;
  productIds: string[];
}

export interface CartItem {
  id: string; // unique item entry id (productId + size + color)
  productId: string;
  productName: string;
  productSlug: string;
  price: number;
  image: string;
  size: string;
  color: string;
  colorHex: string;
  quantity: number;
  maxInventory: number;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  promoCode?: string;
  discount: number;
}

export interface WishlistItem {
  productId: string;
  product: Product;
  addedAt: string;
}

export type OrderStatus = 
  | 'PENDING'
  | 'CONFIRMED'
  | 'PROCESSING'
  | 'SHIPPED'
  | 'DELIVERED'
  | 'CANCELLED';

export interface ShippingAddress {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerEmail: string;
  customerName: string;
  items: CartItem[];
  shippingAddress: ShippingAddress;
  subtotal: number;
  shippingFee: number;
  tax: number;
  total: number;
  status: OrderStatus;
  paymentMethod: string;
  paymentStatus: 'PAID' | 'PENDING' | 'REFUNDED';
  trackingNumber?: string;
  carrier?: string;
  createdAt: string;
  updatedAt: string;
  notes?: string;
}

export type InquiryType =
  | 'General Inquiry'
  | 'Product Inquiry'
  | 'Order Inquiry'
  | 'Custom Design'
  | 'Bridal'
  | 'Private Appointment'
  | 'Wholesale'
  | 'Collaboration'
  | 'Press'
  | 'Other';

export type InquiryStatus = 'NEW' | 'IN_PROGRESS' | 'REPLIED' | 'RESOLVED' | 'SPAM';

export interface CustomerInquiry {
  id: string;
  referenceNumber: string; // e.g., YF-2026-000123
  fullName: string;
  email: string;
  phone?: string;
  inquiryType: InquiryType;
  subject: string;
  message: string;
  preferredContact: 'Email' | 'Phone' | 'WhatsApp';
  orderNumber?: string;
  attachmentUrl?: string;
  status: InquiryStatus;
  adminNotes?: string;
  createdAt: string;
  updatedAt: string;
  emailNotificationSent?: boolean;
}

export type AppointmentType =
  | 'PRIVATE STYLING'
  | 'BRIDAL CONSULTATION'
  | 'CUSTOM DESIGN'
  | 'VIP SHOPPING';

export type AppointmentStatus = 'PENDING' | 'CONFIRMED' | 'RESCHEDULED' | 'COMPLETED' | 'CANCELLED';

export interface AppointmentRequest {
  id: string;
  referenceNumber: string;
  fullName: string;
  email: string;
  phone: string;
  appointmentType: AppointmentType;
  preferredDate: string;
  preferredTime: string;
  location: 'Paris Atelier' | 'London Showroom' | 'Dubai Private Salon' | 'Virtual Consultation';
  message?: string;
  status: AppointmentStatus;
  adminNotes?: string;
  createdAt: string;
}

export type JournalCategory = 'Fashion' | 'Atelier' | 'Inspiration' | 'Behind the Scenes' | 'Runway' | 'Craft';

export interface JournalPost {
  id: string;
  title: string;
  slug: string;
  category: JournalCategory;
  author: string;
  publishedDate: string;
  readingTime: string;
  heroImage: string;
  excerpt: string;
  content: string[];
  quote?: string;
  featured: boolean;
  status: 'PUBLISHED' | 'DRAFT';
  tags: string[];
}

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  phone?: string;
  role: 'CUSTOMER' | 'ADMIN';
  savedAddresses: ShippingAddress[];
  createdAt: string;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  subscribedAt: string;
  status: 'ACTIVE' | 'UNSUBSCRIBED';
}
