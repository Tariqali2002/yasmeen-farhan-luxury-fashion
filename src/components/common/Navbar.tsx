import React, { useState, useEffect } from 'react';
import { useMaison } from '../../lib/stateStore';
import { Search, ShoppingBag, Heart, User, Menu, X, ShieldAlert } from 'lucide-react';

interface NavbarProps {
  transparentHero?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ transparentHero = false }) => {
  const {
    currentPath,
    navigate,
    cart,
    wishlist,
    setIsCartOpen,
    setIsSearchOpen,
    setIsMobileMenuOpen,
    isMobileMenuOpen,
    isAdminMode,
    getUnreadInquiriesCount
  } = useMaison();

  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isDarkNav = transparentHero && !isScrolled && !isMobileMenuOpen;
  const totalCartCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);
  const unreadInquiries = getUnreadInquiriesCount();

  return (
    <header
      id="main-navigation"
      className={`fixed top-0 left-0 right-0 w-full z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#F6F1EA]/95 backdrop-blur-md shadow-xs py-2.5 sm:py-3.5 border-b border-[#16151A]/10 text-[#16151A]'
          : isDarkNav
          ? 'bg-gradient-to-b from-black/65 via-black/30 to-transparent py-3 sm:py-4 lg:py-5 text-[#F6F1EA]'
          : 'bg-[#F6F1EA] py-3 sm:py-4 lg:py-5 border-b border-[#16151A]/8 text-[#16151A]'
      }`}
    >
      {/* Top Banner for Admin Awareness */}
      {isAdminMode && (
        <div className="bg-[#542C3A] text-[#F6F1EA] text-[10px] sm:text-xs py-1.5 px-3 sm:px-4 text-center tracking-wider uppercase flex flex-wrap items-center justify-center gap-x-3 gap-y-1 -mt-3 sm:-mt-4 lg:-mt-5 mb-2.5 sm:mb-3">
          <span className="inline-flex items-center gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5 text-[#B89A62] shrink-0" />
            <span>Admin Mode Active</span>
          </span>
          {unreadInquiries > 0 && (
            <span className="text-[#B89A62] font-semibold">
              {unreadInquiries} New {unreadInquiries === 1 ? 'Inquiry' : 'Inquiries'}
            </span>
          )}
          <button
            onClick={() => navigate('/admin')}
            className="underline hover:text-[#B89A62] transition-colors font-medium whitespace-nowrap"
          >
            Admin Suite &rarr;
          </button>
        </div>
      )}

      <div className="w-full max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        {/* Left: Editorial Nav Links (Desktop) / Menu button (Mobile & Tablet) */}
        <div className="flex items-center lg:hidden shrink-0">
          <button
            id="mobile-menu-toggle-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="p-2 -ml-1.5 min-w-[40px] min-h-[40px] flex items-center justify-center hover:text-[#B89A62] transition-colors focus-visible:outline-2 focus-visible:outline-[#B89A62]"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
          </button>
        </div>

        <nav className="hidden lg:flex items-center gap-4 xl:gap-7 text-[11px] xl:text-xs font-medium tracking-[0.14em] xl:tracking-[0.2em] uppercase min-w-0">
          <button
            id="nav-link-shop"
            onClick={() => navigate('/shop')}
            className={`transition-colors duration-200 hover:text-[#B89A62] whitespace-nowrap shrink-0 py-1 ${
              currentPath.startsWith('/shop')
                ? isDarkNav
                  ? 'text-[#B89A62] font-semibold underline underline-offset-8'
                  : 'text-[#542C3A] font-semibold underline underline-offset-8'
                : ''
            }`}
          >
            SHOP
          </button>
          <button
            id="nav-link-collections"
            onClick={() => navigate('/collections')}
            className={`transition-colors duration-200 hover:text-[#B89A62] whitespace-nowrap shrink-0 py-1 ${
              currentPath.startsWith('/collections')
                ? isDarkNav
                  ? 'text-[#B89A62] font-semibold underline underline-offset-8'
                  : 'text-[#542C3A] font-semibold underline underline-offset-8'
                : ''
            }`}
          >
            COLLECTIONS
          </button>
          <button
            id="nav-link-about"
            onClick={() => navigate('/about')}
            className={`transition-colors duration-200 hover:text-[#B89A62] whitespace-nowrap shrink-0 py-1 ${
              currentPath === '/about'
                ? isDarkNav
                  ? 'text-[#B89A62] font-semibold underline underline-offset-8'
                  : 'text-[#542C3A] font-semibold underline underline-offset-8'
                : ''
            }`}
          >
            THE MAISON
          </button>
          <button
            id="nav-link-journal"
            onClick={() => navigate('/journal')}
            className={`transition-colors duration-200 hover:text-[#B89A62] whitespace-nowrap shrink-0 py-1 ${
              currentPath.startsWith('/journal')
                ? isDarkNav
                  ? 'text-[#B89A62] font-semibold underline underline-offset-8'
                  : 'text-[#542C3A] font-semibold underline underline-offset-8'
                : ''
            }`}
          >
            JOURNAL
          </button>
          <button
            id="nav-link-atelier"
            onClick={() => navigate('/atelier')}
            className={`transition-colors duration-200 hover:text-[#B89A62] whitespace-nowrap shrink-0 py-1 ${
              currentPath === '/atelier'
                ? isDarkNav
                  ? 'text-[#B89A62] font-semibold underline underline-offset-8'
                  : 'text-[#542C3A] font-semibold underline underline-offset-8'
                : ''
            }`}
          >
            ATELIER
          </button>
        </nav>
        {/* Center: Brand Identity Logo */}
        <div className="flex-1 lg:flex-none text-center min-w-0 px-1">
          <button
            id="brand-logo-btn"
            onClick={() => navigate('/')}
            className="group inline-flex items-center justify-center gap-2.5 sm:gap-3 focus-visible:outline-2 focus-visible:outline-[#B89A62] max-w-full"
          >
            <img
              src={`${import.meta.env.BASE_URL}logo.jpg`}
              alt="Yasmeen Farhan Emblem"
              className="h-9 w-9 sm:h-11 sm:w-11 xl:h-12 xl:w-12 rounded-full object-cover border border-[#B89A62]/60 shadow-xs shrink-0 transition-transform group-hover:scale-105"
            />
            <div className="flex flex-col items-start sm:items-center min-w-0">
              <span className="font-serif text-[15px] min-[380px]:text-lg sm:text-2xl xl:text-3xl tracking-[0.12em] min-[380px]:tracking-[0.16em] sm:tracking-[0.22em] xl:tracking-[0.25em] font-normal uppercase whitespace-nowrap truncate transition-transform group-hover:scale-[1.01]">
                YASMEEN FARHAN
              </span>
              <span
                className={`text-[7px] min-[380px]:text-[8px] sm:text-[9px] tracking-[0.24em] sm:tracking-[0.35em] uppercase font-sans transition-colors whitespace-nowrap hidden min-[340px]:block ${
                  isDarkNav ? 'text-[#F6F1EA]/75' : 'text-[#8D857D]'
                }`}
              >
                CONTEMPORARY COUTURE
              </span>
            </div>
          </button>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center justify-end gap-0.5 sm:gap-2 xl:gap-4 shrink-0">
          {/* Search Trigger */}
          <button
            id="search-trigger-btn"
            onClick={() => setIsSearchOpen(true)}
            aria-label="Search catalog and journal"
            className="p-2 min-w-[36px] min-h-[36px] sm:min-w-[40px] sm:min-h-[40px] flex items-center justify-center hover:text-[#B89A62] transition-colors focus-visible:outline-2 focus-visible:outline-[#B89A62]"
          >
            <Search className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
          </button>

          {/* Account */}
          <button
            id="account-btn"
            onClick={() => navigate('/account')}
            aria-label="Customer Account and Admin Portal"
            className="p-2 min-w-[40px] min-h-[40px] items-center justify-center hover:text-[#B89A62] transition-colors relative focus-visible:outline-2 focus-visible:outline-[#B89A62] hidden sm:flex"
          >
            <User className="w-[18px] h-[18px]" />
          </button>

          {/* Wishlist */}
          <button
            id="wishlist-btn"
            onClick={() => navigate('/wishlist')}
            aria-label="Saved Wishlist Pieces"
            className="p-2 min-w-[36px] min-h-[36px] sm:min-w-[40px] sm:min-h-[40px] flex items-center justify-center hover:text-[#B89A62] transition-colors relative focus-visible:outline-2 focus-visible:outline-[#B89A62]"
          >
            <Heart className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
            {wishlist.length > 0 && (
              <span className="absolute top-1 right-0.5 sm:right-1 bg-[#542C3A] text-[#F6F1EA] text-[9px] min-w-[15px] h-[15px] px-0.5 rounded-full flex items-center justify-center font-bold tabular-nums">
                {wishlist.length}
              </span>
            )}
          </button>

          {/* Bag / Cart */}
          <button
            id="cart-drawer-trigger-btn"
            onClick={() => setIsCartOpen(true)}
            aria-label="Shopping Bag"
            className="p-2 -mr-1.5 min-w-[36px] min-h-[36px] sm:min-w-[40px] sm:min-h-[40px] flex items-center justify-center gap-1 hover:text-[#B89A62] transition-colors relative focus-visible:outline-2 focus-visible:outline-[#B89A62]"
          >
            <ShoppingBag className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
            {totalCartCount > 0 && (
              <span className={`text-[9px] min-w-[16px] h-[16px] px-0.5 rounded-full flex items-center justify-center font-bold tabular-nums ${
                isDarkNav ? 'bg-[#B89A62] text-[#16151A]' : 'bg-[#16151A] text-[#F6F1EA]'
              }`}>
                {totalCartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
