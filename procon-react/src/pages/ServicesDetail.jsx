// src/pages/ServiceDetail.jsx
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import servicesData from '../data/servicesData'; // Import your service data
import PageHeader from '../components/PageHeader'; // Re-use the page header

const ServiceDetail = () => {
  const { id } = useParams(); // Get the 'id' from the URL parameter

  // Find the service that matches the ID
  const service = servicesData.find(s => s.id === id);

  // If service not found, display a 404-like message or redirect
  if (!service) {
    return (
      <div className="min-h-screen pt-24 pb-16 flex flex-col items-center justify-center bg-lightBg text-textDark text-center">
        <h1 className="text-6xl font-heading font-bold text-primary mb-md">404</h1>
        <h2 className="text-3xl font-heading font-bold mb-lg">Service Not Found</h2>
        <p className="mb-xl text-lg">
          Sorry, we couldn't find the service you're looking for.
        </p>
        <Link to="/services" className="btn btn--primary">Back to Services</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <PageHeader
        title={service.title}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: service.title }
        ]}
      />

      <div className="container py-xl text-textDark">
        <div className="flex flex-col lg:flex-row gap-xl items-start">
          {/* Service Icon and Brief */}
          <div className="lg:w-1/3 w-full bg-white p-lg rounded-lg shadow-lg text-center lg:sticky lg:top-28"> {/* sticky for larger screens */}
            <span className="text-7xl mb-md block">{service.icon}</span>
            <h2 className="text-3xl font-heading font-bold text-primary mb-md">{service.title}</h2>
            <p className="text-lg text-secondary mb-lg">{service.brief}</p>
            <Link to="/contact" className="btn btn--primary w-full">Get a Quote</Link>
          </div>

          {/* Service Full Description and Details */}
          <div className="lg:w-2/3 w-full">
            <p className="mb-lg text-base leading-relaxed">{service.fullDescription}</p>

            {service.benefits && service.benefits.length > 0 && (
              <div className="mb-lg">
                <h3 className="text-2xl font-heading font-semibold text-textDark mb-md">Key Benefits:</h3>
                <ul className="list-disc list-inside space-y-2 text-base">
                  {service.benefits.map((benefit, index) => (
                    <li key={index}>{benefit}</li>
                  ))}
                </ul>
              </div>
            )}

            {service.process && service.process.length > 0 && (
              <div className="mb-lg">
                <h3 className="text-2xl font-heading font-semibold text-textDark mb-md">Our Process:</h3>
                <ol className="list-decimal list-inside space-y-2 text-base">
                  {service.process.map((step, index) => (
                    <li key={index}>{step}</li>
                  ))}
                </ol>
              </div>
            )}

            {service.faqs && service.faqs.length > 0 && (
              <div className="mb-lg">
                <h3 className="text-2xl font-heading font-semibold text-textDark mb-md">FAQs:</h3>
                <div className="space-y-4">
                  {service.faqs.map((faq, index) => (
                    <div key={index} className="bg-lightBg p-md rounded-md">
                      <h4 className="font-heading font-semibold text-lg text-primary mb-xs">{faq.question}</h4>
                      <p className="text-base text-secondary">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <Link to="/services" className="btn btn--secondary mt-md">← Back to Services</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;