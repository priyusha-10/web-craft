import React from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import HeroSection from '../components/sections/HeroSection';
import ServicesSection from '../components/sections/ServicesSection';
import PortfolioSection from '../components/sections/PortfolioSection';
import ContactSection from '../components/sections/ContactSection';

const HomePage = () => {
    return (
        <div className="relative">
            <Header />
            <main>
                <HeroSection />
                <ServicesSection />
                <PortfolioSection />
                <ContactSection />
            </main>
            <Footer />
        </div>
    );
};

export default HomePage;
