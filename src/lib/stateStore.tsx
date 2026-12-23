import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  Product,
  Collection,
  CartItem,
  Cart,
  WishlistItem,
  Order,
  CustomerInquiry,
  AppointmentRequest,
  JournalPost,
  UserProfile,
  InquiryType,
  AppointmentType,
  ProductCategory
} from '../types';
import {
  INITIAL_PRODUCTS,
  INITIAL_COLLECTIONS,
  INITIAL_JOURNAL_POSTS,
  INITIAL_INQUIRIES,
  INITIAL_APPOINTMENTS,
  INITIAL_USER_PROFILE
} from '../data/initialData';
import { emailService } from './services/emailService';
import { paymentService } from './services/paymentService';

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'error';
  title: string;
  message: string;
}

export interface StateContextType {
  // Navigation & Route
  currentPath: string;
  navigate: (path: string) => void;

  // Products & Collections
  products: Product[];
  collections: Collection[];
  addProduct: (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => Product;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  getProductBySlug: (slug: string) => Product | undefined;
  getProductById: (id: string) => Product | undefined;
  getCollectionBySlug: (slug: string) => Collection | undefined;

  // Cart
  cart: Cart & { discountPct?: number; discountAmount?: number };
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (product: Product, size: string, color: string, colorHex: string, quantity?: number) => void;
  removeFromCart: (itemId: string) => void;
  updateCartQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  applyPromoCode: (code: string) => boolean;
  removePromoCode: () => void;

  // Wishlist
  wishlist: Product[];
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  clearWishlist: () => void;
  moveToCartFromWishlist: (product: Product, size?: string) => void;

  // Orders
  orders: Order[];
  createOrder: (data: {
    customerName: string;
    customerEmail: string;
    shippingAddress: {
      line1: string;
      line2?: string;
      city: string;
      postalCode: string;
      country: string;
      phone?: string;
    };
    paymentMethod: string;
  }) => Promise<Order>;
  placeDemoOrder: (shippingAddress: any, paymentDetails?: any) => Promise<Order>;
  getOrderById: (orderId: string) => Order | undefined;
  updateOrderStatus: (orderId: string, status: Order['status'], trackingNumber?: string, carrier?: string) => void;

  // Inquiries
  inquiries: CustomerInquiry[];
  createInquiry: (data: {
    name: string;
    email: string;
    phone?: string;
    category: any;
    subject: string;
    message: string;
  }) => Promise<CustomerInquiry>;
  submitInquiry: (data: {
    fullName: string;
    email: string;
    phone?: string;
    inquiryType: InquiryType;
    subject: string;
    message: string;
    preferredContact: 'Email' | 'Phone' | 'WhatsApp';
    orderNumber?: string;
  }) => Promise<CustomerInquiry>;
  updateInquiryStatus: (id: string, status: CustomerInquiry['status'], adminNotes?: string) => void;
  getUnreadInquiriesCount: () => number;

  // Appointments
  appointments: AppointmentRequest[];
  createAppointment: (data: {
    fullName: string;
    email: string;
    phone: string;
    appointmentType: AppointmentType | string;
    preferredDate: string;
    preferredTime: string;
    location: any;
    notes?: string;
  }) => Promise<AppointmentRequest>;
  bookAppointment: (data: {
    fullName: string;
    email: string;
    phone: string;
    appointmentType: AppointmentType;
    preferredDate: string;
    preferredTime: string;
    location: AppointmentRequest['location'];
    message?: string;
  }) => Promise<AppointmentRequest>;
  updateAppointmentStatus: (id: string, status: AppointmentRequest['status'], notes?: string) => void;

  // Journal
  journalPosts: JournalPost[];
  addJournalPost: (post: Omit<JournalPost, 'id'>) => void;
  updateJournalPost: (id: string, post: Partial<JournalPost>) => void;
  deleteJournalPost: (id: string) => void;
  getJournalPostBySlug: (slug: string) => JournalPost | undefined;
  getJournalBySlug: (slug: string) => JournalPost | undefined;

  // Auth & Profile
  user: UserProfile | null;
  isAdminMode: boolean;
  setIsAdminMode: (isAdmin: boolean) => void;
  loginUser: (email: string, password?: string) => Promise<void>;
  registerUser: (name: string, email: string, password?: string) => Promise<void>;
  loginDemoUser: (email: string, role?: 'CUSTOMER' | 'ADMIN') => void;
  logoutUser: () => void;
  updateUserProfile: (profile: Partial<UserProfile>) => void;

  // Newsletter
  newsletterEmails: string[];
  subscribeNewsletter: (email: string) => boolean;

  // Search & Modals
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;
  isSizeGuideOpen: boolean;
  setIsSizeGuideOpen: (open: boolean) => void;

  // Toast notifications
  toast: ToastMessage | null;
  showToast: (title: string, message: string, type?: 'success' | 'info' | 'error') => void;

  // Reset demo state
  resetAllDemoData: () => void;
}

const StateContext = createContext<StateContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY_PRODUCTS = 'yf_products_v2';
const LOCAL_STORAGE_KEY_COLLECTIONS = 'yf_collections_v2';
const LOCAL_STORAGE_KEY_CART = 'yf_cart_v2';
const LOCAL_STORAGE_KEY_WISHLIST = 'yf_wishlist_v2';
const LOCAL_STORAGE_KEY_ORDERS = 'yf_orders_v2';
const LOCAL_STORAGE_KEY_INQUIRIES = 'yf_inquiries_v2';
const LOCAL_STORAGE_KEY_APPOINTMENTS = 'yf_appointments_v2';
const LOCAL_STORAGE_KEY_JOURNAL = 'yf_journal_v2';
const LOCAL_STORAGE_KEY_USER = 'yf_user_v2';

export const StateProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Routing state
  const [currentPath, setCurrentPath] = useState<string>(() => {
    return window.location.pathname || '/';
  });

