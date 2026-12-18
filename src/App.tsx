import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import InteractiveHome from '@/components/InteractiveHome';
import NotFound from '@/pages/NotFound';
import { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import CartDrawer from '@/components/CartDrawer';
import { CartProvider } from '@/context/CartContext';
import Hero from '@/components/Hero';
import {  DeliveryChecker, InstallApp } from '@/components/Extras';
import Account from '@/pages/Account';
import { Reviews } from '@/components/Phase3';
import FeaturedProducts from '@/components/FeaturedProducts';
import WhyChooseUs from '@/components/WhyChooseUs';
import DeliveryInfo from '@/components/DeliveryInfo';
import FAQ from '@/components/FAQ';
import ContactCTA from '@/components/ContactCTA';
import Footer from '@/components/Footer';
import Shop from '@/pages/Shop';
import Admin from '@/pages/Admin';
import type { LocationState } from '@/types/navigation';

function ScrollAndFocusManager() {
  const location = useLocation();

  useEffect(() => {
    const state = location.state as LocationState | null;
    const targetId = state?.scrollTo ?? (location.hash ? location.hash.slice(1) : null);
    if (targetId) {
      const timer = setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }, 50);
      return () => clearTimeout(timer);
    }
    window.scrollTo(0, 0);
  }, [location.pathname, location.hash, location.state]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
      <ScrollAndFocusManager />
      <Routes>
        <Route
          path="/"
          element={
            <div className="min-h-screen bg-ivory font-sans">
              <Navbar />
              <main>
                <Hero />
                <DeliveryChecker />
                
                
                <InteractiveHome />
                
      <FeaturedProducts />
                <WhyChooseUs />
                <DeliveryInfo />
                
                <Reviews />
                <FAQ />
                <ContactCTA />
              </main>
              
              <InstallApp />
              <Footer />
            </div>
          }
        />
        <Route
          path="/shop"
          element={
            <div className="min-h-screen bg-ivory font-sans">
              <Navbar />
              <main>
                <Shop />
              </main>
              <Footer />
            </div>
          }
        />
        <Route path="/account" element={<div className="min-h-screen bg-ivory font-sans"><Navbar /><main><Account /></main><Footer /></div>} />
        <Route path="/admin" element={<div className="min-h-screen bg-white font-sans"><Admin /></div>} />
        <Route path="*" element={<NotFound />} />
        </Routes>
      <CartDrawer />
      </CartProvider>
    </BrowserRouter>
  );
}
