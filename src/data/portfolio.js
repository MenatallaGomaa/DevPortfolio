// Portfolio data – edit this file to update your site

export const profile = {
  name: 'Menatalla Gomaa',
  tagline: 'Building performant, accessible web experiences.',
  location: 'Germany',
  email: 'minafathi98@gmail.com',
  linkedin: 'https://www.linkedin.com/in/menatalla-gomaa-0703mg/',
  github: 'https://github.com/MenatallaGomaa',
  title: 'Frontend Engineer',
  stack: 'SvelteKit · TypeScript · React',
  image: '/Linkedin Pic.jpeg',
  cvUrl: '/menatalla-gomaa-cv.pdf',
}

export const about = {
  headline: 'About me',
  lead: "I'm Mena — a frontend-leaning engineer who loves turning messy, real-world problems into clear, usable web experiences.",
  paragraphs: [
    "The web never stands still: problems evolve, tools improve, and there's always room to build something that actually helps. What drives me is solving real problems and seeing my work create impact beyond the screen.",
    "I moved into tech from sales, and that background still shapes how I work — strong product sense, clear communication, and a user-first lens on everything I build. I thrive in teams where ideas get challenged, refined, and turned into thoughtful, scalable solutions.",
    "I'm fluent in German and English and at ease in diverse, international teams. Curiosity, adaptability, and a habit of continuous learning sit at the heart of how I grow as an engineer.",
    "Right now I'm focused on building modern web applications with clean architecture, strong UX, and maintainable code — and I'm always curious about what's next.",
  ],
  skillsFocusTitle: 'Skills & Focus',
  skillsFocus: [
    { icon: '⚡', label: 'Frontend & Full-Stack Web Development' },
    { icon: '🧪', label: 'Testing, Debugging & Code Quality' },
    { icon: '🚀', label: 'Deployment, Tooling & Version Control (Git)' },
    { icon: '🧠', label: 'Problem Solving & Analytical Thinking' },
    { icon: '🤝', label: 'Collaboration, Communication & Teamwork' },
    { icon: '🎨', label: 'UX Awareness & Creative Thinking' },
    { icon: '📈', label: 'Ownership, Proactivity & Continuous Learning' },
    { icon: '♿', label: 'Accessibility & Inclusive Design' },
  ],
}

