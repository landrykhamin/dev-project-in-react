// src/data/servicesData.js

const servicesData = [
  {
    id: 'web-development',
    title: 'Web Development',
    icon: '💻', // Using emoji for simplicity, could be SVG or Lucide icon
    brief: 'Crafting responsive, secure, and scalable web applications tailored to your unique business needs.',
    fullDescription: `Our web development services cover everything from simple static websites to complex enterprise-level web applications. We specialize in front-end development using modern frameworks like React, back-end development with Node.js, Python, or PHP, and robust database solutions. We ensure your website is not only visually appealing but also highly functional, secure, and optimized for performance across all devices.`,
    benefits: [
      'Customized solutions that align with your business goals.',
      'Scalable architecture for future growth.',
      'Enhanced user experience and engagement.',
      'SEO-friendly development for better visibility.'
    ],
    process: [
      'Discovery & Planning: Understanding your vision and requirements.',
      'Design & Prototyping: Creating wireframes and mockups.',
      'Development: Building the application with clean, efficient code.',
      'Testing & Quality Assurance: Ensuring bug-free and robust functionality.',
      'Deployment & Launch: Bringing your application to life.',
      'Maintenance & Support: Ongoing support and updates.'
    ],
    faqs: [
      { question: 'What technologies do you use?', answer: 'We primarily use React, Node.js, Express.js, MongoDB/PostgreSQL, and Tailwind CSS, but we adapt to project needs.' },
      { question: 'How long does a typical website take to build?', answer: 'Timelines vary based on complexity, but a standard corporate website can take 4-8 weeks.' }
    ]
  },
  {
    id: 'mobile-app-development',
    title: 'Mobile App Development',
    icon: '📱',
    brief: 'Crafting intuitive and high-performing mobile applications for iOS and Android platforms, ensuring a seamless user experience.',
    fullDescription: `We design and develop native and cross-platform mobile applications that stand out. Our expertise spans iOS (Swift/Objective-C) and Android (Kotlin/Java) native development, as well as cross-platform solutions using React Native. We focus on creating engaging user interfaces, robust backend integrations, and optimizing for performance to deliver apps that users love.`,
    benefits: [
      'Reach a wider audience on both iOS and Android.',
      'Enhanced user engagement through native features.',
      'Scalable and maintainable app architecture.',
      'Faster time-to-market with efficient development cycles.'
    ],
    process: [
      'Concept & Strategy: Defining app goals and features.',
      'UI/UX Design: Creating intuitive and appealing interfaces.',
      'Development: Building the app with clean, optimized code.',
      'Testing: Rigorous testing across devices and scenarios.',
      'Deployment: Publishing to app stores.',
      'Post-Launch Support: Updates and performance monitoring.'
    ],
    faqs: [
      { question: 'Do you develop for both iOS and Android?', answer: 'Yes, we develop native apps for both platforms and cross-platform solutions using React Native.' },
      { question: 'Can you integrate third-party APIs?', answer: 'Absolutely, we have extensive experience integrating various APIs for payments, social media, analytics, and more.' }
    ]
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    icon: '🎨',
    brief: 'Creating visually stunning and user-friendly interfaces that enhance user engagement and provide a delightful experience.',
    fullDescription: `Our UI/UX design process is centered around understanding your users and business goals. We create intuitive, aesthetically pleasing, and highly functional interfaces that not only look great but also provide an exceptional user experience, leading to higher engagement and conversions. From wireframing and prototyping to user testing and final design, we cover every aspect.`,
    benefits: [
      'Improved user satisfaction and retention.',
      'Higher conversion rates and business growth.',
      'Consistent brand identity across all digital touchpoints.',
      'Reduced development costs through clear design specifications.'
    ],
    process: [
      'User Research: Understanding target audience and needs.',
      'Wireframing & Prototyping: Sketching and interactive mockups.',
      'Usability Testing: Gathering feedback and iterating.',
      'Visual Design: Crafting the final look and feel.',
      'Design System Creation: Ensuring consistency and scalability.'
    ],
    faqs: [
      { question: 'What tools do you use for UI/UX design?', answer: 'We primarily use Figma, Sketch, Adobe XD, and Miro for collaborative design and prototyping.' },
      { question: 'Do you provide design systems?', answer: 'Yes, for larger projects, we can develop comprehensive design systems to ensure consistency and efficiency.' }
    ]
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    icon: '📈',
    brief: 'Strategic digital marketing services including SEO, social media marketing, and content creation to boost your online visibility.',
    fullDescription: `Our digital marketing strategies are designed to increase your online visibility, drive targeted traffic, and generate leads. We offer comprehensive services including Search Engine Optimization (SEO), Social Media Marketing (SMM), Content Marketing, Email Marketing, and Paid Advertising (PPC). We analyze market trends and competitor strategies to craft campaigns that deliver measurable results.`,
    benefits: [
      'Increased brand awareness and online visibility.',
      'Higher organic search rankings and website traffic.',
      'Improved lead generation and conversion rates.',
      'Measurable ROI from marketing campaigns.'
    ],
    process: [
      'Strategy Development: Defining goals and target audience.',
      'Keyword Research & SEO Audit: Optimizing for search engines.',
      'Content Creation: Developing engaging and relevant content.',
      'Campaign Management: Executing and monitoring campaigns.',
      'Performance Analysis: Tracking metrics and optimizing.'
    ],
    faqs: [
      { question: 'How long does it take to see SEO results?', answer: 'SEO is a long-term strategy; significant results typically appear within 4-6 months, but improvements can be seen earlier.' },
      { question: 'Do you manage social media ads?', answer: 'Yes, we manage paid ad campaigns on platforms like Facebook, Instagram, Google, and LinkedIn.' }
    ]
  },
  {
    id: 'custom-software',
    title: 'Custom Software Development',
    icon: '⚙️',
    brief: 'Building bespoke software solutions tailored to automate your business processes and meet unique operational needs.',
    fullDescription: `When off-the-shelf solutions don't fit, our custom software development services provide tailor-made applications designed to streamline your operations, improve efficiency, and give you a competitive edge. We build robust, scalable, and secure software from concept to deployment.`,
    benefits: [
      'Solutions perfectly aligned with your unique business processes.',
      'Increased operational efficiency and cost savings.',
      'Scalable and future-proof applications.',
      'Enhanced data security and compliance.'
    ],
    process: [
      'Requirements Gathering: In-depth analysis of your needs.',
      'Architecture Design: Planning the software structure.',
      'Development: Agile development cycles.',
      'Testing & QA: Rigorous testing for quality.',
      'Deployment: Seamless integration into your environment.',
      'Support & Evolution: Ongoing maintenance and feature enhancements.'
    ],
    faqs: [
      { question: 'What kind of custom software do you develop?', answer: 'We develop a wide range including CRM systems, ERP solutions, internal tools, and specialized industry applications.' },
      { question: 'How do you ensure software security?', answer: 'We follow industry best practices for secure coding, conduct regular security audits, and implement robust authentication and authorization mechanisms.' }
    ]
  },
  {
    id: 'consulting',
    title: 'IT Consulting & Strategy',
    icon: '🧠',
    brief: 'Providing expert guidance and strategic insights to optimize your technology infrastructure and digital roadmap.',
    fullDescription: `Our IT consulting services help businesses leverage technology to achieve their strategic objectives. We provide expert guidance on technology stack selection, digital transformation strategies, cloud migration, cybersecurity, and IT infrastructure optimization. Our goal is to empower your business with the right technology solutions.`,
    benefits: [
      'Clear technology roadmap aligned with business goals.',
      'Optimized IT infrastructure and reduced operational costs.',
      'Enhanced cybersecurity posture.',
      'Informed decision-making on technology investments.'
    ],
    process: [
      'Assessment: Analyzing current IT landscape and challenges.',
      'Strategy Development: Crafting a tailored technology roadmap.',
      'Implementation Guidance: Supporting execution of strategies.',
      'Performance Review: Monitoring and optimizing outcomes.'
    ],
    faqs: [
      { question: 'What industries do you consult for?', answer: 'We consult for a diverse range of industries, including finance, healthcare, retail, and manufacturing.' },
      { question: 'Can you help with cloud migration?', answer: 'Yes, we have expertise in cloud strategy, migration, and optimization for major cloud providers like AWS, Azure, and Google Cloud.' }
    ]
  }
];

export default servicesData;