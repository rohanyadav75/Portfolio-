import eCommerceImage from '../assets/E-commerce.jpg'

export const profile = {
  name: 'Rohan Yadav',
  role: 'Frontend Developer',
  tagline: 'React.js · JavaScript · MERN',
  location: 'Mumabi, Maharashtra, India',
  email: 'rohanraajnet97@gmail.com',
  phone: '+91 73979 19290',
  phoneHref: '+917397919290',
  linkedin: 'https://www.linkedin.com/in/rohan-rajnet-yadav-517a6a218/',
  linkedinLabel: 'linkedin.com/in/rohan-rajnet-yadav',
  github: 'https://github.com/rohanyadav75',
  githubLabel: 'github.com/rohanyadav75',
  resumeFile: '/files/Rohan_Yadav_Frontend_Developer_Resume.pdf',
  summary:
    'Frontend Developer with 3+ years of hands-on experience specializing in React.js, WordPress, and JavaScript — with a strong focus on responsive UI development, reusable component architecture, and REST API integration.',
}

export const about = {
  paragraphs: [
    'I build interfaces for a living, mostly in React. Three-plus years in, my focus has stayed the same: components that are easy to reuse, state that is easy to reason about, and pages that hold up on a slow connection and a small screen just as well as they do on a desktop monitor.',
    'Most of my recent work sits across e-commerce interfaces and dashboards, using Redux for state and REST APIs for data. I also work comfortably across the rest of the MERN stack — Node.js, Express.js, and MongoDB — when a project needs the full picture, and I still take on WordPress builds for clients who need something they can manage themselves.',
  ],
  stats: [
    { label: 'Experience', value: '3+ yrs' },
    { label: 'Specialization', value: 'React.js' },
    { label: 'Full stack', value: 'MERN' },
    { label: 'CMS work', value: 'WordPress' },
    { label: 'Focus', value: 'Responsive UI' },
  ],
}

export const skills = [
  {
    group: 'Frontend',
    items: ['React.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'jQuery'],
  },
  {
    group: 'React ecosystem',
    items: ['Hooks', 'React Router', 'Redux', 'Context API', 'Component Architecture'],
  },
  {
    group: 'Backend / DB',
    items: ['Node.js', 'Express.js', 'REST APIs', 'MongoDB'],
  },
  {
    group: 'Tools & design',
    items: ['Git', 'GitHub', 'WordPress', 'Figma', 'Canva'],
  },
]

export const experience = [
  {
    role: 'Frontend Developer',
    company: 'Rass-E-Vision',
    period: 'Feb 2024 — Aug 2026',
    current: true,
    points: [
      'Developed responsive web applications using React.js, JavaScript, Tailwind CSS, and Bootstrap across e-commerce, dashboard, and multi-page products.',
      'Built reusable React components and implemented Hooks, React Router, Redux, and Context API for scalable state management.',
      'Integrated REST APIs for dynamic data retrieval, form submission, and frontend–backend communication.',
      'Developed 13+ WordPress themes and plugins, delivering responsive, cross-browser compatible sites.',
      'Built a full-stack MERN e-commerce application using React.js, Node.js, Express.js, MongoDB, and Redux.',
    ],
  },
  {
    role: 'WordPress Developer',
    company: 'Udit Solutions',
    period: 'May 2023 — Feb 2024',
    points: [
      'Designed and developed 6+ WordPress websites with custom themes and plugins.',
      'Improved website performance, page speed, and mobile responsiveness across client projects.',
    ],
  },
  {
    role: 'Frontend Developer Intern',
    company: 'ACE 360 Degree',
    period: 'Feb 2023 — May 2023',
    points: [
      'Built responsive web pages and UI components using HTML, CSS, Bootstrap, and jQuery.',
      'Developed interactive features and ensured cross-browser, mobile-responsive experiences.',
    ],
  },
]

export const projects = [
  {
    title: 'Organic E-Commerce Application',
    tag: 'Currently working',
    stack: ['React.js', 'Redux', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB'],
    description:
      'A full-stack e-commerce application built around reusable product, cart, filtering, search, pagination, and product-detail components, backed by a REST API and MongoDB.',
    features: [
      'Reusable product & cart components',
      'Search, filtering and pagination',
      'Responsive product detail views',
      'Node.js / Express.js backend with MongoDB',
    ],
    image: eCommerceImage,
    imageAlt: 'Organic e-commerce product showcase image',
    link: 'https://organic-ecommerce-hn92.vercel.app/',
    featured: true,
  },
  {
    title: 'Multi-Page React Website',
    tag: null,
    stack: ['React.js', 'Tailwind CSS', 'Bootstrap', 'React Router', 'Node.js', 'MongoDB'],
    description:
      'A responsive multi-page application with dynamic routing and form functionality, integrated with Node.js/Express.js REST APIs and MongoDB.',
    features: [
      'Dynamic routing with React Router',
      'Responsive across desktop, tablet, mobile',
      'Express.js REST API integration',
    ],
    link: 'https://react-mul-page.vercel.app/',
    featured: false,
  },
]

export const wordpressProjects = [
  {
    title: 'Project Aura AI',
    description: 'Full site build and theme customization on WordPress.',
    link: 'https://projectauraai.com/',
  },
  {
    title: 'Platinum Homes',
    description: 'WordPress website built for a real estate brand.',
    link: 'https://platinumhomes.in/',
  },
  {
    title: 'ASMI Holidays',
    description: 'Custom WordPress build with a destination-led layout.',
    link: 'https://asmiholidays.com/',
  },
  {
    title: 'The Brushstrokes Co.',
    description: 'WordPress project developed for a creative brand.',
    link: 'https://thebrushstrokesco.com/',
  },
  {
    title: 'Soni Polymers',
    description: 'Corporate WordPress site delivered for client development work.',
    link: 'https://sonipolymers.in/',
  },
]

export const education = [
  {
    degree: 'M.Sc. Information Technology ',
    school: 'Saket College, Kalyan (E), Mumbai',
    period: '2024 — 2026',
  },
  {
    degree: 'B.Sc. Information Technology',
    school: 'NL College, Mumbai',
    period: '2019 — 2022',
  },
]

export const nav = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]