  // Sync route with browser popstate
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path: string) => {
    setCurrentPath(path);
    try {
      window.history.pushState({}, '', path);
    } catch {}
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // 1. Products
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY_PRODUCTS);
      return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
    } catch {
      return INITIAL_PRODUCTS;
    }
  });

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_PRODUCTS, JSON.stringify(products));
  }, [products]);

  // 2. Collections
  const [collections, setCollections] = useState<Collection[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY_COLLECTIONS);
      return saved ? JSON.parse(saved) : INITIAL_COLLECTIONS;
    } catch {
      return INITIAL_COLLECTIONS;
    }
  });

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_COLLECTIONS, JSON.stringify(collections));
  }, [collections]);

  // 3. Cart
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY_CART);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [promoCode, setPromoCode] = useState<string | undefined>(undefined);
  const [discountPct, setDiscountPct] = useState<number>(0);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_CART, JSON.stringify(cartItems));
  }, [cartItems]);

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 1500 || subtotal === 0 ? 0 : 75;
  const discountAmount = Math.round((subtotal * discountPct) / 100);
  const taxableAmount = Math.max(0, subtotal - discountAmount);
  const tax = Math.round(taxableAmount * 0.08); // 8% VAT estimated
  const total = Math.max(0, taxableAmount + shipping);

  const cart: Cart & { discountPct?: number; discountAmount?: number } = {
    items: cartItems,
    subtotal,
    shipping,
    tax,
    total,
    promoCode,
    discount: discountAmount,
    discountPct,
    discountAmount
  };

  // 4. Wishlist
  const [wishlist, setWishlist] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY_WISHLIST);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_WISHLIST, JSON.stringify(wishlist));
  }, [wishlist]);

  // 5. Orders
  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY_ORDERS);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_ORDERS, JSON.stringify(orders));
  }, [orders]);

  // 6. Inquiries
  const [inquiries, setInquiries] = useState<CustomerInquiry[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY_INQUIRIES);
      return saved ? JSON.parse(saved) : INITIAL_INQUIRIES;
    } catch {
      return INITIAL_INQUIRIES;
    }
  });

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_INQUIRIES, JSON.stringify(inquiries));
  }, [inquiries]);

  // 7. Appointments
  const [appointments, setAppointments] = useState<AppointmentRequest[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY_APPOINTMENTS);
      return saved ? JSON.parse(saved) : INITIAL_APPOINTMENTS;
    } catch {
      return INITIAL_APPOINTMENTS;
    }
  });

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_APPOINTMENTS, JSON.stringify(appointments));
  }, [appointments]);

  // 8. Journal
  const [journalPosts, setJournalPosts] = useState<JournalPost[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY_JOURNAL);
      return saved ? JSON.parse(saved) : INITIAL_JOURNAL_POSTS;
    } catch {
      return INITIAL_JOURNAL_POSTS;
    }
  });

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_JOURNAL, JSON.stringify(journalPosts));
  }, [journalPosts]);

  // 9. User Profile
  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY_USER);
      return saved ? JSON.parse(saved) : INITIAL_USER_PROFILE;
    } catch {
      return INITIAL_USER_PROFILE;
    }
  });

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_USER, JSON.stringify(user));
  }, [user]);

  const [isAdminMode, setIsAdminMode] = useState<boolean>(true);
  const [newsletterEmails, setNewsletterEmails] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const showToast = (title: string, message: string, type: 'success' | 'info' | 'error' = 'success') => {
    const id = `${Date.now()}`;
    setToast({ id, title, message, type });
    setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current));
    }, 4500);
  };

  // Product Operations
  const addProduct = (productData: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Product => {
    const newProduct: Product = {
      ...productData,
      id: `prod-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      variants: productData.variants || []
    };
    setProducts([newProduct, ...products]);
    showToast('Creation Added', `${newProduct.name} has been added to catalog.`);
    return newProduct;
  };

  const updateProduct = (id: string, updatedFields: Partial<Product>) => {
    setProducts(
      products.map((p) => (p.id === id ? { ...p, ...updatedFields, updatedAt: new Date().toISOString() } : p))
    );
  };

  const deleteProduct = (id: string) => {
    const p = products.find((x) => x.id === id);
    setProducts(products.filter((prod) => prod.id !== id));
    showToast('Product Archived', `${p?.name || 'Creation'} removed.`);
  };

  const getProductBySlug = (slug: string) => products.find((p) => p.slug === slug);
  const getProductById = (id: string) => products.find((p) => p.id === id);
  const getCollectionBySlug = (slug: string) => collections.find((c) => c.slug === slug);

  // Cart Operations
  const addToCart = (product: Product, size: string, color: string, colorHex: string, quantity: number = 1) => {
    const itemId = `${product.id}_${size}_${color}`;
    const existingIndex = cartItems.findIndex((item) => item.id === itemId);

    if (existingIndex > -1) {
      const updated = [...cartItems];
      updated[existingIndex].quantity += quantity;
      setCartItems(updated);
    } else {
      const newItem: CartItem = {
        id: itemId,
        productId: product.id,
        productName: product.name,
        productSlug: product.slug,
        price: product.price,
        image: product.images[0] || '',
        size,
        color,
        colorHex,
        quantity,
        maxInventory: product.inventory
      };
      setCartItems([...cartItems, newItem]);
    }
    showToast('Added to Shopping Bag', `${product.name} (Size ${size})`);
    setIsCartOpen(true);
  };

  const removeFromCart = (itemId: string) => {
    setCartItems(cartItems.filter((item) => item.id !== itemId));
    showToast('Piece Removed', 'Item removed from your shopping bag.', 'info');
  };

  const updateCartQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCartItems(
      cartItems.map((item) => (item.id === itemId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => setCartItems([]);

  const applyPromoCode = (code: string) => {
    const clean = code.toUpperCase().trim();
    if (clean === 'MAISON10') {
      setPromoCode('MAISON10');
      setDiscountPct(10);
      showToast('10% Privilege Applied', 'Code MAISON10 active.');
      return true;
    } else if (clean === 'VIP20') {
      setPromoCode('VIP20');
      setDiscountPct(20);
      showToast('20% VIP Privilege Applied', 'Code VIP20 active.');
      return true;
    } else {
      showToast('Invalid Code', 'The voucher entered is not recognized.', 'error');
      return false;
    }
  };

  const removePromoCode = () => {
    setPromoCode(undefined);
    setDiscountPct(0);
  };

  // Wishlist Operations
  const toggleWishlist = (product: Product) => {
    const exists = wishlist.some((p) => p.id === product.id);
    if (exists) {
      setWishlist(wishlist.filter((p) => p.id !== product.id));
      showToast('Removed from Wishlist', `${product.name} removed.`, 'info');
    } else {
      setWishlist([product, ...wishlist]);
      showToast('Saved to Wishlist', `${product.name} added to your saved pieces.`);
    }
  };

  const isInWishlist = (productId: string) => wishlist.some((p) => p.id === productId);
  const clearWishlist = () => setWishlist([]);

  const moveToCartFromWishlist = (product: Product, size: string = 'S') => {
    addToCart(product, size, product.colors[0]?.name || 'Standard', product.colors[0]?.hex || '#16151A', 1);
    setWishlist(wishlist.filter((p) => p.id !== product.id));
  };

  // Orders
  const createOrder = async (data: {
    customerName: string;
    customerEmail: string;
    shippingAddress: {
      line1: string;
      line2?: string;
      city: string;
      postalCode: string;
      country: string;
      phone?: string;
    };
    paymentMethod: string;
  }): Promise<Order> => {
    const orderNumber = `YF-ORD-${Math.floor(100000 + Math.random() * 900000)}`;

    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderNumber,
      customerEmail: data.customerEmail,
      customerName: data.customerName,
      items: [...cartItems],
      shippingAddress: {
        firstName: data.customerName.split(' ')[0] || '',
        lastName: data.customerName.split(' ')[1] || '',
        email: data.customerEmail,
        phone: data.shippingAddress.phone || '',
        addressLine1: data.shippingAddress.line1,
        addressLine2: data.shippingAddress.line2,
        city: data.shippingAddress.city,
        state: '',
        postalCode: data.shippingAddress.postalCode,
        country: data.shippingAddress.country
      },
      subtotal,
      shippingFee: shipping,
      tax,
      total,
      status: 'CONFIRMED',
      paymentMethod: data.paymentMethod,
      paymentStatus: 'PAID',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    setOrders([newOrder, ...orders]);
    clearCart();
    await emailService.sendOrderConfirmation(newOrder);

    showToast('Order Confirmed', `Order ${orderNumber} placed. Dispatched notification to ta5877286@gmail.com`);
    return newOrder;
  };

  const placeDemoOrder = async (shippingAddress: any, paymentDetails?: any): Promise<Order> => {
    return createOrder({
      customerName: `${shippingAddress.firstName} ${shippingAddress.lastName}`,
      customerEmail: shippingAddress.email,
      shippingAddress: {
        line1: shippingAddress.addressLine1,
        line2: shippingAddress.addressLine2,
        city: shippingAddress.city,
        postalCode: shippingAddress.postalCode,
        country: shippingAddress.country,
        phone: shippingAddress.phone
      },
      paymentMethod: paymentDetails?.method || 'SIMULATED_CARD'
    });
  };

  const getOrderById = (orderId: string) => orders.find((o) => o.id === orderId);

  const updateOrderStatus = (orderId: string, status: Order['status'], trackingNumber?: string, carrier?: string) => {
    setOrders(
      orders.map((o) =>
        o.id === orderId
          ? {
              ...o,
              status,
              trackingNumber: trackingNumber || o.trackingNumber,
              carrier: carrier || o.carrier,
              updatedAt: new Date().toISOString()
            }
          : o
      )
    );
    showToast('Order Status Updated', `Status set to ${status}`);
  };

  // Inquiries
  const createInquiry = async (data: {
    name: string;
    email: string;
    phone?: string;
    category: any;
    subject: string;
    message: string;
  }): Promise<CustomerInquiry> => {
    const referenceNumber = `YF-INQ-${Math.floor(100000 + Math.random() * 900000)}`;

    const newInquiry: CustomerInquiry = {
      id: `inq-${Date.now()}`,
      referenceNumber,
      fullName: data.name,
      email: data.email,
      phone: data.phone,
      inquiryType: (data.category as any) || 'General Inquiry',
      subject: data.subject,
      message: data.message,
      preferredContact: 'Email',
      status: 'NEW',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      emailNotificationSent: true
    };

    setInquiries([newInquiry, ...inquiries]);
    await emailService.sendInquiryNotification(newInquiry);
    showToast('Inquiry Transmitted', `Ref: ${referenceNumber}. Copy forwarded to ta5877286@gmail.com`);
    return newInquiry;
  };

  const submitInquiry = async (data: any): Promise<CustomerInquiry> => {
    return createInquiry({
      name: data.fullName,
      email: data.email,
      phone: data.phone,
      category: data.inquiryType,
      subject: data.subject,
      message: data.message
    });
  };

  const updateInquiryStatus = (id: string, status: CustomerInquiry['status'], adminNotes?: string) => {
    setInquiries(
      inquiries.map((inq) =>
        inq.id === id ? { ...inq, status, adminNotes: adminNotes || inq.adminNotes, updatedAt: new Date().toISOString() } : inq
      )
    );
    showToast('Inquiry Updated', `Status set to ${status}`);
  };

  const getUnreadInquiriesCount = () => inquiries.filter((i) => i.status === 'NEW').length;

  // Appointments
  const createAppointment = async (data: {
    fullName: string;
    email: string;
    phone: string;
    appointmentType: AppointmentType | string;
    preferredDate: string;
    preferredTime: string;
    location: any;
    notes?: string;
  }): Promise<AppointmentRequest> => {
    const referenceNumber = `YF-APT-${Math.floor(100000 + Math.random() * 900000)}`;

    const newApt: AppointmentRequest = {
      id: `apt-${Date.now()}`,
      referenceNumber,
      fullName: data.fullName,
      email: data.email,
      phone: data.phone,
      appointmentType: (data.appointmentType as any) || 'PRIVATE STYLING',
      preferredDate: data.preferredDate,
      preferredTime: data.preferredTime,
      location: data.location || 'Paris Atelier',
      message: data.notes,
      status: 'PENDING',
      createdAt: new Date().toISOString()
    };

    setAppointments([newApt, ...appointments]);
    await emailService.sendAppointmentNotification(newApt);
    showToast('Appointment Requested', `Ref: ${referenceNumber}. Concierge desk notified.`);
    return newApt;
  };

  const bookAppointment = async (data: any): Promise<AppointmentRequest> => {
    return createAppointment({
      fullName: data.fullName,
      email: data.email,
      phone: data.phone,
      appointmentType: data.appointmentType,
      preferredDate: data.preferredDate,
      preferredTime: data.preferredTime,
      location: data.location,
      notes: data.message
    });
  };

  const updateAppointmentStatus = (id: string, status: AppointmentRequest['status'], notes?: string) => {
    setAppointments(
      appointments.map((a) => (a.id === id ? { ...a, status, adminNotes: notes || a.adminNotes } : a))
    );
    showToast('Appointment Updated', `Status set to ${status}`);
  };

  // Journal
  const addJournalPost = (postData: Omit<JournalPost, 'id'>) => {
    const newPost: JournalPost = {
      ...postData,
      id: `post-${Date.now()}`
    };
    setJournalPosts([newPost, ...journalPosts]);
    showToast('Article Published', postData.title);
  };

  const updateJournalPost = (id: string, post: Partial<JournalPost>) => {
    setJournalPosts(journalPosts.map((j) => (j.id === id ? { ...j, ...post } : j)));
  };

  const deleteJournalPost = (id: string) => {
    setJournalPosts(journalPosts.filter((j) => j.id !== id));
  };

  const getJournalPostBySlug = (slug: string) => journalPosts.find((j) => j.slug === slug);
  const getJournalBySlug = getJournalPostBySlug;

  // Auth & Profile
  const loginUser = async (email: string, password?: string) => {
    setUser({
      id: 'usr-1',
      name: 'Jacqueline Moreau',
      email,
      role: 'CUSTOMER',
      savedAddresses: [
        {
          firstName: 'Jacqueline',
          lastName: 'Moreau',
          email,
          phone: '+33 1 42 68 00 00',
          addressLine1: '14 Place Vendôme',
          city: 'Paris',
          state: 'Île-de-France',
          postalCode: '75001',
          country: 'France'
        }
      ],
      createdAt: '2025-01-15'
    });
    showToast('Welcome Back', 'Signed in as Jacqueline Moreau.');
  };

  const registerUser = async (name: string, email: string, password?: string) => {
    setUser({
      id: `usr-${Date.now()}`,
      name,
      email,
      role: 'CUSTOMER',
      savedAddresses: [],
      createdAt: new Date().toISOString()
    });
    showToast('Account Created', `Welcome to Maison Yasmeen Farhan, ${name}.`);
  };

  const loginDemoUser = (email: string, role: 'CUSTOMER' | 'ADMIN' = 'CUSTOMER') => {
    setUser({
      id: 'usr-demo',
      name: 'Demo Client',
      email,
      role,
      savedAddresses: [],
      createdAt: new Date().toISOString()
    });
  };

  const logoutUser = () => {
    setUser(null);
    showToast('Signed Out', 'You have been signed out of your account.', 'info');
  };

  const updateUserProfile = (profile: Partial<UserProfile>) => {
    if (user) {
      setUser({ ...user, ...profile });
      showToast('Profile Updated', 'Your measurements and address have been saved.');
    }
  };

  const subscribeNewsletter = (email: string) => {
    if (!newsletterEmails.includes(email)) {
      setNewsletterEmails([...newsletterEmails, email]);
      showToast('Privilege Confirmed', 'You are now subscribed to private Maison previews.');
      return true;
    }
    showToast('Already Subscribed', 'This email is already registered.', 'info');
    return false;
  };

  const resetAllDemoData = () => {
    setProducts(INITIAL_PRODUCTS);
    setCollections(INITIAL_COLLECTIONS);
    setJournalPosts(INITIAL_JOURNAL_POSTS);
    setInquiries(INITIAL_INQUIRIES);
    setAppointments(INITIAL_APPOINTMENTS);
    setCartItems([]);
    setWishlist([]);
    setOrders([]);
    setUser(INITIAL_USER_PROFILE);
    localStorage.clear();
    showToast('Demo Data Reset', 'Platform re-initialized to default luxury states.');
  };

  return (
    <StateContext.Provider
      value={{
        currentPath,
        navigate,
        products,
        collections,
        addProduct,
        updateProduct,
        deleteProduct,
        getProductBySlug,
        getProductById,
        getCollectionBySlug,
        cart,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        applyPromoCode,
        removePromoCode,
        wishlist,
        toggleWishlist,
        isInWishlist,
        clearWishlist,
        moveToCartFromWishlist,
        orders,
        createOrder,
        placeDemoOrder,
        getOrderById,
        updateOrderStatus,
        inquiries,
        createInquiry,
        submitInquiry,
        updateInquiryStatus,
        getUnreadInquiriesCount,
        appointments,
        createAppointment,
        bookAppointment,
        updateAppointmentStatus,
        journalPosts,
        addJournalPost,
        updateJournalPost,
        deleteJournalPost,
        getJournalPostBySlug,
        getJournalBySlug,
        user,
        isAdminMode,
        setIsAdminMode,
        loginUser,
        registerUser,
        loginDemoUser,
        logoutUser,
        updateUserProfile,
        newsletterEmails,
        subscribeNewsletter,
        searchQuery,
        setSearchQuery,
        isSearchOpen,
        setIsSearchOpen,
        isMobileMenuOpen,
        setIsMobileMenuOpen,
        isSizeGuideOpen,
        setIsSizeGuideOpen,
        toast,
        showToast,
        resetAllDemoData
      }}
    >
      {children}
    </StateContext.Provider>
  );
};

export const MaisonProvider = StateProvider;

export const useMaison = () => {
  const context = useContext(StateContext);
  if (!context) {
    throw new Error('useMaison must be used within a StateProvider or MaisonProvider');
  }
  return context;
};
