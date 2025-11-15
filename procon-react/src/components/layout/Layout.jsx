import React from 'react';
import Header from './Header'; // Import the Header component
import Footer from './Footer'; // Import the Footer component

const Layout = ({ children }) => {
  return (
    // The main app container: flex column to push footer to bottom
    <div className="flex flex-col min-h-screen">
      <Header /> {/* Our consistent header */}

      {/* Main content area: grows to fill available space */}
      <main className="flex-grow">
        {children} {/* This prop will render the page content (e.g., Home, About) */}
      </main>

      <Footer /> {/* Our consistent footer */}
    </div>
  );
};

export default Layout;