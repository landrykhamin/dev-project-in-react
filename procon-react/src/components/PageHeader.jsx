import React from 'react';
import { Link } from 'react-router-dom';

const PageHeader = ({ title, breadcrumbs }) => {
  return (
    <div className="bg-lightBg py-xl shadow-sm border-b border-border">
      <div className="container flex flex-col items-center text-center">
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-textDark mb-sm">
          {title}
        </h1>
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="breadcrumb">
            <ol className="flex space-x-2 text-textDark text-sm">
              {breadcrumbs.map((crumb, index) => (
                <li key={index} className="flex items-center">
                  {crumb.path ? (
                    <Link to={crumb.path} className="text-primary hover:underline">
                      {crumb.name}
                    </Link>
                  ) : (
                    <span className="text-gray-500">{crumb.name}</span>
                  )}
                  {index < breadcrumbs.length - 1 && (
                    <span className="mx-2 text-gray-400">/</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
      </div>
    </div>
  );
};

export default PageHeader;