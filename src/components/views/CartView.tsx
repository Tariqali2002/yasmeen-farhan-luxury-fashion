import React, { useState } from 'react';
import { useMaison } from '../../lib/stateStore';
import { Trash2, Plus, Minus, ArrowRight, ShieldCheck, Sparkles, Gift, ArrowLeft } from 'lucide-react';

export const CartView: React.FC = () => {
  const {
    cart,
    removeFromCart,
    updateCartQuantity,
    applyPromoCode,
    removePromoCode,
    navigate
  } = useMaison();

  const [promoInput, setPromoInput] = useState('');
  const [giftWrap, setGiftWrap] = useState(true);

  const freeShippingThreshold = 1500;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - cart.subtotal);
  const progressPct = Math.min(100, Math.round((cart.subtotal / freeShippingThreshold) * 100));

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    applyPromoCode(promoInput.trim());
    setPromoInput('');
  };

  return (
    <div id="full-cart-page" className="pt-24 sm:pt-32 lg:pt-36 pb-16 sm:pb-24 bg-[#F6F1EA] text-[#16151A] min-h-screen">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="border-b border-[#16151A]/10 pb-6 sm:pb-8 mb-8 sm:mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-[10px] tracking-[0.35em] uppercase text-[#B89A62] font-semibold block mb-2">
              Your Selections
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-normal uppercase tracking-wider">
              Shopping Bag
            </h1>
            <p className="text-xs text-[#8D857D] uppercase tracking-widest mt-1 tabular-nums">
              {cart.items.reduce((s, i) => s + i.quantity, 0)} {cart.items.length === 1 ? 'Piece' : 'Pieces'} in your bag
            </p>
          </div>

          <button
            onClick={() => navigate('/shop')}
            className="text-xs uppercase tracking-widest text-[#542C3A] hover:underline flex items-center gap-1.5 self-start sm:self-auto whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
            <span>Continue Shopping</span>
          </button>
        </div>

        {cart.items.length === 0 ? (
          <div className="bg-[#FAF7F2] p-10 sm:p-16 text-center border border-[#16151A]/10 space-y-6">
            <h3 className="font-serif text-2xl sm:text-3xl text-[#8D857D] italic">Your bag is currently empty.</h3>
            <p className="text-xs text-[#8D857D] max-w-sm mx-auto font-light">
              Explore our runway collections and newly arrived silk silhouettes.
            </p>
            <button
              onClick={() => navigate('/shop')}
              className="px-8 py-3.5 bg-[#16151A] text-[#F6F1EA] text-xs font-medium tracking-[0.25em] uppercase hover:bg-[#542C3A] transition-colors"
            >
              Explore Catalog
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Items Table */}
            <div className="lg:col-span-8 space-y-6 min-w-0">
              {/* Shipping Progress bar */}
              <div className="bg-[#FAF7F2] border border-[#16151A]/10 p-4">
                <div className="flex flex-wrap justify-between gap-2 text-[11px] sm:text-xs tracking-wider uppercase mb-2">
                  <span className="font-medium text-[#16151A]">
                    {remainingForFreeShipping === 0
                      ? 'Complimentary Express White-Glove Delivery Unlocked'
                      : `Add $${remainingForFreeShipping.toLocaleString()} for Complimentary Shipping`}
                  </span>
                  <span className="font-bold text-[#542C3A] tabular-nums">{progressPct}%</span>
                </div>
                <div className="w-full bg-[#16151A]/10 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-[#542C3A] h-full transition-all duration-500"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>

              {/* Items List */}
              <div className="bg-[#FAF7F2] border border-[#16151A]/10 divide-y divide-[#16151A]/10">
                {cart.items.map((item) => (
                  <div key={item.id} className="p-4 sm:p-6 flex flex-col sm:flex-row gap-4 sm:gap-6 items-stretch sm:items-center justify-between min-w-0">
                    <div className="flex gap-3 sm:gap-4 items-start sm:items-center min-w-0 flex-1">
                      <img
                        src={item.image}
                        alt={item.productName}
                        className="w-20 h-28 sm:w-24 sm:h-32 object-cover bg-neutral-200 shrink-0 cursor-pointer"
                        onClick={() => navigate(`/product/${item.productSlug}`)}
                      />
                      <div className="space-y-1.5 min-w-0 flex-1">
                        <span className="text-[10px] uppercase tracking-widest text-[#B89A62] block">
                          Atelier Creation
                        </span>
                        <h4
                          onClick={() => navigate(`/product/${item.productSlug}`)}
                          className="font-serif text-lg sm:text-xl font-medium cursor-pointer hover:text-[#542C3A] transition-colors break-words"
                        >
                          {item.productName}
                        </h4>
                        <div className="text-xs text-[#8D857D] flex flex-wrap items-center gap-x-2.5 gap-y-1">
                          <span>Size: <strong className="text-[#16151A]">{item.size}</strong></span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1">
                            Color: <strong className="text-[#16151A]">{item.color}</strong>
                            <span
                              className="w-2.5 h-2.5 rounded-full inline-block border border-black/20 shrink-0"
                              style={{ backgroundColor: item.colorHex }}
                            />
                          </span>
                        </div>
                        <p className="text-sm font-semibold text-[#16151A] pt-1 tabular-nums">
                          ${item.price.toLocaleString()}
                        </p>
                      </div>
                    </div>

                    {/* Quantity & Actions */}
                    <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-5 w-full sm:w-auto border-t sm:border-t-0 pt-3.5 sm:pt-0 border-[#16151A]/10 shrink-0">
                      <div className="flex items-center border border-[#16151A]/20 bg-white">
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                          className="p-2 min-w-[36px] min-h-[36px] flex items-center justify-center hover:bg-[#F6F1EA]"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-xs font-semibold tabular-nums">{item.quantity}</span>
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                          className="p-2 min-w-[36px] min-h-[36px] flex items-center justify-center hover:bg-[#F6F1EA]"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right min-w-[72px] tabular-nums">
                        <span className="text-base font-semibold">
                          ${(item.price * item.quantity).toLocaleString()}
                        </span>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-[#8D857D] hover:text-[#542C3A] p-2 min-w-[36px] min-h-[36px] flex items-center justify-center"
                        aria-label="Remove item from bag"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Signature Packaging Option */}
              <div className="bg-[#FAF7F2] border border-[#16151A]/10 p-6 flex items-start gap-4">
                <Gift className="w-5 h-5 text-[#B89A62] shrink-0 mt-0.5" />
                <div className="space-y-1 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-[#16151A] uppercase tracking-wider">
                      Signature Maison Gift Presentation (Complimentary)
                    </span>
                    <input
                      type="checkbox"
                      checked={giftWrap}
                      onChange={(e) => setGiftWrap(e.target.checked)}
                      className="accent-[#542C3A]"
                    />
                  </div>
                  <p className="text-[#8D857D] font-light">
                    Every garment is wrapped in pleated tissue paper, encased in an embossed rigid Maison box, and secured with silk grosgrain ribbon.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Summary Panel */}
            <div className="lg:col-span-4 lg:sticky lg:top-28 bg-[#FAF7F2] border border-[#16151A]/10 p-5 sm:p-8 space-y-6">
              <h3 className="font-serif text-2xl uppercase border-b border-[#16151A]/10 pb-4">
                Order Summary
              </h3>

              {/* Promo Code Form */}
              <div>
                <span className="text-[11px] uppercase tracking-wider font-semibold text-[#16151A] block mb-2">
                  Promotional Code / VIP Voucher
                </span>
                {cart.promoCode ? (
                  <div className="flex items-center justify-between gap-2 bg-white p-3 border border-[#542C3A] text-xs">
                    <span className="font-mono font-bold text-[#542C3A] truncate">{cart.promoCode} (-{cart.discountPct}%)</span>
                    <button
                      onClick={removePromoCode}
                      className="text-xs text-[#8D857D] hover:text-[#16151A] underline shrink-0"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyPromo} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="e.g. MAISON10 or VIP20"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      className="flex-1 min-w-0 bg-white border border-[#16151A]/20 p-2.5 text-xs uppercase focus:outline-hidden focus:border-[#542C3A]"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2.5 bg-[#16151A] text-[#F6F1EA] text-xs font-semibold tracking-wider uppercase hover:bg-[#542C3A] shrink-0"
                    >
                      Apply
                    </button>
                  </form>
                )}
              </div>

              {/* Calculation Rows */}
              <div className="space-y-3 text-xs text-[#8D857D] pt-4 border-t border-[#16151A]/10">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-medium text-[#16151A]">${cart.subtotal.toLocaleString()}</span>
                </div>

                {cart.discountAmount > 0 && (
                  <div className="flex justify-between text-[#542C3A]">
                    <span>VIP Privilege Discount</span>
                    <span>-${cart.discountAmount.toLocaleString()}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Estimated Shipping</span>
                  <span>{cart.shipping === 0 ? 'Complimentary' : `$${cart.shipping}`}</span>
                </div>

                <div className="flex justify-between">
                  <span>Estimated Taxes (Included)</span>
                  <span>${cart.tax.toLocaleString()}</span>
                </div>

                <div className="flex justify-between text-base font-serif font-bold text-[#16151A] pt-4 border-t border-[#16151A]/10">
                  <span>Total Due</span>
                  <span>${cart.total.toLocaleString()}</span>
                </div>
              </div>

              {/* Checkout CTA */}
              <div className="space-y-3 pt-2">
                <button
                  id="cart-proceed-checkout-btn"
                  onClick={() => navigate('/checkout')}
                  className="w-full py-4 bg-[#542C3A] text-[#F6F1EA] text-xs font-medium tracking-[0.25em] uppercase hover:bg-[#16151A] transition-colors flex items-center justify-center gap-2 shadow-lg"
                >
                  <span>PROCEED TO CHECKOUT</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 text-[10px] text-[#8D857D] pt-2">
                <ShieldCheck className="w-4 h-4 text-[#B89A62]" />
                <span>Zero-Cost Demo Sandbox • No Real Charges</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