export const experience = [
  { role: 'Frontend Engineer', company: 'Mercanis', period: 'Feb 2026 – Present', logo: '/companies/mercanis.png', description: ["Ship core product features end to end in SvelteKit, TypeScript and Tailwind, from ticket to production.", "Extend and refactor a modular frontend architecture so new features plug in cleanly as the product scales.", "Raise code quality through code reviews, pair programming and Jest/Playwright tests.", "Deliver performance, accessibility and developer-experience improvements across the product."], tags: ['Svelte', 'TypeScript', 'Tailwind CSS', 'Vite', 'Jest', 'Playwright', 'Figma', 'Jira', 'GitLab', 'CI/CD', 'Sprint Planning'] },
  { role: 'Frontend Developer', company: 'BudnBed', period: 'Nov 2025 – Jan 2026', logo: '/companies/budnbed.png', description: ["Took core product features from early concept to production for a student-to-student stays and hangouts platform.", "Designed trust-first UX flows that make booking and meeting other students feel safe and simple.", "Partnered directly with product and design to turn the startup’s vision into clear, intuitive interfaces.", "Laid scalable React foundations so the frontend can grow with the product while staying fast and accessible."], tags: ['React', 'JavaScript', 'APIs', 'UX Design', 'Startup', 'Product Development', 'Design Collaboration', 'Scalable Frontend'] },
  { role: 'Junior Frontend Developer', company: 'LEAP Digital Marketing GmbH', period: 'Apr 2025 – Jul 2025', logo: '/companies/leap.png', description: ["Built and launched A/B and multivariate tests in Kameleoon on large-scale e-commerce sites, turning results into concrete UX improvements.", "Developed frontend features in JavaScript, HTML and CSS for high-traffic online shops.", "Implemented tracking and personalisation logic that improved user journeys and engagement.", "Worked with UX designers, analysts and CRO managers in an agile team to prioritise tests with measurable business impact.", "Improved performance and accessibility and resolved client-side bugs, keeping experiments stable in production."], tags: ['JavaScript', 'HTML', 'CSS', 'Kameleoon', 'E-Commerce', 'A/B Testing', 'Jira', 'Confluence'] },
  { role: 'Full-Stack Development Instructor', company: 'ReDI School of Digital Integration', period: 'Sep 2024 – Dec 2024', logo: '/companies/redi.png', description: ["Taught full-stack web development (HTML, CSS, JavaScript, React) to women with forced migration backgrounds, preparing them to enter the tech industry.", "Mentored students through their own career changes, drawing on my move from sales into development.", "Worked with a volunteer team to run a supportive, inclusive classroom."], tags: ['Teaching', 'React', 'JavaScript', 'HTML', 'CSS', 'Mentoring', 'Full-Stack', 'Curriculum Design'] },
  { role: 'Software Developer', company: 'COLNEO GmbH', period: 'Aug 2024 – Oct 2024', logo: '/companies/colneo.png', description: ["Turned Figma designs into responsive, pixel-perfect interfaces.", "Integrated REST APIs for stable, efficient data flow between frontend and backend.", "Applied modern JavaScript best practices, leaving the codebase cleaner and easier to maintain."], tags: ['JavaScript', 'Figma', 'Vue'] },
  { role: 'Full Stack Developer', company: 'Freelance', period: 'Jan 2024 – Jul 2024', logo: '/companies/freelance.png', description: "Delivered full-stack web projects with React, Node.js and REST APIs, from requirements to deployment.", tags: ['Full-Stack', 'JavaScript', 'React', 'Node.js', 'APIs', 'Git', 'Responsive Web'] },
  { role: 'Sales Support Associate', company: 'SoftwareOne', period: 'Apr 2023 – Sep 2023', logo: '/companies/softwareone.png', description: ["Kept B2B sales moving by handling order processing, quotes and documentation for the sales team.", "Managed workflows and tickets in Microsoft Dynamics NAV (ERP) and ServiceNow.", "Served as primary customer contact and maintained the sales data used for decision-making."], tags: ['Sales Coordination', 'ServiceNow', 'Microsoft Azure', 'CRM', 'B2B', 'Pre-Sales Support', 'Cloud Computing', 'SLA'] },
  { role: 'Sales Representative', company: 'Pathus Beteiligungsgesellschaft GmbH', period: 'Aug 2019 – Mar 2023', logo: '/companies/pathus.png', description: ["Consistently met and exceeded sales targets through consultative selling and upselling.", "Created a positive in-store experience by advising customers and resolving concerns quickly.", "Supported store operations through visual merchandising and inventory management."], tags: ['Customer Service', 'Sales & Negotiation', 'Team Management', 'Problem Solving', 'Inventory Control', 'Visual Merchandising'] },
]

export const education = [
  {
    institution: 'Ironhack',
    program: 'Remote Bootcamp, Full Stack Web Development Program',
    period: 'Oct 2023 – Dec 2023',
    logo: '/education/ironhack.png',
    description: [
      'Honed skills in frontend technologies (HTML, CSS, JavaScript ES6) and React for dynamic, responsive UIs. On the backend, mastered Express.js, Node.js, and MongoDB; used Axios for data communication.',
      'Used Git and GitHub for version control. Gained expertise in TypeScript, JSON, JWT, OOP, and the MERN stack. Ensured responsive design, worked with APIs, tested with Postman. Used Bootstrap and Mongoose ODM.',
      'Demonstrated strong problem-solving and collaborated effectively in a team with clear communication.',
    ],
    tags: ['TypeScript', 'React', 'Node.js', 'MongoDB', 'Express', 'MERN', 'Git', 'REST APIs'],
  },
  {
    institution: 'Susanna-Eger-Schule Leipzig',
    program: 'Accounting and Business Management',
    period: 'Sep 2019 – Jun 2022',
    logo: '/education/susanna-eger-schule.png',
    description: 'Acquired expertise in strategic management, corporate leadership, and organisational development. Developed skills to manage corporate finances and make informed, data-driven business decisions.',
    tags: ['Microsoft Office', 'Business Management', 'Strategic Management'],
  },
]

