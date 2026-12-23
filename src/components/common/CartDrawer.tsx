import React, { useEffect } from 'react';
import { useMaison } from '../../lib/stateStore';
import { X, Trash2, Plus, Minus, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateCartQuantity,
    navigate
  } = useMaison();

  useEffect(() => {
    if (!isCartOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsCartOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isCartOpen, setIsCartOpen]);

  if (!isCartOpen) return null;

  const freeShippingThreshold = 1500;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - cart.subtotal);
  const progressPct = Math.min(100, Math.round((cart.subtotal / freeShippingThreshold) * 100));

  const handleCheckout = () => {
    setIsCartOpen(false);
    navigate('/checkout');
  };

  const handleViewBag = () => {
    setIsCartOpen(false);
    navigate('/cart');
  };

  return (
    <div id="cart-drawer-backdrop" className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div className="absolute inset-0" onClick={() => setIsCartOpen(false)} />

      <div className="absolute inset-y-0 right-0 max-w-full flex sm:pl-10">
        <div
          id="cart-drawer-panel"
          className="w-screen max-w-[100vw] sm:max-w-md h-[100dvh] bg-[#F6F1EA] text-[#16151A] shadow-2xl flex flex-col justify-between border-l border-[#16151A]/10 animate-slideLeft"
        >
          {/* Drawer Header */}
          <div className="p-4 sm:p-6 border-b border-[#16151A]/10 flex items-center justify-between gap-3 shrink-0">
            <div className="min-w-0">
              <h2 className="font-serif text-xl sm:text-2xl uppercase tracking-wider truncate">Shopping Bag</h2>
              <p className="text-xs text-[#8D857D] uppercase tracking-widest mt-0.5 tabular-nums">
                {cart.items.reduce((s, i) => s + i.quantity, 0)} {cart.items.length === 1 ? 'Piece' : 'Pieces'}
              </p>
            </div>
            <button
              id="close-cart-drawer-btn"
              onClick={() => setIsCartOpen(false)}
              className="p-2 min-w-[40px] min-h-[40px] flex items-center justify-center text-[#16151A] hover:text-[#542C3A] transition-colors shrink-0"
              aria-label="Close Shopping Bag"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Complimentary Shipping Progress Banner */}
          <div className="bg-[#16151A] text-[#F6F1EA] px-4 sm:px-6 py-3 text-xs shrink-0">
            {remainingForFreeShipping === 0 ? (
              <div className="flex items-center gap-2 text-[#B89A62]">
                <Sparkles className="w-4 h-4 shrink-0" />
                <span className="tracking-wider uppercase font-medium text-[11px]">Complimentary White-Glove Delivery Unlocked</span>
              </div>
            ) : (
              <div>
                <div className="flex flex-wrap justify-between gap-x-2 gap-y-0.5 tracking-wider uppercase text-[10px] sm:text-[11px] mb-1.5">
                  <span>White-Glove Delivery</span>
                  <span className="tabular-nums">Add ${remainingForFreeShipping.toLocaleString()} for Free Shipping</span>
                </div>
                <div className="w-full bg-white/20 h-1 rounded-full overflow-hidden">
                  <div
                    className="bg-[#B89A62] h-full transition-all duration-500"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Items Scrollable List */}
          <div className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6 divide-y divide-[#16151A]/10">
            {cart.items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
                <p className="font-serif text-2xl text-[#8D857D] italic">Your bag is empty.</p>
                <p className="text-xs text-[#8D857D] max-w-xs mt-2 font-light">
                  Explore our signature evening wear and new arrival collections.
                </p>
                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    navigate('/shop');
                  }}
                  className="mt-6 px-6 py-3.5 bg-[#16151A] text-[#F6F1EA] text-xs font-medium tracking-widest uppercase hover:bg-[#542C3A] transition-colors"
                >
                  Explore Shop
                </button>
              </div>
            ) : (
              cart.items.map((item) => (
                <div key={item.id} className="py-4 sm:py-5 first:pt-0 last:pb-0 flex gap-3 sm:gap-4 min-w-0">
                  {/* Image */}
                  <img
                    src={item.image}
                    alt={item.productName}
                    onClick={() => {
                      setIsCartOpen(false);
                      navigate(`/product/${item.productSlug}`);
                    }}
                    className="w-20 h-28 object-cover bg-neutral-200 shrink-0 cursor-pointer"
                  />

                  {/* Details */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <h4
                          onClick={() => {
                            setIsCartOpen(false);
                            navigate(`/product/${item.productSlug}`);
                          }}
                          className="font-serif text-base sm:text-lg leading-tight font-medium cursor-pointer hover:text-[#542C3A] break-words"
                        >
                          {item.productName}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-[#8D857D] hover:text-[#542C3A] p-1.5 -mt-1 -mr-1.5 min-w-[34px] min-h-[34px] flex items-center justify-center shrink-0"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <p className="text-xs text-[#8D857D] mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                        <span>Size: <strong className="text-[#16151A]">{item.size}</strong></span>
                        <span aria-hidden="true">·</span>
                        <span>Color: <strong className="text-[#16151A]">{item.color}</strong></span>
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 mt-3">
                      {/* Quantity Selector */}
                      <div className="flex items-center border border-[#16151A]/20 bg-white">
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                          className="p-2 min-w-[32px] min-h-[32px] flex items-center justify-center hover:bg-[#F6F1EA] text-[#16151A]"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-xs font-medium tabular-nums">{item.quantity}</span>
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                          className="p-2 min-w-[32px] min-h-[32px] flex items-center justify-center hover:bg-[#F6F1EA] text-[#16151A]"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Price */}
                      <div className="text-right shrink-0">
                        <span className="text-sm font-medium tracking-tight tabular-nums">
                          ${(item.price * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer / Total & Actions */}
          {cart.items.length > 0 && (
            <div className="p-4 sm:p-6 pb-[max(1.25rem,env(safe-area-inset-bottom))] border-t border-[#16151A]/10 bg-[#FAF7F2] space-y-3 sm:space-y-4 shrink-0">
              <div className="space-y-1.5 text-xs text-[#8D857D]">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-medium text-[#16151A] tabular-nums">${cart.subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Delivery</span>
                  <span className="tabular-nums">{cart.shipping === 0 ? 'Complimentary' : `$${cart.shipping}`}</span>
                </div>
                <div className="flex justify-between text-sm font-serif font-semibold text-[#16151A] pt-2 border-t border-[#16151A]/10">
                  <span>Estimated Total</span>
                  <span className="tabular-nums">${cart.total.toLocaleString()}</span>
                </div>
              </div>

              <div className="space-y-2 pt-1">
                <button
                  id="checkout-drawer-btn"
                  onClick={handleCheckout}
                  className="w-full py-3.5 bg-[#542C3A] text-[#F6F1EA] text-xs font-medium tracking-[0.2em] uppercase hover:bg-[#16151A] transition-colors flex items-center justify-center gap-2"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={handleViewBag}
                  className="w-full py-2.5 border border-[#16151A]/20 text-[#16151A] text-xs font-medium tracking-[0.15em] uppercase hover:border-[#16151A] transition-colors"
                >
                  View Full Bag
                </button>
              </div>

              <div className="flex items-center justify-center gap-1.5 text-[10px] text-[#8D857D] text-center">
                <ShieldCheck className="w-3.5 h-3.5 text-[#B89A62] shrink-0" />
                <span>Zero-Cost Demo Checkout · No Live Charges</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
