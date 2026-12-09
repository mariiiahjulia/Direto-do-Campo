import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import { Toaster } from 'sonner';
import { Header } from './Header';
import { Footer } from './Footer';
import { WhatsAppFloat } from './WhatsAppFloat';
import { CartDrawer } from './CartDrawer';
import { CartProvider } from '../cart/CartContext';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export function Layout() {
  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col">
        <ScrollToTop />
        <Header />
        <main className="flex-grow">
          <Outlet />
        </main>
        <Footer />
        <WhatsAppFloat />
        <CartDrawer />
        <Toaster
          position="top-center"
          offset={92}
          toastOptions={{
            style: {
              fontFamily: "'Poppins', sans-serif",
              background: '#ffffff',
              color: '#4A2E1F',
              border: '1px solid #e8dece',
              borderRadius: '16px',
              boxShadow: '0 10px 30px rgba(74,46,31,0.15)',
            },
            actionButtonStyle: {
              background: '#2F6F4F',
              color: '#ffffff',
              borderRadius: '999px',
              padding: '0 12px',
              fontWeight: 600,
            },
          }}
        />
      </div>
    </CartProvider>
  );
}
