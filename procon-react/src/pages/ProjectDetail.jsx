// src/pages/ProjectDetail.jsx
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import projectsData from '../data/projectsData'; // Import your project data
import PageHeader from '../components/PageHeader'; // Re-use the page header

const ProjectDetail = () => {
  const { id } = useParams(); // Get the 'id' from the URL parameter

  // Find the project that matches the ID
  const project = projectsData.find(p => p.id === id);

  // If project not found, display a 404-like message or redirect
  if (!project) {
    return (
      <div className="min-h-screen pt-24 pb-16 flex flex-col items-center justify-center bg-lightBg text-textDark text-center">
        <h1 className="text-6xl font-heading font-bold text-primary mb-md">404</h1>
        <h2 className="text-3xl font-heading font-bold mb-lg">Project Not Found</h2>
        <p className="mb-xl text-lg">
          Sorry, we couldn't find the project you're looking for.
        </p>
        <Link to="/portfolio" className="btn btn--primary">Back to Portfolio</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <PageHeader
        title={project.title}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Portfolio', path: '/portfolio' },
          { name: project.title }
        ]}
      />

      <div className="container py-xl">
        <div className="flex flex-col lg:flex-row gap-xl items-start">
          {/* Project Image / Gallery */}
          <div className="lg:w-1/2 w-full flex flex-col gap-md">
            <img src={project.image} alt={project.title} className="w-full h-[400px] object-cover rounded-lg shadow-lg mb-md" />
            {project.gallery && project.gallery.length > 1 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-md">
                {project.gallery.map((imgSrc, index) => (
                  <img key={index} src={imgSrc} alt={`${project.title} - ${index + 1}`} className="w-full h-32 object-cover rounded-md shadow-sm cursor-pointer hover:opacity-80 transition-opacity" />
                ))}
              </div>
            )}
          </div>

          {/* Project Details */}
          <div className="lg:w-1/2 w-full text-textDark">
            <h2 className="text-4xl font-heading font-bold text-primary mb-md">{project.title}</h2>
            <p className="text-lg text-secondary mb-lg">{project.category} | {project.year}</p>

            <p className="mb-md text-base leading-relaxed">{project.fullDescription}</p>

            {project.client && (
              <p className="mb-md text-base leading-relaxed"><strong>Client:</strong> {project.client}</p>
            )}

            {project.technologies && project.technologies.length > 0 && (
              <div className="mb-lg">
                <h3 className="text-xl font-heading font-semibold text-textDark mb-sm">Technologies Used:</h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="bg-primary/[0.1] text-primary text-sm font-medium px-3 py-1 rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {project.challenges && project.challenges.length > 0 && (
              <div className="mb-lg">
                <h3 className="text-xl font-heading font-semibold text-textDark mb-sm">Challenges:</h3>
                <ul className="list-disc list-inside space-y-1 text-base">
                  {project.challenges.map((challenge, index) => (
                    <li key={index}>{challenge}</li>
                  ))}
                </ul>
              </div>
            )}

            {project.solutions && project.solutions.length > 0 && (
              <div className="mb-lg">
                <h3 className="text-xl font-heading font-semibold text-textDark mb-sm">Solutions Implemented:</h3>
                <ul className="list-disc list-inside space-y-1 text-base">
                  {project.solutions.map((solution, index) => (
                    <li key={index}>{solution}</li>
                  ))}
                </ul>
              </div>
            )}

            {project.results && project.results.length > 0 && (
              <div className="mb-lg">
                <h3 className="text-xl font-heading font-semibold text-textDark mb-sm">Key Results:</h3>
                <ul className="list-disc list-inside space-y-1 text-base">
                  {project.results.map((result, index) => (
                    <li key={index}>{result}</li>
                  ))}
                </ul>
              </div>
            )}

            <Link to="/portfolio" className="btn btn--secondary mt-md">← Back to Portfolio</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;