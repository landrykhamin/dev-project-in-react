import React, { useState } from 'react';
import { Link } from 'react-router-dom'; // Import Link
import logo from '../../assets/logo.png'; // Make sure your logo path is correct

const Header = () => {
  const [isOpen, setIsOpen] = useState(false); // State for mobile menu

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-darkBg text-textLight py-md shadow-md z-[100]">
      <div className="container flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-xs">
          <img src={logo} alt="ProConnect Solutions Logo" className="h-8" />
          <span className="text-xl font-bold font-heading">ProConnect</span>
        </Link>

        {/* Mobile Menu Toggle (Hamburger) */}
        <button
          className="md:hidden text-textLight focus:outline-none"
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
        >
          {isOpen ? (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          ) : (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
          )}
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-lg">
          <Link to="/" className="hover:text-primary transition-colors duration-300">Home</Link>
          <Link to="/about" className="hover:text-primary transition-colors duration-300">About</Link>
          <Link to="/services" className="hover:text-primary transition-colors duration-300">Services</Link>
          <Link to="/portfolio" className="hover:text-primary transition-colors duration-300">Portfolio</Link>
          <Link to="/contact" >Contact Us</Link> {/* Example of using button class */}
        </nav>

        {/* Mobile Menu (Conditionally rendered) */}
        {isOpen && (
          <nav className="absolute top-full left-0 w-full bg-darkBg shadow-lg py-md flex flex-col items-center md:hidden">
            <Link to="/" className="block py-sm hover:text-primary transition-colors duration-300" onClick={toggleMenu}>Home</Link>
            <Link to="/about" className="block py-sm hover:text-primary transition-colors duration-300" onClick={toggleMenu}>About</Link>
            <Link to="/services" className="block py-sm hover:text-primary transition-colors duration-300" onClick={toggleMenu}>Services</Link>
            <Link to="/portfolio" className="block py-sm hover:text-primary transition-colors duration-300" onClick={toggleMenu}>Portfolio</Link>
            <Link to="/contact" className="btn btn--primary mt-md" onClick={toggleMenu}>Contact Us</Link>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;