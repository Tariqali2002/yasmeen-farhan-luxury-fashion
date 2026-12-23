import React, { useEffect } from 'react';
import { useMaison } from '../../lib/stateStore';
import { X, ArrowRight, User, Heart, ShieldCheck } from 'lucide-react';

export const MobileMenu: React.FC = () => {
  const {
    isMobileMenuOpen,
    setIsMobileMenuOpen,
    navigate,
    isAdminMode,
    setIsAdminMode
  } = useMaison();

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isMobileMenuOpen, setIsMobileMenuOpen]);

  if (!isMobileMenuOpen) return null;

  const handleNav = (path: string) => {
    navigate(path);
    setIsMobileMenuOpen(false);
  };

  return (
    <div
      id="mobile-navigation-overlay"
      className="fixed inset-0 z-50 h-[100dvh] bg-[#16151A] text-[#F6F1EA] flex flex-col overflow-y-auto overscroll-contain animate-fadeIn"
    >
      <div className="w-full max-w-2xl mx-auto flex-1 flex flex-col justify-between p-5 sm:p-10 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
        {/* Header with Close */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4 sm:pb-6 gap-4">
          <div className="min-w-0">
            <span className="font-serif text-lg sm:text-2xl tracking-[0.18em] sm:tracking-[0.2em] font-normal uppercase block truncate">
              YASMEEN FARHAN
            </span>
            <span className="text-[8px] sm:text-[9px] tracking-[0.28em] uppercase block text-[#8D857D]">
              CONTEMPORARY COUTURE
            </span>
          </div>
          <button
            id="close-mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(false)}
            className="p-2 min-w-[44px] min-h-[44px] flex items-center justify-center text-white/80 hover:text-white shrink-0"
            aria-label="Close navigation"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Main Navigation Links */}
        <div className="py-6 sm:py-8 space-y-6 my-auto">
          <div className="space-y-1 sm:space-y-2">
            {[
              { label: 'SHOP ALL', path: '/shop' },
              { label: 'COLLECTIONS', path: '/collections' },
              { label: 'THE MAISON', path: '/about' },
              { label: 'ATELIER', path: '/atelier' },
              { label: 'JOURNAL', path: '/journal' }
            ].map((item) => (
              <button
                key={item.path}
                onClick={() => handleNav(item.path)}
                className="w-full py-2.5 text-left font-serif text-2xl sm:text-3xl hover:text-[#B89A62] transition-colors flex items-center justify-between group"
              >
                <span>{item.label}</span>
                <ArrowRight className="w-5 h-5 opacity-40 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity text-[#B89A62] shrink-0" />
              </button>
            ))}
          </div>

          {/* Secondary Category Direct Links */}
          <div className="pt-5 sm:pt-6 border-t border-white/10 grid grid-cols-1 min-[380px]:grid-cols-2 gap-3 text-xs tracking-[0.14em] uppercase text-[#8D857D]">
            <button onClick={() => handleNav('/shop?category=EVENING%20WEAR')} className="text-left py-1.5 hover:text-white transition-colors">
              Evening Wear
            </button>
            <button onClick={() => handleNav('/shop?category=DRESSES')} className="text-left py-1.5 hover:text-white transition-colors">
              Silk Dresses
            </button>
            <button onClick={() => handleNav('/shop?category=READY%20TO%20WEAR')} className="text-left py-1.5 hover:text-white transition-colors">
              Tailoring &amp; RTW
            </button>
            <button onClick={() => handleNav('/shop?category=ACCESSORIES')} className="text-left py-1.5 hover:text-white transition-colors">
              Accessories
            </button>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="space-y-4 pt-5 border-t border-white/10">
          <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-3">
            <button
              onClick={() => handleNav('/appointment')}
              className="w-full py-3.5 px-4 bg-[#542C3A] text-[#F6F1EA] text-xs font-medium tracking-[0.16em] uppercase text-center hover:bg-[#B89A62] hover:text-[#16151A] transition-colors whitespace-nowrap"
            >
              Book Appointment
            </button>
            <button
              onClick={() => handleNav('/contact')}
              className="w-full py-3.5 px-4 border border-white/20 text-xs font-medium tracking-[0.16em] uppercase text-center hover:border-white transition-colors whitespace-nowrap"
            >
              Contact Atelier
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#8D857D] pt-2">
            <button onClick={() => handleNav('/account')} className="flex items-center gap-1.5 py-2 hover:text-white">
              <User className="w-4 h-4" />
              <span>Account</span>
            </button>
            <button onClick={() => handleNav('/wishlist')} className="flex items-center gap-1.5 py-2 hover:text-white">
              <Heart className="w-4 h-4" />
              <span>Wishlist</span>
            </button>
            <button
              onClick={() => {
                setIsAdminMode(!isAdminMode);
                if (!isAdminMode) handleNav('/admin');
              }}
              className="flex items-center gap-1.5 py-2 text-[#B89A62] hover:underline font-medium"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{isAdminMode ? 'Exit Admin' : 'Admin Mode'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
