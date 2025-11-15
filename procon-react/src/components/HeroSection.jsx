import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import heroImage from '../assets/hero.jpg'; // Verify this path is ABSOLUTELY correct

const HeroSection = () => {
  useEffect(() => {
    const img = new Image();
    img.src = heroImage;
    img.onload = () => console.log('Hero image loaded successfully:', heroImage);
    img.onerror = () => console.error('Error loading hero image:', heroImage);
  }, []);

  return (
    <section
      id="home"
      // Add the new custom class 'hero-overlay-gradient' here
      className="hero-section text-textLight py-xxl flex flex-col items-center justify-center relative bg-cover bg-center min-h-[85vh] hero-overlay-gradient"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      {/* REMOVED: The separate <div> for the overlay is GONE.
                  It's now handled by the ::before pseudo-element in index.css. */}

      {/* This DIV is the content container.
          It will automatically get z-index: 2 from the .hero-overlay-gradient > * rule in index.css.
          You can also explicitly add z-20 to it if you prefer.
      */}
      <div className="container hero__container flex flex-col items-center gap-xl text-center relative z-20">
        {/* Added z-20 here just for absolute certainty it's above z-1 of the pseudo-element */}
        <div className="hero__content max-w-[700px]">
          <p className="hero__intro text-lg md:text-xl font-heading font-semibold text-white/[0.9] mb-sm">
            Unlock Your Digital Potential
          </p>
          <h1 className="hero__title text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-textLight mb-md leading-tight">
            Innovate. Create. Elevate.
          </h1>
          <p className="hero__description text-base md:text-lg mb-lg text-white/[0.85]">
            We are ProConnect Solutions, a team dedicated to crafting exceptional
            digital experiences. From innovative web applications to stunning designs,
            we bring your vision to life with precision and passion.
          </p>
          <div className="hero__buttons flex flex-col md:flex-row gap-sm justify-center items-center">
            <Link to="/services" className="btn btn--primary w-full md:w-auto">Our Services</Link>
            <Link to="/contact" className="btn btn--secondary w-full md:w-auto">Get a Quote</Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;