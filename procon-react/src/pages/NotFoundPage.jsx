import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <div className="min-h-screen pt-24 pb-16 flex flex-col items-center justify-center bg-lightBg text-textDark text-center">
      <h1 className="text-6xl font-heading font-bold text-primary mb-md">404</h1>
      <h2 className="text-3xl font-heading font-bold mb-lg">Page Not Found</h2>
      <p className="mb-xl text-lg">
        Oops! The page you're looking for does not exist.
      </p>
      <Link to="/" className="btn btn--primary">Go to Homepage</Link>
    </div>
  );
};

export default NotFoundPage;