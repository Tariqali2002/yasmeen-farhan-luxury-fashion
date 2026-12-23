import React, { useState, useMemo } from 'react';
import { useMaison } from '../../lib/stateStore';
import { Product, Order, CustomerInquiry, AppointmentRequest, JournalPost } from '../../types';
import { APP_CONFIG, isSupabaseConfigured, isEmailProviderConfigured } from '../../lib/env';
import {
  Package,
  ShoppingBag,
  Mail,
  Calendar,
  BookOpen,
  Plus,
  Trash2,
  Edit2,
  CheckCircle2,
  DollarSign,
  TrendingUp,
  SlidersHorizontal,
  X,
  Search,
  Eye,
  AlertCircle,
  Database,
  Server,
  Globe,
  ShieldCheck
} from 'lucide-react';

export const AdminDashboardView: React.FC = () => {
  const {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    orders,
    updateOrderStatus,
    inquiries,
    updateInquiryStatus,
    appointments,
    updateAppointmentStatus,
    journalPosts,
    addJournalPost,
    navigate,
    showToast
  } = useMaison();

  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'PRODUCTS' | 'ORDERS' | 'INQUIRIES' | 'APPOINTMENTS' | 'JOURNAL' | 'INTEGRATIONS'>('OVERVIEW');

  // Product Modal State
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [productForm, setProductForm] = useState<Partial<Product>>({
    name: '',
    slug: '',
    category: 'EVENING WEAR',
    price: 1800,
    inventory: 5,
    status: 'ACTIVE',
    featured: false,
    isNewArrival: true,
    description: '',
    tagline: '',
    images: ['https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=800&auto=format&fit=crop'],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [{ name: 'Midnight Ink', hex: '#16151A' }]
  });

  // Calculate Metrics
  const totalRevenue = orders.reduce((sum, ord) => sum + (ord.status !== 'CANCELLED' ? ord.total : 0), 0);
  const pendingOrdersCount = orders.filter((o) => o.status === 'PENDING' || o.status === 'PAID').length;
  const openInquiriesCount = inquiries.filter((i) => i.status === 'NEW').length;
  const upcomingAppointmentsCount = appointments.filter((a) => a.status === 'PENDING' || a.status === 'CONFIRMED').length;

  const handleOpenAddProduct = () => {
    setEditingProduct(null);
    setProductForm({
      name: '',
      slug: '',
      category: 'EVENING WEAR',
      price: 1800,
      inventory: 5,
      status: 'ACTIVE',
      featured: false,
      isNewArrival: true,
      description: 'Masterfully draped in heavyweight Mulberry silk.',
      tagline: 'Sculptural elegance for modern galas',
      images: ['https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=800&auto=format&fit=crop'],
      sizes: ['XS', 'S', 'M', 'L'],
      colors: [{ name: 'Midnight Ink', hex: '#16151A' }]
    });
    setIsProductModalOpen(true);
  };

  const handleOpenEditProduct = (p: Product) => {
    setEditingProduct(p);
    setProductForm({ ...p });
    setIsProductModalOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productForm.name || !productForm.price) return;

    const slug = productForm.slug || productForm.name.toLowerCase().replace(/\s+/g, '-');

    if (editingProduct) {
      updateProduct(editingProduct.id, {
        ...productForm,
        slug
      });
      showToast('Product Updated', `Saved changes for ${productForm.name}`);
    } else {
      addProduct({
        name: productForm.name,
        slug,
        category: productForm.category as any,
        price: Number(productForm.price),
        inventory: Number(productForm.inventory || 1),
        status: productForm.status || 'ACTIVE',
        featured: !!productForm.featured,
        isNewArrival: !!productForm.isNewArrival,
        description: productForm.description || '',
        tagline: productForm.tagline || '',
        images: productForm.images?.length ? productForm.images : ['https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=800&auto=format&fit=crop'],
        sizes: productForm.sizes || ['XS', 'S', 'M'],
        colors: productForm.colors || [{ name: 'Midnight Ink', hex: '#16151A' }],
        sku: `YF-${Math.floor(1000 + Math.random() * 9000)}`,
        details: {
          material: '100% Pure Silk Morocain',
          care: 'Specialist Dry Clean Only',
          fit: 'True to Size',
          origin: 'Made in Paris'
        }
      });
      showToast('Product Created', `Added ${productForm.name} to catalog`);
    }
    setIsProductModalOpen(false);
  };

  return (
    <div id="admin-dashboard-page" className="pt-24 sm:pt-32 lg:pt-36 pb-16 sm:pb-24 bg-[#F6F1EA] text-[#16151A] min-h-screen w-full">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="border-b border-[#16151A]/10 pb-6 mb-6 sm:mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] tracking-[0.35em] uppercase text-[#B89A62] font-semibold">
                MAISON CONSOLE
              </span>
              <span className="bg-[#542C3A] text-white text-[9px] font-mono px-2 py-0.5 uppercase shrink-0">
                ADMIN PRIVILEGES
              </span>
            </div>
            <h1 className="font-serif text-2xl min-[380px]:text-3xl sm:text-4xl font-normal uppercase tracking-wider mt-1">
              Executive Management
            </h1>
            <p className="text-xs text-[#8D857D] font-mono mt-0.5 break-words">
              Admin notifications destination: <strong className="break-all">{APP_CONFIG.adminInquiryEmail}</strong>
            </p>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-auto shrink-0">
            <button
              onClick={() => navigate('/')}
              className="px-4 py-2.5 border border-[#16151A]/20 text-[#16151A] text-xs font-semibold uppercase tracking-wider hover:bg-white transition-colors whitespace-nowrap"
            >
              View Storefront
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-6 sm:mb-8 border-b border-[#16151A]/10 text-xs font-semibold uppercase tracking-wider -mx-4 px-4 sm:mx-0 sm:px-0">
          <button
            onClick={() => setActiveTab('OVERVIEW')}
            className={`px-4 py-2.5 transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'OVERVIEW' ? 'bg-[#16151A] text-[#F6F1EA]' : 'text-[#8D857D] hover:text-[#16151A] hover:bg-white'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('PRODUCTS')}
            className={`px-4 py-2.5 transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'PRODUCTS' ? 'bg-[#16151A] text-[#F6F1EA]' : 'text-[#8D857D] hover:text-[#16151A] hover:bg-white'
            }`}
          >
            Products Catalog ({products.length})
          </button>
          <button
            onClick={() => setActiveTab('ORDERS')}
            className={`px-4 py-2.5 transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'ORDERS' ? 'bg-[#16151A] text-[#F6F1EA]' : 'text-[#8D857D] hover:text-[#16151A] hover:bg-white'
            }`}
          >
            Orders ({orders.length})
          </button>
          <button
            onClick={() => setActiveTab('INQUIRIES')}
            className={`px-4 py-2.5 transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'INQUIRIES' ? 'bg-[#16151A] text-[#F6F1EA]' : 'text-[#8D857D] hover:text-[#16151A] hover:bg-white'
            }`}
          >
            Client Inquiries ({inquiries.length})
          </button>
          <button
            onClick={() => setActiveTab('APPOINTMENTS')}
            className={`px-4 py-2.5 transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'APPOINTMENTS' ? 'bg-[#16151A] text-[#F6F1EA]' : 'text-[#8D857D] hover:text-[#16151A] hover:bg-white'
            }`}
          >
            Appointments ({appointments.length})
          </button>
          <button
            onClick={() => setActiveTab('JOURNAL')}
            className={`px-4 py-2.5 transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'JOURNAL' ? 'bg-[#16151A] text-[#F6F1EA]' : 'text-[#8D857D] hover:text-[#16151A] hover:bg-white'
            }`}
          >
            Journal Articles ({journalPosts.length})
          </button>
          <button
            onClick={() => setActiveTab('INTEGRATIONS')}
            className={`px-4 py-2.5 transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
              activeTab === 'INTEGRATIONS' ? 'bg-[#542C3A] text-[#F6F1EA]' : 'text-[#8D857D] hover:text-[#542C3A] hover:bg-white'
            }`}
          >
            <Server className="w-3.5 h-3.5" />
            Integrations &amp; Env
          </button>
        </div>

        {/* 1. OVERVIEW TAB */}
        {activeTab === 'OVERVIEW' && (
          <div className="space-y-8 animate-fadeIn">
            {/* Metric KPI Cards */}
            <div className="grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              <div className="bg-[#FAF7F2] p-4 sm:p-6 border border-[#16151A]/10 space-y-2 min-w-0">
                <span className="text-[10px] tracking-widest uppercase text-[#8D857D] font-bold block">
                  GROSS REVENUE
                </span>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-[#16151A] tabular-nums">
                  ${totalRevenue.toLocaleString()}
                </p>
                <span className="text-xs text-[#542C3A] font-medium">{orders.length} total orders recorded</span>
              </div>

              <div className="bg-[#FAF7F2] p-4 sm:p-6 border border-[#16151A]/10 space-y-2 min-w-0">
                <span className="text-[10px] tracking-widest uppercase text-[#8D857D] font-bold block">
                  PENDING ORDERS
                </span>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-[#542C3A] tabular-nums">
                  {pendingOrdersCount}
                </p>
                <span className="text-xs text-[#8D857D]">Requiring atelier dispatch</span>
              </div>

              <div className="bg-[#FAF7F2] p-4 sm:p-6 border border-[#16151A]/10 space-y-2 min-w-0">
                <span className="text-[10px] tracking-widest uppercase text-[#8D857D] font-bold block">
                  OPEN CLIENT INQUIRIES
                </span>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-[#B89A62] tabular-nums">
                  {openInquiriesCount}
                </p>
                <span className="text-xs text-[#8D857D]">Awaiting concierge response</span>
              </div>

              <div className="bg-[#FAF7F2] p-4 sm:p-6 border border-[#16151A]/10 space-y-2 min-w-0">
                <span className="text-[10px] tracking-widest uppercase text-[#8D857D] font-bold block">
                  UPCOMING APPOINTMENTS
                </span>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-[#16151A] tabular-nums">
                  {upcomingAppointmentsCount}
                </p>
                <span className="text-xs text-[#8D857D]">Private salon bookings</span>
              </div>
            </div>

            {/* Quick Actions & Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
              {/* Recent Orders */}
              <div className="bg-[#FAF7F2] p-4 sm:p-6 border border-[#16151A]/10 space-y-4 min-w-0">
                <div className="flex justify-between items-center gap-3 border-b border-[#16151A]/10 pb-3">
                  <h3 className="font-serif text-lg sm:text-xl uppercase font-semibold">Latest Orders</h3>
                  <button onClick={() => setActiveTab('ORDERS')} className="text-xs text-[#542C3A] underline shrink-0">
                    View All
                  </button>
                </div>
                <div className="divide-y divide-[#16151A]/10 text-xs">
                  {orders.slice(0, 4).map((ord) => (
                    <div key={ord.id} className="py-3 flex flex-wrap justify-between items-center gap-2">
                      <div className="min-w-0">
                        <span className="font-mono font-bold text-[#542C3A] break-all">{ord.orderNumber}</span>
                        <p className="text-[#8D857D] truncate">{ord.customerName} • {ord.items.length} pieces</p>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="font-semibold tabular-nums">${ord.total.toLocaleString()}</span>
                        <span className="block text-[10px] uppercase text-[#8D857D]">{ord.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Inquiries */}
              <div className="bg-[#FAF7F2] p-4 sm:p-6 border border-[#16151A]/10 space-y-4 min-w-0">
                <div className="flex justify-between items-center gap-3 border-b border-[#16151A]/10 pb-3">
                  <h3 className="font-serif text-lg sm:text-xl uppercase font-semibold">Recent Inquiries</h3>
                  <button onClick={() => setActiveTab('INQUIRIES')} className="text-xs text-[#542C3A] underline shrink-0">
                    View All
                  </button>
                </div>
                <div className="divide-y divide-[#16151A]/10 text-xs">
                  {inquiries.slice(0, 4).map((inq) => (
                    <div key={inq.id} className="py-3 flex justify-between items-center gap-3">
                      <div className="min-w-0">
                        <span className="font-bold text-[#16151A] block truncate">{inq.name}</span>
                        <p className="text-[#8D857D] truncate">{inq.subject}</p>
                      </div>
                      <span className={`text-[10px] px-2 py-0.5 uppercase shrink-0 ${
                        inq.status === 'NEW' ? 'bg-[#542C3A] text-white' : 'bg-neutral-200 text-neutral-800'
                      }`}>
                        {inq.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. PRODUCTS TAB */}
        {activeTab === 'PRODUCTS' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="font-serif text-xl sm:text-2xl uppercase">Inventory Catalog</h3>
                <p className="text-xs text-[#8D857D]">Manage couture pieces, pricing, and stock levels</p>
              </div>
              <button
                onClick={handleOpenAddProduct}
                className="px-4 py-2.5 bg-[#542C3A] text-[#F6F1EA] text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#16151A] self-start sm:self-auto shrink-0 whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                <span>Add Creation</span>
              </button>
            </div>

            <div className="bg-[#FAF7F2] border border-[#16151A]/10 overflow-x-auto">
              <p className="md:hidden text-[10px] uppercase tracking-widest text-[#8D857D] px-4 py-2 border-b border-[#16151A]/10">
                Swipe horizontally to view full catalog
              </p>
              <table className="w-full min-w-[680px] text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-[#16151A] text-[11px] tracking-wider uppercase font-semibold text-[#16151A]">
                    <th className="py-3 px-4">Creation</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4">Price</th>
                    <th className="py-3 px-4">Inventory</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right whitespace-nowrap">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#16151A]/10">
                  {products.map((prod) => (
                    <tr key={prod.id} className="hover:bg-white/60">
                      <td className="py-3 px-4 flex items-center gap-3">
                        <img src={prod.images[0]} alt={prod.name} className="w-10 h-14 object-cover shrink-0" />
                        <div className="min-w-0">
                          <span className="font-serif text-sm font-semibold block">{prod.name}</span>
                          <span className="text-[10px] text-[#8D857D] block font-mono">SKU: {prod.sku}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 uppercase text-[11px] whitespace-nowrap">{prod.category}</td>
                      <td className="py-3 px-4 font-semibold tabular-nums whitespace-nowrap">${prod.price.toLocaleString()}</td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <span className={`font-mono font-bold tabular-nums ${prod.inventory <= 2 ? 'text-amber-700' : 'text-emerald-700'}`}>
                          {prod.inventory} in atelier
                        </span>
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <span className="bg-[#16151A] text-white text-[9px] px-2 py-0.5 uppercase">
                          {prod.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right space-x-1 whitespace-nowrap">
                        <button
                          onClick={() => handleOpenEditProduct(prod)}
                          className="p-2 text-[#542C3A] hover:bg-neutral-200 inline-flex items-center justify-center"
                          title="Edit creation"
                          aria-label={`Edit ${prod.name}`}
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => deleteProduct(prod.id)}
                          className="p-2 text-red-600 hover:bg-red-50 inline-flex items-center justify-center"
                          title="Delete piece"
                          aria-label={`Delete ${prod.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 3. ORDERS TAB */}
        {activeTab === 'ORDERS' && (
          <div className="space-y-6 animate-fadeIn">
            <h3 className="font-serif text-xl sm:text-2xl uppercase">Customer Orders ({orders.length})</h3>

            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order.id} className="bg-[#FAF7F2] border border-[#16151A]/10 p-4 sm:p-6 space-y-4 min-w-0">
                  <div className="grid grid-cols-2 sm:flex sm:flex-row sm:flex-wrap lg:flex-nowrap sm:items-center justify-between border-b border-[#16151A]/10 pb-4 gap-3 sm:gap-4 text-xs">
                    <div className="min-w-0">
                      <span className="text-[10px] text-[#8D857D] uppercase block">Order #</span>
                      <span className="font-mono font-bold text-[#542C3A] text-sm sm:text-base break-all">{order.orderNumber}</span>
                    </div>
                    <div className="min-w-0 col-span-2 sm:col-span-1 order-3 sm:order-none">
                      <span className="text-[10px] text-[#8D857D] uppercase block">Customer</span>
                      <span className="font-semibold text-sm block">{order.customerName}</span>
                      <span className="text-[10px] text-[#8D857D] block break-all">{order.customerEmail}</span>
                    </div>
                    <div className="min-w-0">
                      <span className="text-[10px] text-[#8D857D] uppercase block">Destination</span>
                      <span className="break-words">{order.shippingAddress.city}, {order.shippingAddress.country}</span>
                    </div>
                    <div className="min-w-0">
                      <span className="text-[10px] text-[#8D857D] uppercase block">Total</span>
                      <span className="font-serif text-base sm:text-lg font-bold tabular-nums">${order.total.toLocaleString()}</span>
                    </div>
                    <div className="min-w-0">
                      <span className="text-[10px] text-[#8D857D] uppercase block mb-1">Status</span>
                      <select
                        value={order.status}
                        onChange={(e: any) => updateOrderStatus(order.id, e.target.value)}
                        className="w-full sm:w-auto bg-white border border-[#16151A]/20 p-1.5 text-xs uppercase font-semibold"
                      >
                        <option value="PENDING">PENDING</option>
                        <option value="PAID">PAID</option>
                        <option value="PROCESSING">PROCESSING</option>
                        <option value="SHIPPED">SHIPPED</option>
                        <option value="DELIVERED">DELIVERED</option>
                        <option value="CANCELLED">CANCELLED</option>
                      </select>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="divide-y divide-[#16151A]/10 text-xs">
                    {order.items.map((it) => (
                      <div key={it.id} className="py-2.5 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-3 min-w-0 flex-1">
                          <img src={it.image} alt={it.productName} className="w-8 h-10 object-cover shrink-0" />
                          <span className="break-words">{it.productName} (Size: {it.size}, Color: {it.color}) x{it.quantity}</span>
                        </div>
                        <span className="font-semibold tabular-nums shrink-0">${(it.price * it.quantity).toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. INQUIRIES TAB */}
        {activeTab === 'INQUIRIES' && (
          <div className="space-y-6 animate-fadeIn">
            <h3 className="font-serif text-xl sm:text-2xl uppercase">Customer Inquiries ({inquiries.length})</h3>
            <p className="text-xs text-[#8D857D] break-words">Notifications automatically route to: <strong className="break-all">{APP_CONFIG.adminInquiryEmail}</strong></p>

            <div className="space-y-4">
              {inquiries.map((inq) => (
                <div key={inq.id} className="bg-[#FAF7F2] border border-[#16151A]/10 p-4 sm:p-6 space-y-3 text-xs min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#16151A]/10 pb-3 gap-2">
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] text-[#8D857D] block">{inq.referenceNumber}</span>
                      <span className="font-semibold text-sm">{inq.name}</span>
                      <span className="text-[#8D857D] ml-0 sm:ml-2 block sm:inline break-all">({inq.email})</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 sm:gap-3 shrink-0">
                      <span className="bg-[#16151A] text-white text-[9px] px-2 py-0.5 uppercase font-mono">
                        {inq.category}
                      </span>
                      <select
                        value={inq.status}
                        onChange={(e: any) => updateInquiryStatus(inq.id, e.target.value)}
                        className="bg-white border border-[#16151A]/20 p-1.5 uppercase text-xs"
                      >
                        <option value="NEW">NEW</option>
                        <option value="IN_PROGRESS">IN PROGRESS</option>
                        <option value="RESOLVED">RESOLVED</option>
                      </select>
                    </div>
                  </div>

                  <p className="font-semibold text-[#16151A] break-words">Subject: {inq.subject}</p>
                  <p className="text-[#3A3733] bg-white p-3 border border-[#16151A]/10 leading-relaxed break-words">
                    {inq.message}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 5. APPOINTMENTS TAB */}
        {activeTab === 'APPOINTMENTS' && (
          <div className="space-y-6 animate-fadeIn">
            <h3 className="font-serif text-xl sm:text-2xl uppercase">Private Salon Appointments ({appointments.length})</h3>

            <div className="space-y-4">
              {appointments.map((apt) => (
                <div key={apt.id} className="bg-[#FAF7F2] border border-[#16151A]/10 p-4 sm:p-6 space-y-3 text-xs min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#16151A]/10 pb-3 gap-2">
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] text-[#8D857D] block">{apt.referenceNumber}</span>
                      <span className="font-semibold text-sm">{apt.fullName}</span>
                      <span className="text-[#8D857D] ml-0 sm:ml-2 block sm:inline break-all">{apt.email} • {apt.phone}</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 shrink-0">
                      <select
                        value={apt.status}
                        onChange={(e: any) => updateAppointmentStatus(apt.id, e.target.value)}
                        className="bg-white border border-[#16151A]/20 p-1.5 uppercase text-xs font-semibold"
                      >
                        <option value="PENDING">PENDING</option>
                        <option value="CONFIRMED">CONFIRMED</option>
                        <option value="COMPLETED">COMPLETED</option>
                        <option value="CANCELLED">CANCELLED</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 bg-white p-3 border border-[#16151A]/10">
                    <div className="min-w-0">
                      <span className="text-[10px] text-[#8D857D] uppercase block">Type</span>
                      <span className="font-medium break-words">{apt.appointmentType}</span>
                    </div>
                    <div className="min-w-0">
                      <span className="text-[10px] text-[#8D857D] uppercase block">Date &amp; Time</span>
                      <span className="font-medium tabular-nums">{apt.preferredDate} ({apt.preferredTime})</span>
                    </div>
                    <div className="min-w-0">
                      <span className="text-[10px] text-[#8D857D] uppercase block">Location</span>
                      <span className="font-medium break-words">{apt.location}</span>
                    </div>
                  </div>

                  {apt.notes && (
                    <p className="text-[#8D857D] italic break-words">Client Notes: &ldquo;{apt.notes}&rdquo;</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 6. JOURNAL TAB */}
        {activeTab === 'JOURNAL' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-serif text-xl sm:text-2xl uppercase">Editorial Journal Stories</h3>
                <p className="text-xs text-[#8D857D]">Manage magazine articles and atelier insights</p>
              </div>
            </div>

            <div className="space-y-4">
              {journalPosts.map((post) => (
                <div key={post.id} className="bg-[#FAF7F2] border border-[#16151A]/10 p-4 sm:p-6 flex flex-col sm:flex-row gap-4 sm:items-center justify-between min-w-0">
                  <div className="flex gap-3 sm:gap-4 items-center min-w-0">
                    <img src={post.heroImage} alt={post.title} className="w-16 h-12 object-cover shrink-0" />
                    <div className="min-w-0">
                      <span className="text-[10px] uppercase font-bold text-[#542C3A] block">{post.category}</span>
                      <h4 className="font-serif text-base font-semibold leading-snug">{post.title}</h4>
                      <p className="text-xs text-[#8D857D] line-clamp-1">{post.excerpt}</p>
                    </div>
                  </div>
                  <span className="bg-[#16151A] text-white text-[9px] px-2 py-0.5 uppercase self-start sm:self-auto shrink-0">
                    {post.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 7. INTEGRATIONS & ENVIRONMENT TAB */}
        {activeTab === 'INTEGRATIONS' && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <h3 className="font-serif text-xl sm:text-2xl uppercase">Environment &amp; Cloud Integrations</h3>
              <p className="text-xs text-[#8D857D]">Live status and credentials configured for the Maison architecture</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {/* Variable Card 1: Admin & Notification Routing */}
              <div className="bg-[#FAF7F2] border border-[#16151A]/10 p-4 sm:p-6 space-y-4 min-w-0">
                <div className="flex items-center gap-2 text-sm font-semibold uppercase">
                  <Mail className="w-4 h-4 text-[#542C3A] shrink-0" />
                  <span>Administrative Communications</span>
                </div>
                <div className="space-y-3 text-xs">
                  <div className="min-w-0">
                    <span className="text-[#8D857D] uppercase text-[10px] block font-mono">ADMIN_INQUIRY_EMAIL</span>
                    <span className="font-mono bg-white px-2.5 py-1.5 border border-[#16151A]/10 block mt-1 font-semibold text-[#542C3A] break-all">
                      {APP_CONFIG.adminInquiryEmail}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-[#8D857D] uppercase text-[10px] block font-mono">EMAIL_FROM</span>
                    <span className="font-mono bg-white px-2.5 py-1.5 border border-[#16151A]/10 block mt-1 break-all">
                      {APP_CONFIG.emailFrom}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-[#8D857D] uppercase text-[10px] block font-mono">EMAIL_PROVIDER_API_KEY</span>
                    <span className="font-mono bg-white px-2.5 py-1.5 border border-[#16151A]/10 flex flex-wrap items-center justify-between gap-2 mt-1">
                      <span className="break-all min-w-0">{APP_CONFIG.emailProviderApiKey ? '••••••••••••••••••••' : '(Using simulated zero-cost delivery)'}</span>
                      <span className={`text-[10px] px-2 py-0.5 uppercase shrink-0 ${isEmailProviderConfigured() ? 'bg-emerald-100 text-emerald-800' : 'bg-[#16151A]/5 text-[#8D857D]'}`}>
                        {isEmailProviderConfigured() ? 'Active' : 'Sandbox'}
                      </span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Variable Card 2: Supabase Storage & Auth */}
              <div className="bg-[#FAF7F2] border border-[#16151A]/10 p-4 sm:p-6 space-y-4 min-w-0">
                <div className="flex items-center gap-2 text-sm font-semibold uppercase">
                  <Database className="w-4 h-4 text-[#B89A62] shrink-0" />
                  <span>Supabase Cloud Database</span>
                </div>
                <div className="space-y-3 text-xs">
                  <div className="min-w-0">
                    <span className="text-[#8D857D] uppercase text-[10px] block font-mono">NEXT_PUBLIC_SUPABASE_URL</span>
                    <span className="font-mono bg-white px-2.5 py-1.5 border border-[#16151A]/10 block mt-1 break-all">
                      {APP_CONFIG.supabaseUrl || '(Using zero-cost browser storage / mock)'}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-[#8D857D] uppercase text-[10px] block font-mono">NEXT_PUBLIC_SUPABASE_ANON_KEY</span>
                    <span className="font-mono bg-white px-2.5 py-1.5 border border-[#16151A]/10 flex flex-wrap items-center justify-between gap-2 mt-1">
                      <span className="break-all min-w-0">{APP_CONFIG.supabaseAnonKey ? '••••••••••••••••••••' : '(Default memory state)'}</span>
                      <span className={`text-[10px] px-2 py-0.5 uppercase shrink-0 ${isSupabaseConfigured() ? 'bg-emerald-100 text-emerald-800' : 'bg-[#16151A]/5 text-[#8D857D]'}`}>
                        {isSupabaseConfigured() ? 'Connected' : 'Local Fallback'}
                      </span>
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-[#8D857D] uppercase text-[10px] block font-mono">SUPABASE_SERVICE_ROLE_KEY</span>
                    <span className="font-mono bg-white px-2.5 py-1.5 border border-[#16151A]/10 block mt-1 break-words">
                      {APP_CONFIG.supabaseServiceRoleKey ? '•••••••••••••••••••• (Configured Server-Side)' : '(Not provisioned)'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Variable Card 3: Execution Mode & URLs */}
              <div className="bg-[#FAF7F2] border border-[#16151A]/10 p-4 sm:p-6 space-y-4 md:col-span-2 min-w-0">
                <div className="flex items-center gap-2 text-sm font-semibold uppercase">
                  <Globe className="w-4 h-4 text-[#16151A] shrink-0" />
                  <span>Deployment &amp; Operational Mode</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="min-w-0">
                    <span className="text-[#8D857D] uppercase text-[10px] block font-mono">DEMO_MODE</span>
                    <div className="font-mono bg-white px-3 py-2 border border-[#16151A]/10 flex flex-wrap items-center justify-between gap-2 mt-1">
                      <span className="break-words min-w-0">{APP_CONFIG.isDemoMode ? 'true (Zero-Cost Client Demonstration)' : 'false (Live Production)'}</span>
                      <span className="bg-[#542C3A] text-white text-[10px] px-2 py-0.5 uppercase shrink-0">
                        {APP_CONFIG.isDemoMode ? 'DEMO' : 'LIVE'}
                      </span>
                    </div>
                  </div>
                  <div className="min-w-0">
                    <span className="text-[#8D857D] uppercase text-[10px] block font-mono">NEXT_PUBLIC_SITE_URL</span>
                    <div className="font-mono bg-white px-3 py-2 border border-[#16151A]/10 mt-1 break-all">
                      {APP_CONFIG.siteUrl}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Product Create/Edit Modal */}
        {isProductModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
            <div className="bg-[#F6F1EA] w-full max-w-2xl max-h-[90dvh] overflow-y-auto p-4 sm:p-8 border border-[#16151A]/20 shadow-2xl animate-fadeIn">
              <div className="flex justify-between items-center gap-3 border-b border-[#16151A]/10 pb-4 mb-6">
                <h3 className="font-serif text-xl sm:text-2xl uppercase">
                  {editingProduct ? 'Edit Silhouette Creation' : 'Add New Couture Piece'}
                </h3>
                <button
                  onClick={() => setIsProductModalOpen(false)}
                  className="p-2 -mr-2 hover:bg-black/5 shrink-0"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveProduct} className="space-y-4 text-xs">
                <div>
                  <label className="block uppercase tracking-wider font-semibold mb-1">Creation Name *</label>
                  <input
                    type="text"
                    required
                    value={productForm.name}
                    onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                    className="w-full bg-white border border-[#16151A]/20 p-2.5 focus:outline-hidden focus:border-[#542C3A]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block uppercase tracking-wider font-semibold mb-1">Category</label>
                    <select
                      value={productForm.category}
                      onChange={(e: any) => setProductForm({ ...productForm, category: e.target.value })}
                      className="w-full bg-white border border-[#16151A]/20 p-2.5"
                    >
                      <option value="EVENING WEAR">EVENING WEAR</option>
                      <option value="DRESSES">DRESSES</option>
                      <option value="READY TO WEAR">READY TO WEAR</option>
                      <option value="SIGNATURE PIECES">SIGNATURE PIECES</option>
                      <option value="NEW ARRIVALS">NEW ARRIVALS</option>
                      <option value="ACCESSORIES">ACCESSORIES</option>
                    </select>
                  </div>
                  <div>
                    <label className="block uppercase tracking-wider font-semibold mb-1">Price ($ USD) *</label>
                    <input
                      type="number"
                      required
                      value={productForm.price}
                      onChange={(e) => setProductForm({ ...productForm, price: Number(e.target.value) })}
                      className="w-full bg-white border border-[#16151A]/20 p-2.5 tabular-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block uppercase tracking-wider font-semibold mb-1">Inventory Stock</label>
                    <input
                      type="number"
                      value={productForm.inventory}
                      onChange={(e) => setProductForm({ ...productForm, inventory: Number(e.target.value) })}
                      className="w-full bg-white border border-[#16151A]/20 p-2.5 tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block uppercase tracking-wider font-semibold mb-1">Status</label>
                    <select
                      value={productForm.status}
                      onChange={(e: any) => setProductForm({ ...productForm, status: e.target.value })}
                      className="w-full bg-white border border-[#16151A]/20 p-2.5"
                    >
                      <option value="ACTIVE">ACTIVE</option>
                      <option value="DRAFT">DRAFT</option>
                      <option value="ARCHIVED">ARCHIVED</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block uppercase tracking-wider font-semibold mb-1">Tagline</label>
                  <input
                    type="text"
                    value={productForm.tagline}
                    onChange={(e) => setProductForm({ ...productForm, tagline: e.target.value })}
                    className="w-full bg-white border border-[#16151A]/20 p-2.5"
                  />
                </div>

                <div>
                  <label className="block uppercase tracking-wider font-semibold mb-1">Description</label>
                  <textarea
                    rows={3}
                    value={productForm.description}
                    onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                    className="w-full bg-white border border-[#16151A]/20 p-2.5"
                  />
                </div>

                <div className="flex flex-wrap gap-4 pt-2">
                  <label className="flex items-center gap-2 font-medium">
                    <input
                      type="checkbox"
                      checked={productForm.featured}
                      onChange={(e) => setProductForm({ ...productForm, featured: e.target.checked })}
                      className="accent-[#542C3A]"
                    />
                    <span>Featured on Homepage</span>
                  </label>
                  <label className="flex items-center gap-2 font-medium">
                    <input
                      type="checkbox"
                      checked={productForm.isNewArrival}
                      onChange={(e) => setProductForm({ ...productForm, isNewArrival: e.target.checked })}
                      className="accent-[#542C3A]"
                    />
                    <span>Mark as New Arrival</span>
                  </label>
                </div>

                <div className="pt-4 flex flex-col-reverse min-[380px]:flex-row justify-end gap-2 sm:gap-3 border-t border-[#16151A]/10">
                  <button
                    type="button"
                    onClick={() => setIsProductModalOpen(false)}
                    className="px-4 py-2.5 text-xs uppercase border border-[#16151A]/15 min-[380px]:border-0"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-[#542C3A] text-[#F6F1EA] text-xs uppercase tracking-widest hover:bg-[#16151A]"
                  >
                    Save Creation
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
