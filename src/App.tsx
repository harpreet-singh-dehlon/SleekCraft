import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutCompany } from './components/AboutCompany';
import { MissionVision } from './components/MissionVision';
import { Services } from './components/Services';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ProductCatalog } from './components/ProductCatalog';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CostEstimatorModal } from './components/CostEstimatorModal';
import { Statistics } from './components/Statistics';
import { Testimonials } from './components/Testimonials';
import { TeamMembers } from './components/TeamMembers';
import { PricingPlans } from './components/PricingPlans';
import { FaqSection } from './components/FaqSection';
import { GoogleMapsSection } from './components/GoogleMapsSection';
import { ContactSection } from './components/ContactSection';
import { NewsletterSection } from './components/NewsletterSection';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';

import { PRODUCTS } from './data/kitchenData';
import { Product, CartItem } from './types';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isEstimatorOpen, setIsEstimatorOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [prefilledContactNotes, setPrefilledContactNotes] = useState<string>('');

  // Scroll smooth to section
  const handleScrollToSection = (sectionId: string) => {
    const elem = document.getElementById(sectionId);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Add to cart handler
  const handleAddToCart = (
    product: Product,
    selectedFinish: string,
    selectedLayout: string,
    customLengthFeet = product.dimensionsDefault.lengthFeet,
    customWidthFeet = product.dimensionsDefault.widthFeet,
    calculatedPrice = product.basePrice
  ) => {
    const newItemId = `${product.id}-${selectedFinish}-${selectedLayout}`;
    
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === newItemId);
      if (existing) {
        return prev.map((item) =>
          item.id === newItemId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: newItemId,
          product,
          selectedFinish,
          selectedLayout,
          customLengthFeet,
          customWidthFeet,
          calculatedPrice,
          quantity: 1
        }
      ];
    });

    setToastMessage(`Added "${product.name}" (${selectedFinish}) to Quote Cart!`);
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
    setToastMessage('Item removed from Quote Cart.');
  };

  const handleUpdateQuantity = (id: string, qty: number) => {
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: qty } : item))
    );
  };

  const handleBookConsultation = (details = '') => {
    if (details) {
      setPrefilledContactNotes(details);
    }
    handleScrollToSection('contact');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-amber-500 selection:text-slate-950">
      
      {/* Fixed Sticky Header */}
      <Header
        cartItems={cartItems}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenEstimator={() => setIsEstimatorOpen(true)}
        onScrollToSection={handleScrollToSection}
      />

      {/* Main Content Sections */}
      <main>
        {/* 1. Hero Section */}
        <Hero
          onExploreCatalog={() => handleScrollToSection('products')}
          onOpenEstimator={() => setIsEstimatorOpen(true)}
          onBookConsultation={() => handleBookConsultation('Request 3D VR Home Consultation')}
        />

        {/* 2. About Company */}
        <AboutCompany />

        {/* 3. Mission & Vision */}
        <MissionVision />

        {/* 4. Services */}
        <Services onBookConsultation={() => handleBookConsultation('Service Inquiry')} />

        {/* 5. Features / Why Choose Us */}
        <WhyChooseUs />

        {/* 6. Products / Solutions (E-Commerce Catalog) */}
        <ProductCatalog
          products={PRODUCTS}
          onSelectProduct={(product) => setSelectedProduct(product)}
          onAddToCart={(product, finish, layout) => handleAddToCart(product, finish, layout)}
        />

        {/* 7. Statistics / Achievements */}
        <Statistics />

        {/* 8. Testimonials */}
        <Testimonials />

        {/* 9. Team Members */}
        <TeamMembers onBookConsultation={(details) => handleBookConsultation(details)} />

        {/* 10. Pricing Plans */}
        <PricingPlans
          onBookConsultation={(plan) => handleBookConsultation(plan)}
          onOpenEstimator={() => setIsEstimatorOpen(true)}
        />

        {/* 11. FAQ Section (Compulsory) */}
        <FaqSection />

        {/* 12. Google Maps Section */}
        <GoogleMapsSection onBookConsultation={(showroom) => handleBookConsultation(showroom)} />

        {/* 13. Contact Form (Frontend Only) */}
        <ContactSection
          prefilledNotes={prefilledContactNotes}
          onSuccessToast={(msg) => setToastMessage(msg)}
        />

        {/* 14. Newsletter Subscription (Frontend Only) */}
        <NewsletterSection onSuccessToast={(msg) => setToastMessage(msg)} />
      </main>

      {/* Footer */}
      <Footer
        onScrollToSection={handleScrollToSection}
        onOpenEstimator={() => setIsEstimatorOpen(true)}
      />

      {/* Modals & Drawers */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        onOpenEstimator={() => setIsEstimatorOpen(true)}
      />

      <CostEstimatorModal
        isOpen={isEstimatorOpen}
        onClose={() => setIsEstimatorOpen(false)}
        onBookConsultation={(details) => handleBookConsultation(details)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onRemoveItem={handleRemoveItem}
        onUpdateQuantity={handleUpdateQuantity}
        onBookConsultation={(details) => handleBookConsultation(details)}
      />

      {/* Toast Feedback */}
      <Toast
        message={toastMessage}
        onClose={() => setToastMessage(null)}
      />

    </div>
  );
}
