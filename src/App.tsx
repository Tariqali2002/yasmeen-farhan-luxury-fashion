import React, { useEffect } from 'react';
import { MaisonProvider, useMaison } from './lib/stateStore';
import { Navbar } from './components/common/Navbar';
import { MobileMenu } from './components/common/MobileMenu';
import { Footer } from './components/common/Footer';
import { CartDrawer } from './components/common/CartDrawer';
import { SearchModal } from './components/common/SearchModal';
import { SizeGuideModal } from './components/common/SizeGuideModal';
import { Toast } from './components/common/Toast';

// Views
import { HomeView } from './components/views/HomeView';
import { ShopView } from './components/views/ShopView';
import { ProductDetailView } from './components/views/ProductDetailView';
import { CollectionsView } from './components/views/CollectionsView';
import { CollectionDetailView } from './components/views/CollectionDetailView';
import { AboutView } from './components/views/AboutView';
import { AtelierView } from './components/views/AtelierView';
import { JournalView } from './components/views/JournalView';
import { JournalDetailView } from './components/views/JournalDetailView';
import { AppointmentView } from './components/views/AppointmentView';
import { ContactView } from './components/views/ContactView';
import { CartView } from './components/views/CartView';
import { WishlistView } from './components/views/WishlistView';
import { CheckoutView } from './components/views/CheckoutView';
import { AccountView } from './components/views/AccountView';
import { AdminDashboardView } from './components/views/AdminDashboardView';
import { LegalView } from './components/views/LegalViews';

const AppContent: React.FC = () => {
  const { currentPath } = useMaison();

  // Scroll to top whenever route changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPath]);

  // Route Dispatcher
  const renderView = () => {
    // 1. Root Homepage
    if (currentPath === '/' || currentPath === '') {
      return <HomeView />;
    }

    // 2. Shop Catalog
    if (currentPath.startsWith('/shop')) {
      return <ShopView />;
    }

    // 3. Product Detail
    if (currentPath.startsWith('/product/')) {
      const slug = currentPath.replace('/product/', '').split('?')[0];
      return <ProductDetailView slug={slug} />;
    }

    // 4. Collections
    if (currentPath === '/collections') {
      return <CollectionsView />;
    }
    if (currentPath.startsWith('/collections/')) {
      const slug = currentPath.replace('/collections/', '').split('?')[0];
      return <CollectionDetailView slug={slug} />;
    }

    // 5. About & Atelier
    if (currentPath === '/about') {
      return <AboutView />;
    }
    if (currentPath === '/atelier') {
      return <AtelierView />;
    }

    // 6. Journal
    if (currentPath === '/journal') {
      return <JournalView />;
    }
    if (currentPath.startsWith('/journal/')) {
      const slug = currentPath.replace('/journal/', '').split('?')[0];
      return <JournalDetailView slug={slug} />;
    }

    // 7. Appointment & Inquiries
    if (currentPath === '/appointment') {
      return <AppointmentView />;
    }
    if (currentPath === '/contact') {
      return <ContactView />;
    }

    // 8. E-Commerce Flow: Cart, Wishlist, Checkout, Account
    if (currentPath === '/cart') {
      return <CartView />;
    }
    if (currentPath === '/wishlist') {
      return <WishlistView />;
    }
    if (currentPath === '/checkout') {
      return <CheckoutView />;
    }
    if (currentPath === '/account') {
      return <AccountView />;
    }

    // 9. Admin Console
    if (currentPath === '/admin') {
      return <AdminDashboardView />;
    }

    // 10. Legal Pages
    if (currentPath === '/privacy') {
      return <LegalView type="privacy" />;
    }
    if (currentPath === '/terms') {
      return <LegalView type="terms" />;
    }
    if (currentPath === '/shipping') {
      return <LegalView type="shipping" />;
    }

    // Fallback: Homepage
    return <HomeView />;
  };

  const isHomePage = currentPath === '/' || currentPath === '';

  return (
    <div className="flex flex-col min-h-[100dvh] w-full max-w-full bg-[#F6F1EA] text-[#16151A] font-sans antialiased selection:bg-[#542C3A] selection:text-[#F6F1EA]">
      {/* Navigation */}
      <Navbar transparentHero={isHomePage} />
      <MobileMenu />

      {/* Global Modals & Drawers */}
      <CartDrawer />
      <SearchModal />
      <SizeGuideModal />
      <Toast />

      {/* Main View Area */}
      <main className="flex-1 w-full min-w-0">
        {renderView()}
      </main>

      {/* Editorial Footer */}
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <MaisonProvider>
      <AppContent />
    </MaisonProvider>
  );
}
