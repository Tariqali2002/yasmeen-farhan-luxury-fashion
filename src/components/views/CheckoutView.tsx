import React, { useState } from 'react';
import { useMaison } from '../../lib/stateStore';
import { ShieldCheck, Lock, CheckCircle2, ArrowRight, ArrowLeft, CreditCard, Sparkles, Truck } from 'lucide-react';
import { Order } from '../../types';

export const CheckoutView: React.FC = () => {
  const { cart, createOrder, navigate, user, showToast } = useMaison();

  const [formData, setFormData] = useState({
    email: user?.email || '',
    firstName: user?.name?.split(' ')[0] || '',
    lastName: user?.name?.split(' ')[1] || '',
    address: '',
    apartment: '',
    city: 'Paris',
    postalCode: '75001',
    country: 'France',
    phone: '',
    shippingMethod: 'EXPRESS_WHITE_GLOVE',
    paymentMethod: 'CREDIT_CARD',
    cardNumber: '•••• •••• •••• 4242',
    cardExpiry: '12/28',
    cardCvc: '888',
    cardName: 'Jacqueline Moreau'
  });

  const [isProcessing, setIsProcessing] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);

  if (cart.items.length === 0 && !completedOrder) {
    return (
      <div className="pt-36 pb-24 text-center px-4 bg-[#F6F1EA] min-h-screen">
        <h2 className="font-serif text-3xl">Your Shopping Bag is Empty</h2>
        <button
          onClick={() => navigate('/shop')}
          className="mt-6 px-8 py-3 bg-[#16151A] text-[#F6F1EA] text-xs uppercase tracking-widest"
        >
          EXPLORE CATALOG
        </button>
      </div>
    );
  }

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.firstName || !formData.lastName || !formData.address) {
      showToast('Missing details', 'Please complete all required shipping fields.', 'error');
      return;
    }

    setIsProcessing(true);
    try {
      const order = await createOrder({
        customerName: `${formData.firstName} ${formData.lastName}`,
        customerEmail: formData.email,
        shippingAddress: {
          line1: formData.address,
          line2: formData.apartment,
          city: formData.city,
          postalCode: formData.postalCode,
          country: formData.country
        },
        paymentMethod: formData.paymentMethod
      });
      setCompletedOrder(order);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div id="checkout-page" className="pt-24 sm:pt-32 lg:pt-36 pb-16 sm:pb-24 bg-[#F6F1EA] text-[#16151A] min-h-screen">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="border-b border-[#16151A]/10 pb-6 mb-8 sm:mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] tracking-[0.35em] uppercase text-[#B89A62] font-semibold block mb-1">
              Secure Encrypted Checkout
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-normal uppercase tracking-wider">
              {completedOrder ? 'Order Confirmation' : 'Checkout & Delivery'}
            </h1>
          </div>
          <div className="flex items-center gap-2 text-xs text-[#8D857D]">
            <Lock className="w-4 h-4 text-[#542C3A] shrink-0" />
            <span>256-Bit SSL Encrypted Protocol</span>
          </div>
        </div>

        {completedOrder ? (
          /* Order Confirmation View */
          <div className="bg-[#FAF7F2] p-5 sm:p-10 lg:p-14 border border-[#16151A]/10 text-center space-y-6 sm:space-y-8 animate-fadeIn max-w-3xl mx-auto shadow-xs">
            <div className="w-16 h-16 bg-[#542C3A] text-[#F6F1EA] rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8 text-[#B89A62]" />
            </div>

            <div>
              <span className="text-[10px] tracking-[0.3em] uppercase text-[#B89A62] font-semibold block mb-1">
                Order Completed Successfully
              </span>
              <h2 className="font-serif text-2xl sm:text-4xl uppercase break-words">
                Thank You, {completedOrder.customerName}
              </h2>
            </div>

            <div className="bg-white p-4 sm:p-5 border border-[#16151A]/10 max-w-md mx-auto text-xs space-y-2">
              <span className="text-[#8D857D] uppercase tracking-wider block">Order Reference Number:</span>
              <p className="font-mono text-lg sm:text-xl font-bold text-[#542C3A] break-all">{completedOrder.orderNumber}</p>
              <p className="text-[#8D857D] text-[11px] pt-1 break-words">
                Order dispatch confirmation sent to <strong className="break-all">{completedOrder.customerEmail}</strong> and Maison operations desk (<strong className="break-all">ta5877286@gmail.com</strong>).
              </p>
            </div>

            {/* Order Items Summary */}
            <div className="text-left border-t border-[#16151A]/10 pt-6 space-y-4">
              <span className="text-xs uppercase tracking-widest font-semibold text-[#16151A] block">
                Purchased Creations ({completedOrder.items.length})
              </span>
              <div className="divide-y divide-[#16151A]/10 text-xs">
                {completedOrder.items.map((item) => (
                  <div key={item.id} className="py-3 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <img src={item.image} alt={item.productName} className="w-12 h-16 object-cover bg-neutral-200" />
                      <div>
                        <p className="font-serif text-sm font-medium">{item.productName}</p>
                        <p className="text-[#8D857D] text-[11px]">Size: {item.size} • Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <span className="font-semibold">${(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-[#16151A]/10 pt-3 flex justify-between text-sm font-serif font-bold">
                <span>Total Paid:</span>
                <span>${completedOrder.total.toLocaleString()}</span>
              </div>
            </div>

            <div className="pt-6 flex flex-col sm:flex-row justify-center gap-4">
              <button
                onClick={() => navigate('/account')}
                className="px-8 py-3.5 bg-[#542C3A] text-[#F6F1EA] text-xs uppercase tracking-widest hover:bg-[#16151A] transition-colors"
              >
                VIEW YOUR ORDERS
              </button>
              <button
                onClick={() => navigate('/shop')}
                className="px-8 py-3.5 border border-[#16151A]/20 text-[#16151A] text-xs uppercase tracking-widest hover:border-[#16151A]"
              >
                CONTINUE SHOPPING
              </button>
            </div>
          </div>
        ) : (
          /* Checkout Form & Order Summary */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Form Column */}
            <form onSubmit={handleSubmitOrder} className="lg:col-span-7 space-y-6 sm:space-y-8 min-w-0">
              {/* 1. Contact Information */}
              <div className="bg-[#FAF7F2] p-5 sm:p-8 border border-[#16151A]/10 space-y-4">
                <span className="text-[10px] tracking-[0.25em] uppercase text-[#B89A62] font-semibold block">
                  STEP 01
                </span>
                <h3 className="font-serif text-xl uppercase">Contact Information</h3>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="client@luxury.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-white border border-[#16151A]/20 p-3 text-xs focus:outline-hidden focus:border-[#542C3A]"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold mb-1">
                    Telephone (for Courier White-Glove Dispatch)
                  </label>
                  <input
                    type="tel"
                    placeholder="+33 1 42 68 00 00"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-white border border-[#16151A]/20 p-3 text-xs focus:outline-hidden focus:border-[#542C3A]"
                  />
                </div>
              </div>

              {/* 2. Shipping Address */}
              <div className="bg-[#FAF7F2] p-6 sm:p-8 border border-[#16151A]/10 space-y-4">
                <span className="text-[10px] tracking-[0.25em] uppercase text-[#B89A62] font-semibold block">
                  STEP 02
                </span>
                <h3 className="font-serif text-xl uppercase">Delivery Destination</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold mb-1">
                      First Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Jacqueline"
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      className="w-full bg-white border border-[#16151A]/20 p-3 text-xs focus:outline-hidden focus:border-[#542C3A]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold mb-1">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Moreau"
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      className="w-full bg-white border border-[#16151A]/20 p-3 text-xs focus:outline-hidden focus:border-[#542C3A]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold mb-1">
                    Street Address *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="14 Place Vendôme"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full bg-white border border-[#16151A]/20 p-3 text-xs focus:outline-hidden focus:border-[#542C3A]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold mb-1">
                      City *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Paris"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full bg-white border border-[#16151A]/20 p-3 text-xs focus:outline-hidden focus:border-[#542C3A]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold mb-1">
                      Postal Code *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="75001"
                      value={formData.postalCode}
                      onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                      className="w-full bg-white border border-[#16151A]/20 p-3 text-xs focus:outline-hidden focus:border-[#542C3A]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold mb-1">
                      Country *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="France"
                      value={formData.country}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                      className="w-full bg-white border border-[#16151A]/20 p-3 text-xs focus:outline-hidden focus:border-[#542C3A]"
                    />
                  </div>
                </div>
              </div>

              {/* 3. Demo Payment Simulation */}
              <div className="bg-[#FAF7F2] p-5 sm:p-8 border border-[#16151A]/10 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] tracking-[0.25em] uppercase text-[#B89A62] font-semibold block">
                      Step 03
                    </span>
                    <h3 className="font-serif text-xl uppercase">Payment Simulation</h3>
                  </div>
                  <span className="text-[10px] uppercase font-mono bg-[#542C3A] text-white px-2 py-1 whitespace-nowrap">
                    Zero-Cost Demo
                  </span>
                </div>

                <p className="text-xs text-[#8D857D] font-light">
                  This e-commerce platform is running in free open-source demo mode. Simulated test transactions require no real funds and create full local order records.
                </p>

                <div className="space-y-3 pt-2">
                  <div className="p-4 bg-white border border-[#542C3A] space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <CreditCard className="w-4 h-4 text-[#542C3A] shrink-0" />
                        <span className="text-xs uppercase font-semibold">Simulated Luxury Black Card</span>
                      </div>
                      <span className="text-xs text-emerald-700 font-medium whitespace-nowrap">Valid Sandbox</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div>
                        <span className="text-[10px] text-[#8D857D] uppercase">Card Number</span>
                        <input
                          type="text"
                          readOnly
                          value={formData.cardNumber}
                          className="w-full bg-neutral-100 p-2 font-mono"
                        />
                      </div>
                      <div>
                        <span className="text-[10px] text-[#8D857D] uppercase">Cardholder</span>
                        <input
                          type="text"
                          readOnly
                          value={formData.cardName}
                          className="w-full bg-neutral-100 p-2 font-mono"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={isProcessing}
                className="w-full py-4 px-4 bg-[#542C3A] text-[#F6F1EA] text-xs font-medium tracking-[0.18em] sm:tracking-[0.25em] uppercase hover:bg-[#16151A] transition-colors flex items-center justify-center gap-2 shadow-lg"
              >
                {isProcessing ? (
                  <span>Authenticating Transaction...</span>
                ) : (
                  <>
                    <Lock className="w-4 h-4 text-[#B89A62] shrink-0" />
                    <span className="tabular-nums">Place Order (${cart.total.toLocaleString()})</span>
                  </>
                )}
              </button>
            </form>

            {/* Right Summary Column */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 bg-[#FAF7F2] p-5 sm:p-8 border border-[#16151A]/10 space-y-6 min-w-0">
              <h3 className="font-serif text-2xl uppercase border-b border-[#16151A]/10 pb-4">
                Bag Summary ({cart.items.length})
              </h3>

              {/* Items List */}
              <div className="divide-y divide-[#16151A]/10 max-h-80 overflow-y-auto">
                {cart.items.map((item) => (
                  <div key={item.id} className="py-3 flex gap-3 items-center">
                    <img src={item.image} alt={item.productName} className="w-14 h-18 object-cover shrink-0" />
                    <div className="flex-1 text-xs">
                      <h5 className="font-serif text-sm font-semibold">{item.productName}</h5>
                      <p className="text-[#8D857D]">Size: {item.size} • Color: {item.color}</p>
                      <p className="text-[#8D857D]">Qty: {item.quantity}</p>
                    </div>
                    <span className="text-xs font-semibold">
                      ${(item.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>

              {/* Cost Rows */}
              <div className="space-y-2 text-xs text-[#8D857D] border-t border-[#16151A]/10 pt-4">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-[#16151A] font-medium">${cart.subtotal.toLocaleString()}</span>
                </div>
                {cart.discountAmount > 0 && (
                  <div className="flex justify-between text-[#542C3A]">
                    <span>Privilege Discount</span>
                    <span>-${cart.discountAmount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>{cart.shipping === 0 ? 'Complimentary' : `$${cart.shipping}`}</span>
                </div>
                <div className="flex justify-between text-base font-serif font-bold text-[#16151A] pt-3 border-t border-[#16151A]/10">
                  <span>Total Amount</span>
                  <span>${cart.total.toLocaleString()}</span>
                </div>
              </div>

              <div className="bg-white p-4 border border-[#16151A]/10 text-xs text-[#8D857D] space-y-2">
                <div className="flex items-center gap-2 text-[#542C3A] font-semibold uppercase tracking-wider">
                  <Sparkles className="w-4 h-4 text-[#B89A62]" />
                  <span>White-Glove Guarantees</span>
                </div>
                <p>Insured courier shipping • Signature Maison Presentation Box • 14-day returns privilege</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
