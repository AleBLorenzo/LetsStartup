/**
 * Home Page Component
 * Main landing page assembling all sections
 */
import { useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Hero from '../sections/Hero';
import About from '../sections/About';
import Services from '../sections/Services';
import Sustainability from '../sections/Sustainability';
import Video from '../sections/Video';
import Location from '../sections/Location';
import Team from '../sections/Team';
import CTA from '../sections/CTA';
import ContactModal from '../components/ContactModal/ContactModal';

const Home = () => {
  const [isContactOpen, setIsContactOpen] = useState(false);

  const handleOpenContact = () => setIsContactOpen(true);
  const handleCloseContact = () => setIsContactOpen(false);

  return (
    <>
      <Navbar onContactClick={handleOpenContact} />
      
      <main>
        <Hero onContactClick={handleOpenContact} />
        <About />
        <Services onContactClick={handleOpenContact} />
        <Sustainability />
        <Video />
        <CTA onContactClick={handleOpenContact} />
        <Location />
        <Team />
      </main>

      <Footer />

      <ContactModal 
        isOpen={isContactOpen} 
        onClose={handleCloseContact} 
      />
    </>
  );
};

export default Home;
