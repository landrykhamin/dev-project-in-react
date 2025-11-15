import React from 'react';
import { Link } from 'react-router-dom';

// Assuming your images are directly in 'src/assets/' as per previous discussion:
import proj1 from '../assets/projects/proj1.jpg';
import proj2 from '../assets/projects/proj2.jpg';
import proj4 from '../assets/projects/proj4.jpg'; // Using proj4 as per original project

const PortfolioSection = () => {
  return (
    <section id="portfolio" className="portfolio-section py-xxl bg-textLight">
      <div className="container">
        <h2 className="section__title text-3xl md:text-4xl lg:text-5xl font-bold text-textDark mb-sm">Our Latest Work</h2>
        <div className="section__line w-[60px] h-[4px] bg-primary rounded mx-auto mb-xl"></div>
        <div className="portfolio__grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">

          {/* Portfolio Item 1 */}
          <div className="portfolio__item relative rounded-md overflow-hidden shadow-lg group"> {/* <- The 'group' class is essential here */}
            <img
              src={proj1}
              alt="Modern corporate website design showcasing responsive layout."
              className="w-full h-[250px] object-cover block transition-transform duration-300 group-hover:scale-105" // <- 'group-hover:scale-105'
            />
            {/* The overlay appears on hover */}
            <div className="portfolio__overlay absolute inset-0 bg-primary/[0.85] text-textLight
                          flex flex-col justify-center items-center text-center p-md
                          opacity-0 transition-opacity duration-300 group-hover:opacity-100"> {/* <- 'group-hover:opacity-100' */}
              <h3 className="font-heading text-2xl mb-xs">Corporate Website</h3>
              <p className="text-sm text-white/[0.8] mb-md">Web Design, Development</p>
              <Link
                to="/portfolio/corporate-website"
                className="view-project-btn inline-block bg-textLight text-primary py-sm px-md rounded-sm
                           font-semibold text-sm transition-colors duration-200 hover:bg-accent hover:text-textLight"
                aria-label="View Corporate Website project"
              >
                View Project
              </Link>
            </div>
          </div>

          {/* Portfolio Item 2 */}
          <div className="portfolio__item relative rounded-md overflow-hidden shadow-lg group">
            <img
              src={proj2}
              alt="Mobile e-commerce application interface with product listings."
              className="w-full h-[250px] object-cover block transition-transform duration-300 group-hover:scale-105"
            />
            <div className="portfolio__overlay absolute inset-0 bg-primary/[0.85] text-textLight
                          flex flex-col justify-center items-center text-center p-md
                          opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <h3 className="font-heading text-2xl mb-xs">E-commerce App</h3>
              <p className="text-sm text-white/[0.8] mb-md">UI/UX Design, Mobile Development</p>
              <Link
                to="/portfolio/e-commerce-app"
                className="view-project-btn inline-block bg-textLight text-primary py-sm px-md rounded-sm
                           font-semibold text-sm transition-colors duration-200 hover:bg-accent hover:text-textLight"
                aria-label="View E-commerce App project"
              >
                View Project
              </Link>
            </div>
          </div>

          {/* Portfolio Item 3 */}
          <div className="portfolio__item relative rounded-md overflow-hidden shadow-lg group">
            <img
              src={proj4}
              alt="Data visualization dashboard for business intelligence."
              className="w-full h-[250px] object-cover block transition-transform duration-300 group-hover:scale-105"
            />
            <div className="portfolio__overlay absolute inset-0 bg-primary/[0.85] text-textLight
                          flex flex-col justify-center items-center text-center p-md
                          opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <h3 className="font-heading text-2xl mb-xs">Data Dashboard</h3>
              <p className="text-sm text-white/[0.8] mb-md">Data Visualization, Custom Software</p>
              <Link
                to="/portfolio/data-dashboard"
                className="view-project-btn inline-block bg-textLight text-primary py-sm px-md rounded-sm
                           font-semibold text-sm transition-colors duration-200 hover:bg-accent hover:text-textLight"
                aria-label="View Data Dashboard project"
              >
                View Project
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;