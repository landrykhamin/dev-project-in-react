import React from 'react';
import PageHeader from '../components/PageHeader'; // Re-using the page header component
import { Link } from 'react-router-dom';

// Import images for portfolio items (adjust paths if different)
// Assuming they are in src/assets/ as per previous discussion
import proj1 from '../assets/projects/proj1.jpg';
import proj2 from '../assets/projects/proj2.jpg';
import proj3 from '../assets/projects/proj3.jpg'; // Assuming you have a proj3.jpg
import proj4 from '../assets/projects/proj4.jpg';
import proj5 from '../assets/projects/proj5.jpg'; // Add more as needed
import proj6 from '../assets/projects/proj6.jpg'; // Add more as needed


// Dummy project data (you can expand this later from a JSON file or API)
const projects = [
  {
    id: 'corporate-website',
    title: 'Corporate Website',
    category: 'Web Design, Development',
    image: proj1,
    description: 'A responsive and modern corporate website designed to enhance online presence and user engagement.'
  },
  {
    id: 'e-commerce-app',
    title: 'E-commerce App',
    category: 'UI/UX Design, Mobile Development',
    image: proj2,
    description: 'An intuitive and feature-rich mobile e-commerce application for seamless shopping experiences on iOS and Android.'
  },
  {
    id: 'data-dashboard',
    title: 'Data Dashboard',
    category: 'Data Visualization, Custom Software',
    image: proj4, // Using proj4 as in your HomePage Portfolio Section
    description: 'Interactive data visualization dashboard providing critical business insights through real-time analytics.'
  },
  {
    id: 'branding-identity',
    title: 'Branding & Identity',
    category: 'Graphic Design, Branding',
    image: proj3, // Example of another project image
    description: 'Comprehensive branding and identity development for a startup, including logo, guidelines, and marketing collateral.'
  },
  {
    id: 'mobile-game',
    title: 'Mobile Game Development',
    category: 'Game Development, UI/UX',
    image: proj5, // Example
    description: 'Development of an engaging puzzle game for mobile platforms with addictive gameplay and vibrant graphics.'
  },
  {
    id: 'cms-integration',
    title: 'CMS Integration',
    category: 'Web Development, CMS',
    image: proj6, // Example
    description: 'Seamless integration of a powerful Content Management System to streamline content updates and website management.'
  },
];

const PortfolioPage = () => {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <PageHeader title="Our Portfolio" breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Portfolio' }]} />
      <div className="container py-xl">
        <h2 className="text-3xl font-heading font-bold mb-md text-textDark">Explore Our Projects</h2>
        <p className="mb-xl text-textDark">
          Here's a deeper look into the diverse range of projects we've delivered, showcasing our expertise
          in design, development, and digital innovation.
        </p>

        <div className="portfolio__grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
          {projects.map((project) => (
            <div key={project.id} className="portfolio__item relative rounded-md overflow-hidden shadow-lg group">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-[250px] object-cover block transition-transform duration-300 group-hover:scale-105"
              />
              <div className="portfolio__overlay absolute inset-0 bg-primary/[0.85] text-textLight
                            flex flex-col justify-center items-center text-center p-md
                            opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <h3 className="font-heading text-2xl mb-xs">{project.title}</h3>
                <p className="text-sm text-white/[0.8] mb-md">{project.category}</p>
                {/* Link to a potential individual project page */}
                <Link
                  to={`/portfolio/${project.id}`}
                  className="view-project-btn inline-block bg-textLight text-primary py-sm px-md rounded-sm
                             font-semibold text-sm transition-colors duration-200 hover:bg-accent hover:text-textLight"
                  aria-label={`View ${project.title} project`}
                >
                  View Project
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Optional: Add a call to action or load more button */}
        <div className="text-center mt-xl">
          <Link to="/contact" className="btn btn--secondary">Start Your Project Today</Link>
        </div>
      </div>
    </div>
  );
};

export default PortfolioPage;