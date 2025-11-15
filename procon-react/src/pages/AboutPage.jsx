import React from 'react';
import PageHeader from '../components/PageHeader'; // Assuming you'll have a header for inner pages

const AboutPage = () => {
  return (
    <div className="min-h-screen pt-24 pb-16"> {/* Adjust padding top to clear header */}
      <PageHeader title="About Us" breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'About Us' }]} />
      <div className="container py-xl">
        <h2 className="text-3xl font-heading font-bold mb-md text-textDark">Our Story</h2>
        <p className="mb-md text-textDark">
          ProConnect Solutions was founded with a vision to bridge the gap between innovative ideas and digital reality.
          We are a team of passionate developers, designers, and strategists dedicated to delivering
          high-quality, user-centric digital solutions that drive growth and connect businesses with their audiences.
        </p>
        <p className="mb-md text-textDark">
          Our journey began in [Year] with a small team, fueled by a shared commitment to excellence.
          Today, we have grown into a full-service digital agency, trusted by clients across various
          industries for our expertise in web development, mobile app creation, UI/UX design,
          and digital strategy.
        </p>
        <p className="text-textDark">
          We believe in a collaborative approach, working closely with our clients
          from concept to launch to ensure every project not only meets but exceeds expectations.
          Our success is built on a foundation of creativity, technical proficiency, and unwavering dedication
          to client satisfaction.
        </p>
      </div>
    </div>
  );
};

export default AboutPage;