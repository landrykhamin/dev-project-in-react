import React from 'react';
import { Link } from 'react-router-dom';

// Import service images
import serviceImg1 from '../assets/services/bg1.jpg';
import serviceImg2 from '../assets/services/bg2.jpg';
import serviceImg4 from '../assets/services/bg4.jpg'; // Using bg4 as per original project


const ServicesSection = () => {
  return (
    <section id="services" className="services-section py-xxl bg-lightBg">
      <div className="container">
        <h2 className="section__title text-3xl md:text-4xl lg:text-5xl font-bold text-textDark mb-sm">Our Expertise</h2>
        <div className="section__line w-[60px] h-[4px] bg-primary rounded mx-auto mb-xl"></div>
        <div className="services__grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-xl">
          {/* Service Card 1: Web Development */}
          <div className="card service__card flex flex-col bg-textLight rounded-md shadow-lg overflow-hidden transition-transform duration-200 hover:scale-105 hover:shadow-xl">
            <img src={serviceImg1} alt="Web development code on screen" className="h-[220px] w-full object-cover rounded-t-md" />
            <div className="card__body p-lg flex flex-col flex-grow">
              <h3 className="card__title text-xl font-semibold text-primary mb-xs">Web Development</h3>
              <p className="card__description text-base text-secondary leading-normal flex-grow">
                Crafting responsive, secure, and scalable web applications
                tailored to your unique business needs.
              </p>
              <Link to="/services/web-development" className="btn btn--text mt-sm">Learn More &gt;</Link>
            </div>
          </div>

          {/* Service Card 2: UI/UX Design */}
          <div className="card service__card flex flex-col bg-textLight rounded-md shadow-lg overflow-hidden transition-transform duration-200 hover:scale-105 hover:shadow-xl">
            <img src={serviceImg2} alt="UI/UX design wireframe on tablet" className="h-[220px] w-full object-cover rounded-t-md" />
            <div className="card__body p-lg flex flex-col flex-grow">
              <h3 className="card__title text-xl font-semibold text-primary mb-xs">UI/UX Design</h3>
              <p className="card__description text-base text-secondary leading-normal flex-grow">
                Designing intuitive and engaging user interfaces that enhance
                user experience and drive conversion.
              </p>
              <Link to="/services/ui-ux-design" className="btn btn--text mt-sm">Learn More &gt;</Link>
            </div>
          </div>

          {/* Service Card 3: Digital Marketing */}
          <div className="card service__card flex flex-col bg-textLight rounded-md shadow-lg overflow-hidden transition-transform duration-200 hover:scale-105 hover:shadow-xl">
            <img src={serviceImg4} alt="Digital marketing analytics chart" className="h-[220px] w-full object-cover rounded-t-md" />
            <div className="card__body p-lg flex flex-col flex-grow">
              <h3 className="card__title text-xl font-semibold text-primary mb-xs">Digital Marketing</h3>
              <p className="card__description text-base text-secondary leading-normal flex-grow">
                Elevating your brand's online presence through strategic SEO,
                content marketing, and social media campaigns.
              </p>
              <Link to="/services/digital-marketing" className="btn btn--text mt-sm">Learn More &gt;</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;