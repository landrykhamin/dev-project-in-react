import React from 'react';
import { Link } from 'react-router-dom';
import aboutUsImage from '../assets/About us.jpg'; // Import your about image

const AboutSection = () => {
  return (
    <section id="about" className="about-section py-xxl bg-textLight">
      <div className="container about__container flex flex-col md:flex-row gap-xl items-center md:items-start text-center md:text-left">
        <div className="about__content flex-1 max-w-full md:max-w-[55%]">
          <h2 className="section__title section__title--left text-3xl md:text-4xl lg:text-5xl font-bold text-textDark mb-sm">About ProConnect Solutions</h2>
          <div className="section__line section__line--left w-[60px] h-[4px] bg-primary rounded mx-auto md:mx-0 mb-xl"></div>
          <p className="about__text-lead text-lg font-semibold text-primary mb-md leading-tight">
            Founded on the principles of innovation and excellence, ProConnect Solutions
            is a leading digital agency dedicated to transforming businesses through technology.
          </p>
          <p className="about__text text-base text-secondary mb-md">
            Our journey began with a simple belief: that every business, regardless of size,
            deserves a powerful and effective online presence. We specialize in bespoke
            web development, intuitive UI/UX design, and strategic digital marketing,
            crafting solutions that are not only visually stunning but also highly functional
            and performance-driven.
          </p>
          <p className="about__text text-base text-secondary mb-md">
            At ProConnect, we pride ourselves on a transparent and collaborative process.
            From initial concept to final deployment, we work hand-in-hand with our clients,
            ensuring every detail aligns with their goals and objectives. Our passion for
            technology and commitment to client success sets us apart.
          </p>
          <Link to="/contact" className="btn btn--light mt-md">Get in Touch</Link>
        </div>
        <div className="about__image flex-1 w-full max-w-[500px] md:max-w-[40%]">
          <img src={aboutUsImage} alt="Team members collaboratively working on a project in a modern office, representing teamwork and innovation." className="rounded-lg shadow-xl" />
        </div>
      </div>
    </section>
  );
};

export default AboutSection;