import React from 'react';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import ValuePropositions from '../components/ValuePropositions';
import ServicesSection from '../components/ServicesSection';
import CallToAction from '../components/CallToAction';
import PortfolioSection from '../components/PortfolioSection';
import ContactSection from '../components/ContactSection';

const Home = () => {
  return (
    <>
      <HeroSection />
      <ValuePropositions />
      <AboutSection />
      <ServicesSection />
      <CallToAction />
      <PortfolioSection />
      <ContactSection />
    </>
  );
};

export default Home;