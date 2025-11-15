import React from 'react';
import PageHeader from '../components/PageHeader';

const ContactPage = () => {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <PageHeader title="Contact Us" breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Contact Us' }]} />
      <div className="container py-xl">
        <h2 className="text-3xl font-heading font-bold mb-md text-textDark">Get In Touch</h2>
        <p className="mb-lg text-textDark">
          Have a project in mind or a question for us? We'd love to hear from you. Fill out the form below or reach us directly.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
          {/* Contact Form */}
          <div className="bg-white p-lg rounded-md shadow-md">
            <h3 className="text-2xl font-heading font-bold text-primary mb-lg">Send Us a Message</h3>
            <form className="space-y-md">
              <div>
                <label htmlFor="name" className="block text-textDark text-sm font-semibold mb-xs">Your Name</label>
                <input type="text" id="name" className="w-full p-md border border-border rounded-sm focus:outline-none focus:ring-2 focus:ring-primary" placeholder="John Doe" />
              </div>
              <div>
                <label htmlFor="email" className="block text-textDark text-sm font-semibold mb-xs">Your Email</label>
                <input type="email" id="email" className="w-full p-md border border-border rounded-sm focus:outline-none focus:ring-2 focus:ring-primary" placeholder="john.doe@example.com" />
              </div>
              <div>
                <label htmlFor="message" className="block text-textDark text-sm font-semibold mb-xs">Message</label>
                <textarea id="message" rows="5" className="w-full p-md border border-border rounded-sm focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Tell us about your project or query..."></textarea>
              </div>
              <button type="submit" className="btn btn--submit">Send Message</button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="bg-white p-lg rounded-md shadow-md text-textDark">
            <h3 className="text-2xl font-heading font-bold text-primary mb-lg">Contact Information</h3>
            <p className="mb-md"><strong>Email:</strong> info@proconnectsolutions.com</p>
            <p className="mb-md"><strong>Phone:</strong> +1 (123) 456-7890</p>
            <p className="mb-md"><strong>Address:</strong> 123 Digital Way, Innovation City, CA 90210</p>
            <div className="mt-xl">
              <h4 className="text-xl font-heading font-bold text-primary mb-md">Follow Us</h4>
              {/* Add social media icons here */}
              <div className="flex gap-md">
                <a href="#" className="text-primary hover:text-accent" aria-label="Facebook"><i className="fab fa-facebook-f text-2xl"></i></a>
                <a href="#" className="text-primary hover:text-accent" aria-label="Twitter"><i className="fab fa-twitter text-2xl"></i></a>
                <a href="#" className="text-primary hover:text-accent" aria-label="LinkedIn"><i className="fab fa-linkedin-in text-2xl"></i></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;