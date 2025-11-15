// src/pages/ServicesPage.jsx
import React from 'react';
import PageHeader from '../components/PageHeader';
import { Link } from 'react-router-dom';
import servicesData from '../data/servicesData'; // Import your services data

// Import images for service cards (ensure these paths are correct)
// These are placeholders for now; ideally, each service would have its own dedicated image.
// Re-using project images for demonstration, similar to HomePage's ServicesSection.
import serviceImgWebDev from '../assets/services/bg1.jpg';    // Example for Web Development
import serviceImgMobileApp from '../assets/services/bg2.jpg'; // Example for Mobile App Development
import serviceImgUIDesign from '../assets/services/bg3.jpg';  // Example for UI/UX Design
import serviceImgDigitalMarketing from '../assets/services/bg4.jpg'; // Example for Digital Marketing
import serviceImgCustomSoftware from '../assets/services/bg5.jpg'; // Example for Custom Software
import serviceImgConsulting from '../assets/services/bg6.jpg'; // Example for IT Consulting


const ServicesPage = () => {
  // Helper function to get image based on service ID
  const getServiceImage = (serviceId) => {
    switch (serviceId) {
      case 'web-development': return serviceImgWebDev;
      case 'mobile-app-development': return serviceImgMobileApp;
      case 'ui-ux-design': return serviceImgUIDesign;
      case 'digital-marketing': return serviceImgDigitalMarketing;
      case 'custom-software': return serviceImgCustomSoftware;
      case 'consulting': return serviceImgConsulting;
      default: return serviceImgWebDev; // Fallback image
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <PageHeader title="Our Services" breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Services' }]} />
      <div className="container py-xl">
        <h2 className="text-3xl font-heading font-bold mb-md text-textDark">What We Offer</h2>
        <p className="mb-xl text-textDark">
          At ProConnect Solutions, we offer a comprehensive suite of digital services designed
          to bring your vision to life and elevate your online presence.
        </p>
        <div className="services__grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-xl"> {/* Changed gap to xl to match home section */}
          {servicesData.map((service) => (
            <div key={service.id} className="card service__card flex flex-col bg-textLight rounded-md shadow-lg overflow-hidden transition-transform duration-200 hover:scale-105 hover:shadow-xl">
              {/* Image replaces the icon, using helper to get the correct one */}
              <img
                src={getServiceImage(service.id)}
                alt={service.title}
                className="h-[220px] w-full object-cover rounded-t-md"
              />
              <div className="card__body p-lg flex flex-col flex-grow">
                <h3 className="card__title text-xl font-semibold text-primary mb-xs">{service.title}</h3>
                <p className="card__description text-base text-secondary leading-normal flex-grow">
                  {service.brief}
                </p>
                {/* Link remains the same, navigating to service details */}
                <Link to={`/services/${service.id}`} className="btn btn--text mt-auto">Learn More &gt;</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;