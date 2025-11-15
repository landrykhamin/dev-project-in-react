import React from 'react';

const ContactSection = () => {
  return (
    <section id="contact" className="contact-section py-xxl bg-darkBg text-textLight">
      <div className="container contact__container flex flex-col md:flex-row gap-xl items-center md:items-start">
        <div className="contact__info-block flex-1 text-center md:text-left">
          <h2 className="section__title section__title--left text-3xl md:text-4xl lg:text-5xl font-bold text-textLight mb-sm">Get in Touch</h2>
          <div className="section__line section__line--left w-[60px] h-[4px] bg-textLight rounded mx-auto md:mx-0 mb-xl"></div>
          <p className="contact__intro text-base md:text-lg text-white/[0.85] mb-lg">
            Have a question or a project in mind? We'd love to hear from you.
            Fill out the form or reach us directly.
          </p>
          <div className="contact__detail-list list-none">
            <div className="contact__detail-item flex items-center justify-center md:justify-start mb-md text-base text-white/[0.9]">
              <span className="icon text-2xl mr-sm text-accent">📞</span>
              <p>+256 776 050 007</p>
            </div>
            <div className="contact__detail-item flex items-center justify-center md:justify-start mb-md text-base text-white/[0.9]">
              <span className="icon text-2xl mr-sm text-accent">📧</span>
              <p>info@proconnect.com</p>
            </div>
            <div className="contact__detail-item flex items-center justify-center md:justify-start mb-md text-base text-white/[0.9]">
              <span className="icon text-2xl mr-sm text-accent">📍</span>
              <p>Innovation Hub, Kampala, Uganda</p>
            </div>
          </div>
        </div>
        <div className="contact__form-block flex-1 w-full max-w-[500px]">
          <form action="#" method="POST" className="contact-form flex flex-col gap-sm bg-white/[0.1] p-lg rounded-md shadow-xl">
            <div className="form-group mb-xs">
              <label htmlFor="name" className="sr-only">Your Name</label> {/* Tailwind's sr-only for visually-hidden */}
              <input type="text" id="name" name="name" placeholder="Your Name" required className="w-full p-md border border-white/[0.3] rounded-sm bg-white/[0.05] text-textLight text-base outline-none transition-colors duration-200 focus:border-primary focus:bg-white/[0.1]" />
            </div>
            <div className="form-group mb-xs">
              <label htmlFor="email" className="sr-only">Your Email</label>
              <input type="email" id="email" name="email" placeholder="Your Email" required className="w-full p-md border border-white/[0.3] rounded-sm bg-white/[0.05] text-textLight text-base outline-none transition-colors duration-200 focus:border-primary focus:bg-white/[0.1]" />
            </div>
            <div className="form-group mb-xs">
              <label htmlFor="subject" className="sr-only">Subject</label>
              <input type="text" id="subject" name="subject" placeholder="Subject" className="w-full p-md border border-white/[0.3] rounded-sm bg-white/[0.05] text-textLight text-base outline-none transition-colors duration-200 focus:border-primary focus:bg-white/[0.1]" />
            </div>
            <div className="form-group mb-xs">
              <label htmlFor="message" className="sr-only">Your Message</label>
              <textarea id="message" name="message" rows="6" placeholder="Your Message" required className="w-full p-md border border-white/[0.3] rounded-sm bg-white/[0.05] text-textLight text-base outline-none transition-colors duration-200 focus:border-primary focus:bg-white/[0.1] resize-y min-h-[120px]"></textarea>
            </div>
            <button type="submit" className="btn btn--submit bg-primary text-textLight self-end w-full md:w-auto hover:bg-blue-700">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;