export const projects = [
  {
    title: 'Bella Biladi Delivery Platform',
    description: 'Full-stack food delivery platform for Bella Biladi restaurant in Leipzig. Real-time driver GPS tracking with WebSocket, interactive menu with cart, admin dashboard for order management and PDF tickets, driver portal with location sharing and route optimization, secure checkout with address validation and dynamic delivery fees.',
    link: 'https://github.com/MenatallaGomaa/Bella-Biladi-Delivery',
    liveUrl: 'https://bellabiladi-lieferservice.netlify.app/home',
    image: '/projects/bella-biladi-delivery.png',
    tags: ['React 19', 'Node.js', 'Express.js', 'MongoDB', 'Socket.io', 'Leaflet.js', 'Tailwind CSS'],
  },
  {
    title: 'Bella Biladi Pizzeria',
    description: 'Fully responsive website for Bella Biladi Pizzeria with UI/UX from Figma, Node.js/Express backend for reservation inquiries, Google Maps API integration, and mobile optimization.',
    link: 'https://github.com/MenatallaGomaa/Bella',
    liveUrl: 'https://bellabiladipizzeria.com/',
    image: '/projects/bella-biladi-pizzeria.webp',
    tags: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express', 'Figma', 'Google Maps API'],
  },
  {
    title: 'DriveEase',
    description: 'Car rental web application with an intuitive UI and seamless booking experience. Implemented JWT authentication for secure user accounts.',
    link: 'https://github.com/MenatallaGomaa/DriveEase',
    liveUrl: 'https://main--driveease.netlify.app/',
    image: '/projects/driveease.webp',
    tags: ['React.js', 'Tailwind CSS', 'JWT'],
  },
  {
    title: 'Homyz Real Estate',
    description: 'Real estate site with an intuitive search to filter by location, price, and features. Detailed property listings with comprehensive info and images.',
    link: 'https://github.com/MenatallaGomaa/RealEstateWebsite',
    liveUrl: 'https://main--homyzrealestatewebsie.netlify.app/',
    image: '/projects/homyz.png',
    tags: ['React.js', 'JavaScript'],
  },
  {
    title: 'EvoGym',
    description: 'Fitness web application with a component-based architecture. TypeScript for static typing and reliability, responsive UI with Tailwind CSS.',
    link: 'https://github.com/MenatallaGomaa/EvoGym',
    liveUrl: 'https://evogymproject.netlify.app/',
    image: '/projects/evogym.webp',
    tags: ['TypeScript', 'React.js', 'Tailwind CSS'],
  },
]

export const certifications = [
  { title: 'ReDI Certificate of Volunteer Appreciation', file: 'volunteer-appreciation.pdf' },
  { title: 'A/B Testing Course and Certification', file: 'ab-testing-certification.pdf' },
  { title: 'Kameleoon Feature Experimentation Platform Essentials', file: 'kameleoon-feature-experimentation.pdf' },
  { title: 'Kameleoon Web Experimentation Platform Essentials', file: 'kameleoon-web-experimentation.pdf' },
  { title: 'Ironhack Full Stack Web Development', file: 'ironhack-certificate.pdf' },
]

export const skills = [
  { group: 'Frontend', items: ['JavaScript', 'TypeScript', 'React', 'SvelteKit', 'Vue.js', 'HTML5', 'CSS3', 'Tailwind CSS'] },
  { group: 'Backend', items: ['Node.js', 'Express', 'REST APIs', 'PostgreSQL', 'MongoDB', 'Mongoose', 'Socket.io', 'JWT Auth', 'AWS'] },
  { group: 'Testing & Tools', items: ['Jest', 'Playwright', 'Postman', 'Git', 'GitLab CI/CD', 'Figma', 'Jira'] },
  { group: 'Practices', items: ['Accessibility', 'Performance', 'Responsive Design', 'UX Design', 'A/B Testing', 'Code Review', 'Agile'] },
]
