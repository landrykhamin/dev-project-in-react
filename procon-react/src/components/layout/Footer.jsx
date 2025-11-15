import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../../assets/logo.png'; // Verify your logo path

const Footer = () => {
  return (
    <footer className="bg-darkBg text-textLight py-xxl">
      <div className="container grid grid-cols-1 md:grid-cols-4 gap-lg">
        {/* About Section */}
        <div className="footer-col">
          <Link to="/" className="flex items-center gap-xs mb-md">
            <img src={logo} alt="ProConnect Solutions Logo" className="h-10" />
            <span className="text-xl font-bold font-heading">ProConnect</span>
          </Link>
          {/* Reduced paragraph text */}
          <p className="text-sm text-white/[0.7] mb-md">
            Your partner in digital innovation. We craft exceptional web and mobile experiences.
          </p>
          <div className="flex gap-md">
            <a href="#" className="text-white/[0.7] hover:text-primary transition-colors duration-300" aria-label="Facebook"><i className="fab fa-facebook-f text-lg"></i></a>
            <a href="#" className="text-white/[0.7] hover:text-primary transition-colors duration-300" aria-label="Twitter"><i className="fab fa-twitter text-lg"></i></a>
            <a href="#" className="text-white/[0.7] hover:text-primary transition-colors duration-300" aria-label="LinkedIn"><i className="fab fa-linkedin-in text-lg"></i></a>
            <a href="#" className="text-white/[0.7] hover:text-primary transition-colors duration-300" aria-label="Instagram"><i className="fab fa-instagram text-lg"></i></a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h3 className="text-lg font-heading font-semibold mb-md">Quick Links</h3>
          <ul className="space-y-sm">
            <li><Link to="/" className="text-white/[0.7] hover:text-primary transition-colors duration-300">Home</Link></li>
            <li><Link to="/about" className="text-white/[0.7] hover:text-primary transition-colors duration-300">About Us</Link></li>
            <li><Link to="/services" className="text-white/[0.7] hover:text-primary transition-colors duration-300">Services</Link></li>
            <li><Link to="/portfolio" className="text-white/[0.7] hover:text-primary transition-colors duration-300">Portfolio</Link></li>
            <li><Link to="/contact" className="text-white/[0.7] hover:text-primary transition-colors duration-300">Contact</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div className="footer-col">
          <h3 className="text-lg font-heading font-semibold mb-md">Our Services</h3>
          <ul className="space-y-sm">
            <li><Link to="/services/web-development" className="text-white/[0.7] hover:text-primary transition-colors duration-300">Web Development</Link></li>
            <li><Link to="/services/mobile-app-development" className="text-white/[0.7] hover:text-primary transition-colors duration-300">Mobile App Development</Link></li>
            <li><Link to="/services/ui-ux-design" className="text-white/[0.7] hover:text-primary transition-colors duration-300">UI/UX Design</Link></li>
            <li><Link to="/services/digital-marketing" className="text-white/[0.7] hover:text-primary transition-colors duration-300">Digital Marketing</Link></li>
            <li><Link to="/services/custom-software" className="text-white/[0.7] hover:text-primary transition-colors duration-300">Custom Software</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-col">
          <h3 className="text-lg font-heading font-semibold mb-md">Contact Us</h3>
          <ul className="space-y-sm text-white/[0.7]">
            <li><i className="fas fa-map-marker-alt mr-2"></i> 123 Digital Way, Innovation City, CA 90210</li>
            <li><i className="fas fa-phone mr-2"></i> +1 (123) 456-7890</li>
            <li><i className="fas fa-envelope mr-2"></i> info@proconnect.com</li>
          </ul>
        </div>
      </div>
      <div className="mt-xxl pt-md border-t border-white/[0.1] text-center text-white/[0.6] text-sm">
        <p>&copy; {new Date().getFullYear()} ProConnect Solutions. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;