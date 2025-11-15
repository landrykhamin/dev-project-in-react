import React from 'react';
import { Link } from 'react-router-dom';

const CallToAction = () => {
  return (
    <section className="call-to-action-section bg-gradient-to-r from-primary to-accent text-textLight py-xxl text-center">
      <div className="container cta__container flex flex-col items-center gap-md">
        <h2 className="cta__title text-3xl md:text-4xl lg:text-5xl font-bold text-textLight mb-sm leading-tight">Ready to Transform Your Digital Presence?</h2>
        <p className="cta__description text-base md:text-lg text-white/[0.9] mb-lg max-w-[700px]">
          Let's discuss your project and turn your ideas into impactful digital realities.
        </p>
        <Link to="/contact" className="btn btn--cta">Start Your Project Today</Link>
      </div>
    </section>
  );
};

export default CallToAction;