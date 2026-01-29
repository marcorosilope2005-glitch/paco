
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import History from './components/History';
import FeaturedDishes from './components/FeaturedDishes';
import DailyMenuSection from './components/DailyMenu';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import ReservationModal from './components/ReservationModal';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-dark">
      <Navbar 
        isScrolled={isScrolled} 
        onOpenModal={() => setIsModalOpen(true)} 
      />
      
      <main>
        <Hero onOpenModal={() => setIsModalOpen(true)} />
        <History />
        <FeaturedDishes />
        <DailyMenuSection />
        <Testimonials />
      </main>

      <Footer />

      <ReservationModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  );
};

export default App;
