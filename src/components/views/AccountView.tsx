import React, { useState } from 'react';
import { useMaison } from '../../lib/stateStore';
import { User, Package, Heart, LogOut, MapPin, Sparkles, CheckCircle2, Clock } from 'lucide-react';
import { ProductCard } from '../common/ProductCard';

export const AccountView: React.FC = () => {
  const { user, loginUser, logoutUser, registerUser, orders, wishlist, navigate } = useMaison();

  const [activeTab, setActiveTab] = useState<'ORDERS' | 'WISHLIST' | 'PROFILE' | 'ADDRESSES'>('ORDERS');
  const [authMode, setAuthMode] = useState<'LOGIN' | 'REGISTER'>('LOGIN');

  const [loginEmail, setLoginEmail] = useState('jacqueline.moreau@luxury.com');
  const [loginPass, setLoginPass] = useState('••••••••');
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPass, setRegPass] = useState('');

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await loginUser(loginEmail, loginPass);
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName || !regEmail) return;
    await registerUser(regName, regEmail, regPass);
  };

  return (
    <div id="customer-account-page" className="pt-24 sm:pt-32 lg:pt-36 pb-16 sm:pb-24 bg-[#F6F1EA] text-[#16151A] min-h-screen">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="border-b border-[#16151A]/10 pb-6 sm:pb-8 mb-8 sm:mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="min-w-0">
            <span className="text-[10px] tracking-[0.35em] uppercase text-[#B89A62] font-semibold block mb-2">
              Client Privileges
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-normal uppercase tracking-wider break-words">
              {user ? `Maison Salon · ${user.name}` : 'Client Authentication'}
            </h1>
            <p className="text-xs text-[#8D857D] uppercase tracking-widest mt-1">
              {user ? `VIP Member since ${user.createdAt.slice(0, 4)} · ${orders.length} Orders` : 'Sign in to access your curated orders and bespoke measurements'}
            </p>
          </div>

          {user && (
            <button
              onClick={logoutUser}
              className="text-xs uppercase tracking-widest text-[#8D857D] hover:text-[#542C3A] flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          )}
        </div>

        {!user ? (
          /* Authentication Screen (Login / Register) */
          <div className="max-w-md mx-auto bg-[#FAF7F2] p-8 border border-[#16151A]/10 shadow-xs space-y-6">
            <div className="flex border-b border-[#16151A]/10 text-xs font-semibold uppercase tracking-widest">
              <button
                onClick={() => setAuthMode('LOGIN')}
                className={`flex-1 py-3 text-center border-b-2 -mb-px transition-colors ${
                  authMode === 'LOGIN' ? 'border-[#542C3A] text-[#542C3A]' : 'border-transparent text-[#8D857D]'
                }`}
              >
                Sign In
              </button>
              <button
                onClick={() => setAuthMode('REGISTER')}
                className={`flex-1 py-3 text-center border-b-2 -mb-px transition-colors ${
                  authMode === 'REGISTER' ? 'border-[#542C3A] text-[#542C3A]' : 'border-transparent text-[#8D857D]'
                }`}
              >
                Create Account
              </button>
            </div>

            {authMode === 'LOGIN' ? (
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    className="w-full bg-white border border-[#16151A]/20 p-3 text-xs focus:outline-hidden focus:border-[#542C3A]"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold mb-1">
                    Password
                  </label>
                  <input
                    type="password"
                    required
                    value={loginPass}
                    onChange={(e) => setLoginPass(e.target.value)}
                    className="w-full bg-white border border-[#16151A]/20 p-3 text-xs focus:outline-hidden focus:border-[#542C3A]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#542C3A] text-[#F6F1EA] text-xs font-medium tracking-[0.2em] uppercase hover:bg-[#16151A] transition-colors"
                >
                  SIGN IN TO ACCOUNT
                </button>
              </form>
            ) : (
              <form onSubmit={handleRegisterSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Jacqueline Moreau"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    className="w-full bg-white border border-[#16151A]/20 p-3 text-xs focus:outline-hidden focus:border-[#542C3A]"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="client@luxury.com"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    className="w-full bg-white border border-[#16151A]/20 p-3 text-xs focus:outline-hidden focus:border-[#542C3A]"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold mb-1">
                    Create Password
                  </label>
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={regPass}
                    onChange={(e) => setRegPass(e.target.value)}
                    className="w-full bg-white border border-[#16151A]/20 p-3 text-xs focus:outline-hidden focus:border-[#542C3A]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#542C3A] text-[#F6F1EA] text-xs font-medium tracking-[0.2em] uppercase hover:bg-[#16151A] transition-colors"
                >
                  CREATE MAISON ACCOUNT
                </button>
              </form>
            )}

            <div className="pt-2 text-center text-xs text-[#8D857D]">
              <span>Zero-cost guest sandbox • Instant simulated authentication</span>
            </div>
          </div>
        ) : (
          /* Logged In Dashboard with Tabs */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Sidebar Navigation (horizontal scroll bar on mobile/tablet) */}
            <aside className="lg:col-span-3 lg:sticky lg:top-28 bg-[#FAF7F2] p-2 sm:p-3 lg:p-6 border border-[#16151A]/10 flex lg:flex-col gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar text-xs font-medium uppercase tracking-wider">
              <button
                onClick={() => setActiveTab('ORDERS')}
                className={`p-3 text-left flex items-center justify-between transition-colors whitespace-nowrap shrink-0 lg:w-full ${
                  activeTab === 'ORDERS' ? 'bg-[#16151A] text-[#F6F1EA] font-semibold' : 'text-[#8D857D] hover:text-[#16151A]'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Package className="w-4 h-4 shrink-0" />
                  <span>Orders ({orders.length})</span>
                </div>
              </button>

              <button
                onClick={() => setActiveTab('WISHLIST')}
                className={`p-3 text-left flex items-center justify-between transition-colors whitespace-nowrap shrink-0 lg:w-full ${
                  activeTab === 'WISHLIST' ? 'bg-[#16151A] text-[#F6F1EA] font-semibold' : 'text-[#8D857D] hover:text-[#16151A]'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Heart className="w-4 h-4 shrink-0" />
                  <span>Wishlist ({wishlist.length})</span>
                </div>
              </button>

              <button
                onClick={() => setActiveTab('PROFILE')}
                className={`p-3 text-left flex items-center justify-between transition-colors whitespace-nowrap shrink-0 lg:w-full ${
                  activeTab === 'PROFILE' ? 'bg-[#16151A] text-[#F6F1EA] font-semibold' : 'text-[#8D857D] hover:text-[#16151A]'
                }`}
              >
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 shrink-0" />
                  <span>Profile &amp; Measurements</span>
                </div>
              </button>
            </aside>

            {/* Main Content Area */}
            <div className="lg:col-span-9 bg-[#FAF7F2] p-4 sm:p-6 lg:p-8 border border-[#16151A]/10 min-w-0">
              {/* ORDERS TAB */}
              {activeTab === 'ORDERS' && (
                <div className="space-y-6">
                  <h3 className="font-serif text-2xl uppercase border-b border-[#16151A]/10 pb-4">
                    Order History ({orders.length})
                  </h3>

                  {orders.length === 0 ? (
                    <div className="py-12 text-center text-[#8D857D]">
                      <p className="font-serif text-xl italic">No orders placed yet.</p>
                      <button
                        onClick={() => navigate('/shop')}
                        className="mt-4 px-6 py-2.5 bg-[#16151A] text-[#F6F1EA] text-xs uppercase tracking-wider"
                      >
                        Explore Collections
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {orders.map((order) => (
                        <div key={order.id} className="bg-white border border-[#16151A]/10 p-4 sm:p-6 space-y-4">
                          <div className="grid grid-cols-2 sm:flex sm:flex-row sm:items-center justify-between border-b border-[#16151A]/10 pb-4 gap-3 text-xs">
                            <div className="min-w-0">
                              <span className="text-[10px] text-[#8D857D] uppercase block">Order Reference</span>
                              <span className="font-mono font-bold text-[#542C3A] text-sm break-all">{order.orderNumber}</span>
                            </div>
                            <div>
                              <span className="text-[10px] text-[#8D857D] uppercase block">Date</span>
                              <span className="tabular-nums">{new Date(order.createdAt).toLocaleDateString()}</span>
                            </div>
                            <div>
                              <span className="text-[10px] text-[#8D857D] uppercase block">Status</span>
                              <span className="inline-block bg-[#16151A] text-[#F6F1EA] text-[10px] px-2 py-0.5 uppercase tracking-wider mt-0.5">
                                {order.status}
                              </span>
                            </div>
                            <div className="sm:text-right">
                              <span className="text-[10px] text-[#8D857D] uppercase block">Total</span>
                              <span className="font-serif text-base font-semibold tabular-nums">${order.total.toLocaleString()}</span>
                            </div>
                          </div>

                          {/* Items */}
                          <div className="divide-y divide-[#16151A]/10 text-xs">
                            {order.items.map((it) => (
                              <div key={it.id} className="py-3 flex items-center justify-between gap-3">
                                <div className="flex items-center gap-3 min-w-0">
                                  <img src={it.image} alt={it.productName} className="w-12 h-16 object-cover bg-neutral-200 shrink-0" />
                                  <div className="min-w-0">
                                    <p className="font-serif text-sm font-medium break-words">{it.productName}</p>
                                    <p className="text-[#8D857D]">Size: {it.size} · Color: {it.color} · Qty: {it.quantity}</p>
                                  </div>
                                </div>
                                <span className="font-semibold shrink-0 tabular-nums">${(it.price * it.quantity).toLocaleString()}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* WISHLIST TAB */}
              {activeTab === 'WISHLIST' && (
                <div className="space-y-6">
                  <h3 className="font-serif text-2xl uppercase border-b border-[#16151A]/10 pb-4">
                    Saved Creations ({wishlist.length})
                  </h3>
                  {wishlist.length === 0 ? (
                    <div className="py-12 text-center text-[#8D857D]">
                      <p className="font-serif text-xl italic">No wishlist pieces saved.</p>
                      <button
                        onClick={() => navigate('/shop')}
                        className="mt-4 px-6 py-2.5 bg-[#16151A] text-[#F6F1EA] text-xs uppercase tracking-wider"
                      >
                        Browse Shop
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 min-[420px]:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                      {wishlist.map((p) => (
                        <ProductCard key={p.id} product={p} />
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* PROFILE TAB */}
              {activeTab === 'PROFILE' && (
                <div className="space-y-6">
                  <h3 className="font-serif text-2xl uppercase border-b border-[#16151A]/10 pb-4">
                    Profile & Tailoring Measurements
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
                    <div className="space-y-1">
                      <span className="text-[#8D857D] uppercase tracking-wider block">Full Name</span>
                      <p className="text-sm font-semibold">{user.name}</p>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[#8D857D] uppercase tracking-wider block">Email Address</span>
                      <p className="text-sm font-semibold">{user.email}</p>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[#8D857D] uppercase tracking-wider block">Membership Tier</span>
                      <p className="text-sm font-semibold text-[#542C3A]">Maison VIP Patron</p>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[#8D857D] uppercase tracking-wider block">Default Fitting Size</span>
                      <p className="text-sm font-semibold">FR 36 / US 4 (Small)</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
