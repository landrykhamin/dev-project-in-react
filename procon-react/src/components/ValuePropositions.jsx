import React from 'react';

const ValuePropositions = () => {
  return (
    <section className="value-propositions-section py-xxl bg-lightBg text-center">
      <div className="container">
        <h2 className="section__title text-3xl md:text-4xl lg:text-5xl font-bold text-textDark mb-sm">Why Choose ProConnect?</h2>
        <div className="section__line w-[60px] h-[4px] bg-primary rounded mx-auto mb-xl"></div>
        <div className="propositions__grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
          {/* Card 1: Innovative Solutions */}
          <div className="card proposition__card p-lg text-center bg-textLight rounded-md shadow-lg transition-transform duration-200 hover:scale-105 hover:shadow-xl">
            <span className="icon text-5xl mb-sm block leading-none">💡</span>
            <h3 className="card__title text-xl font-semibold text-primary mb-xs">Innovative Solutions</h3>
            <p className="card__description text-base text-secondary leading-normal">
              We don't just build; we innovate. Our team stays ahead of the curve,
              delivering cutting-edge solutions that drive growth.
            </p>
          </div>

          {/* Card 2: Exceptional Quality */}
          <div className="card proposition__card p-lg text-center bg-textLight rounded-md shadow-lg transition-transform duration-200 hover:scale-105 hover:shadow-xl">
            <span className="icon text-5xl mb-sm block leading-none">✨</span>
            <h3 className="card__title text-xl font-semibold text-primary mb-xs">Exceptional Quality</h3>
            <p className="card__description text-base text-secondary leading-normal">
              Every project is a masterpiece. We are committed to delivering
              high-quality, robust, and scalable digital products.
            </p>
          </div>

          {/* Card 3: Client-Centric Approach */}
          <div className="card proposition__card p-lg text-center bg-textLight rounded-md shadow-md transition-transform duration-200 hover:scale-105 hover:shadow-xl">
            <span className="icon text-5xl mb-sm block leading-none">🤝</span>
            <h3 className="card__title text-xl font-semibold text-primary mb-xs">Client-Centric Approach</h3>
            <p className="card__description text-base text-secondary leading-normal">
              Your success is our priority. We collaborate closely with you,
              ensuring your vision is perfectly translated into reality.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ValuePropositions;