// src/data/projectsData.js

// Import project images (ensure these paths are correct relative to THIS file)
import proj1 from '../assets/projects/proj1.jpg';
import proj2 from '../assets/projects/proj2.jpg';
import proj3 from '../assets/projects/proj3.jpg';
import proj4 from '../assets/projects/proj4.jpg';
import proj5 from '../assets/projects/proj5.jpg';
import proj6 from '../assets/projects/proj6.jpg';

const projectsData = [
  {
    id: 'corporate-website',
    title: 'Modern Corporate Website',
    category: 'Web Design, Development',
    image: proj1,
    brief: 'A responsive and modern corporate website designed to enhance online presence and user engagement.',
    fullDescription: `This project involved the complete overhaul of a legacy corporate website, transforming it into a modern, responsive, and high-performing digital platform. We focused on intuitive navigation, a clean aesthetic, and robust backend integration to support their growing business needs. The new site significantly improved user engagement and conversion rates.`,
    technologies: ['React', 'Tailwind CSS', 'Node.js', 'MongoDB', 'AWS S3'],
    client: 'Global Innovations Inc.',
    year: '2024',
    challenges: [
      'Migrating large volumes of existing content without downtime.',
      'Ensuring cross-browser compatibility and optimal performance.',
      'Integrating with various third-party APIs for CRM and analytics.'
    ],
    solutions: [
      'Implemented a phased migration strategy using a custom content import tool.',
      'Optimized asset loading and utilized modern CSS techniques for performance.',
      'Developed a flexible API integration layer with robust error handling.'
    ],
    results: [
      '25% increase in organic traffic within 3 months.',
      '15% improvement in conversion rates.',
      'Reduced page load times by 40%.'
    ],
    // Add more images for a gallery if desired
    gallery: [proj1, proj3, proj5]
  },
  {
    id: 'e-commerce-app',
    title: 'Intuitive E-commerce Mobile App',
    category: 'UI/UX Design, Mobile Development',
    image: proj2,
    brief: 'An intuitive and feature-rich mobile e-commerce application for seamless shopping experiences on iOS and Android.',
    fullDescription: `We developed a native mobile e-commerce application from scratch, prioritizing user experience and performance. Features include personalized product recommendations, secure payment gateways, order tracking, and push notifications. The app provides a smooth and engaging shopping journey for users on both iOS and Android platforms.`,
    technologies: ['React Native', 'Firebase', 'Stripe API', 'Redux', 'Figma'],
    client: 'Fashion Forward Co.',
    year: '2023',
    challenges: [
      'Optimizing performance for a large product catalog.',
      'Ensuring secure and seamless payment processing across devices.',
      'Designing a consistent and intuitive UI/UX for diverse user demographics.'
    ],
    solutions: [
      'Implemented lazy loading and image optimization techniques.',
      'Integrated Stripe SDK for robust payment solutions.',
      'Conducted extensive user testing and iterative design based on feedback.'
    ],
    results: [
      'Achieved 4.8-star rating on app stores.',
      'Increased mobile sales by 30% within 6 months.',
      'Reduced cart abandonment rate by 10%.'
    ],
    gallery: [proj2, proj4, proj6]
  },
  {
    id: 'data-dashboard',
    title: 'Real-time Data Visualization Dashboard',
    category: 'Data Visualization, Custom Software',
    image: proj4,
    brief: 'Interactive data visualization dashboard providing critical business insights through real-time analytics.',
    fullDescription: `This project involved creating a sophisticated data dashboard for a logistics company, providing real-time insights into their operations. The dashboard features interactive charts, customizable reports, and predictive analytics, allowing stakeholders to make data-driven decisions swiftly.`,
    technologies: ['D3.js', 'React', 'Python (Flask)', 'PostgreSQL', 'WebSockets'],
    client: 'LogiTrack Solutions',
    year: '2024',
    challenges: [
      'Processing and visualizing large datasets in real-time.',
      'Ensuring data accuracy and security.',
      'Designing complex visualizations that are easy to interpret.'
    ],
    solutions: [
      'Implemented a highly optimized data pipeline with efficient database queries.',
      'Utilized robust authentication and encryption protocols.',
      'Conducted extensive UX research to simplify complex data representations.'
    ],
    results: [
      'Improved operational efficiency by 20%.',
      'Reduced manual reporting time by 75%.',
      'Enhanced decision-making speed for management.'
    ],
    gallery: [proj4, proj1, proj2]
  },
  {
    id: 'branding-identity',
    title: 'Comprehensive Branding & Identity',
    category: 'Graphic Design, Branding',
    image: proj3,
    brief: 'Comprehensive branding and identity development for a startup, including logo, guidelines, and marketing collateral.',
    fullDescription: `For a new tech startup, we crafted a complete brand identity from the ground up. This included logo design, color palettes, typography, brand guidelines, and various marketing collateral. The goal was to create a distinctive and memorable brand presence that resonated with their target audience.`,
    technologies: ['Adobe Illustrator', 'Adobe Photoshop', 'Figma', 'Brand Strategy'],
    client: 'InnovateX',
    year: '2023',
    challenges: [
      'Translating abstract company values into visual elements.',
      'Ensuring brand consistency across all touchpoints.',
      'Creating a scalable brand system for future growth.'
    ],
    solutions: [
      'Conducted in-depth workshops to define core brand values and messaging.',
      'Developed a modular design system for easy application.',
      'Provided comprehensive brand guidelines for internal and external use.'
    ],
    results: [
      'Increased brand recognition and recall in target market.',
      'Positive feedback from early adopters and investors.',
      'Streamlined future marketing material creation.'
    ],
    gallery: [proj3, proj5, proj1]
  },
  {
    id: 'mobile-game',
    title: 'Engaging Mobile Puzzle Game',
    category: 'Game Development, UI/UX',
    image: proj5,
    brief: 'Development of an engaging puzzle game for mobile platforms with addictive gameplay and vibrant graphics.',
    fullDescription: `We designed and developed a captivating mobile puzzle game, focusing on intuitive controls, challenging levels, and visually appealing graphics. The game incorporates a unique physics-based puzzle mechanism and social sharing features to enhance user engagement.`,
    technologies: ['Unity', 'C#', 'Blender', 'Photoshop', 'Firebase'],
    client: 'Playful Minds Studio',
    year: '2024',
    challenges: [
      'Optimizing game performance for various mobile devices.',
      'Balancing game difficulty to maintain player engagement.',
      'Implementing a robust in-app purchase system.'
    ],
    solutions: [
      'Utilized Unity\'s performance optimization tools and asset bundling.',
      'Conducted extensive playtesting and iterative level design.',
      'Integrated secure payment APIs and analytics for monetization.'
    ],
    results: [
      'Over 100,000 downloads in the first month.',
      'High user retention rates (7-day retention: 35%).',
      'Positive reviews highlighting addictive gameplay.'
    ],
    gallery: [proj5, proj6, proj2]
  },
  {
    id: 'cms-integration',
    title: 'Seamless CMS Integration',
    category: 'Web Development, CMS',
    image: proj6,
    brief: 'Seamless integration of a powerful Content Management System to streamline content updates and website management.',
    fullDescription: `This project involved integrating a custom Content Management System (CMS) with an existing corporate website, enabling non-technical users to easily update and manage website content. We focused on creating an intuitive backend interface and ensuring seamless data synchronization.`,
    technologies: ['WordPress (Custom Theme)', 'PHP', 'MySQL', 'REST API', 'JavaScript'],
    client: 'ContentFlow Solutions',
    year: '2023',
    challenges: [
      'Customizing CMS to fit unique business workflows.',
      'Ensuring data integrity during content synchronization.',
      'Providing a user-friendly interface for content editors.'
    ],
    solutions: [
      'Developed custom post types and fields tailored to client needs.',
      'Implemented robust data validation and backup procedures.',
      'Conducted comprehensive training sessions for content management teams.'
    ],
    results: [
      'Reduced content update time by 60%.',
      'Empowered marketing team to manage website content independently.',
      'Improved website maintainability and scalability.'
    ],
    gallery: [proj6, proj1, proj3]
  },
];

export default projectsData;