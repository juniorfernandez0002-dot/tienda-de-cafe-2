import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ShopProvider, useShop } from './context/ShopContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ScrollToTop } from './components/ScrollToTop';
import { HomePage } from './pages/HomePage';
import { TiendaPage } from './pages/TiendaPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { OrigenesPage } from './pages/OrigenesPage';
import { PromosPage } from './pages/PromosPage';
import { MayoristasPage } from './pages/MayoristasPage';
import { AdminPage } from './pages/AdminPage';

const ToastBanner: React.FC = () => {
  const { toastMessage } = useShop();
  if (!toastMessage) return null;
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-md bg-[#1A120B] text-white text-xs font-extrabold border border-[#D97706]">
      {toastMessage}
    </div>
  );
};

const AppShell: React.FC = () => {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  if (isAdmin) {
    return (
      <>
        <ScrollToTop />
        <Routes>
          <Route path="/admin/*" element={<AdminPage />} />
        </Routes>
        <ToastBanner />
      </>
    );
  }

  return (
    <>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#29211B]">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/tienda" element={<TiendaPage />} />
            <Route path="/producto/:slug" element={<ProductDetailPage />} />
            <Route path="/origenes" element={<OrigenesPage />} />
            <Route path="/promos" element={<PromosPage />} />
            <Route path="/mayoristas" element={<MayoristasPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
        <CartDrawer />
        <CheckoutModal />
        <FloatingWhatsApp />
        <ToastBanner />
      </div>
    </>
  );
};

export function App() {
  return (
    <BrowserRouter>
      <ShopProvider>
        <AppShell />
      </ShopProvider>
    </BrowserRouter>
  );
}

export default App;
