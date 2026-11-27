import {
  AchievementItem,
  ApproachStep,
  CertificateItem,
  ExperienceItem,
  ExpertiseItem,
  GitHubRepoItem,
  JourneyChapter,
  ProjectItem,
  ServiceItem,
  TechStackItem,
} from '../types/portfolio'

export const PROFILE = {
  monogram: 'PK',
  name: 'K. Pavan Kumar',
  fullName: 'Kaniki Pavan Kumar',
  shortName: 'K. Pavan Kumar',
  headlineRole: 'Software Engineer | Full Stack Developer',
  role: 'Full Stack Developer',
  company: 'Aspirella',
  location: 'Anantapur, Andhra Pradesh, India',
  shortLocation: 'India',
  availability: 'Open to meaningful engineering opportunities',
  education: 'B.Tech, Computer Science & Engineering',
  educationDetail:
    'Chiranjeevi Reddy Institute of Engineering and Technology (2021 – 2025)',
  training: 'NxtWave CCBP 4.0 Academy (Full-Stack Development)',
  email: 'kpavankumar971@gmail.com',
  portraitUrl: '/assets/aistudio/1758707049548_ca054080.jpg',
  resumeUrl: '/assets/aistudio/PavanKumar_Resume__389ac14b.pdf',
  resumeFileName: 'Kaniki_Pavan_Kumar_Resume.pdf',
  socials: {
    linkedin: 'https://www.linkedin.com/in/pavan-kumar-kaniki/',
    github: 'https://github.com/pavankumarkaniki/',
    twitter: 'https://x.com/Pavankumark99',
  },
}

export const ABOUT_COPY = {
  heading: 'More Than Just Code.',
  paragraphs: [
    "I'm Pavan Kumar, a Software Engineer and Full Stack Developer based in Anantapur, India, focused on turning ideas into scalable, thoughtfully designed digital products.",
    'At Aspirella, I build full-stack web applications and interactive EdTech learning platforms — developing reusable React UI systems, student progress dashboards, interactive learning stages, 3D model integrations, and RESTful backend workflows.',
    'Beyond crafting interfaces and server architectures, I sharpen my problem-solving through Data Structures & Algorithms (100+ LeetCode problems solved) and bring strong UI/UX product thinking to every line of code.',
  ],
}

export const JOURNEY_CHAPTERS: JourneyChapter[] = [
  {
    id: 'btech',
    index: '01',
    period: '2021 – 2025',
    title: 'B.Tech in Computer Science & Engineering',
    subtitle: 'Academic Foundation',
    tone: 'cyan',
    narrative:
      'Completed B.Tech in Computer Science & Engineering at Chiranjeevi Reddy Institute of Engineering and Technology, building strong foundations in algorithms, Python, relational databases, and software design.',
    focusAreas: ['Computer Science', 'Data Structures', 'Algorithms'],
  },
  {
    id: 'nxtwave',
    index: '02',
    period: 'June 2023 – Oct 2026',
    title: 'Full-Stack Training at NxtWave CCBP 4.0 Academy',
    subtitle: 'Full-Stack Mastery',
    tone: 'violet',
    narrative:
      'Completed intensive full-stack engineering training spanning React.js, JavaScript (ES6+), Node.js, Express.js, MySQL, REST APIs, Python, and competitive problem solving (100+ LeetCode solutions & CodeVerse DSA Top-25 rank).',
    focusAreas: ['React.js & JS', 'Node.js & Express', 'MySQL & REST APIs'],
  },
  {
    id: 'skillcraft',
    index: '03',
    period: 'June 2024',
    title: 'Web Development Intern at SkillCraft Technology',
    subtitle: 'Industry Internship',
    tone: 'amber',
    narrative:
      'Built interactive web applications using HTML, CSS, and JavaScript, focusing on responsive layouts, DOM manipulation, and clean event-driven user experiences.',
    focusAreas: ['Responsive UI', 'DOM Engineering', 'Interactive JS'],
  },
  {
    id: 'aspirella',
    index: '04',
    period: 'Oct 2026 – Present',
    title: 'Software Engineer at Aspirella',
    subtitle: 'Current Role',
    tone: 'emerald',
    narrative:
      'Developing full-stack web applications for interactive EdTech and technical learning platforms — crafting React component systems, student dashboards, interactive learning stages, 3D model integrations, and Node.js REST API workflows.',
    focusAreas: ['EdTech Platform', 'React & Node.js', '3D & API Integration'],
  },
]

export const EXPERTISE_ITEMS: ExpertiseItem[] = [
  {
    id: 'frontend',
    index: '01',
    title: 'Frontend Engineering',
    summary:
      'Building modular, high-frame-rate component systems with React.js, modern JavaScript (ES6+), Redux/Context, and responsive layout precision.',
    capabilities: [
      'React.js',
      'JavaScript (ES6+)',
      'HTML5',
      'CSS3',
      'Bootstrap',
      'React Router',
    ],
    gridClass: 'bento-span-7',
    tone: 'cyan',
    visualType: 'code',
    iconName: 'Layout',
  },
  {
    id: 'backend',
    index: '02',
    title: 'Backend Engineering',
    summary:
      'Engineering structured server logic, JWT-secured endpoints, and clean RESTful APIs built with Node.js and Express.js.',
    capabilities: ['Node.js', 'Express.js', 'REST APIs', 'JWT Authentication'],
    gridClass: 'bento-span-5',
    tone: 'violet',
    visualType: 'api',
    iconName: 'Server',
  },
  {
    id: 'database',
    index: '03',
    title: 'Database & Integration',
    summary:
      'Modeling normalized relational schemas in MySQL and integrating external & graph APIs with resilient loading and error states.',
    capabilities: ['SQL', 'MySQL', 'API Integration'],
    gridClass: 'bento-span-4',
    tone: 'emerald',
    visualType: 'db',
    iconName: 'Database',
  },
  {
    id: 'design',
    index: '04',
    title: 'UI/UX & Product Design',
    summary:
      'Translating product goals into structured wireframes, cohesive design systems, dark/light themes, and tactile user flows.',
    capabilities: [
      'Wireframing',
      'Responsive Design',
      'Design Systems',
      'Prototyping',
    ],
    gridClass: 'bento-span-4',
    tone: 'rose',
    visualType: 'design',
    iconName: 'Figma',
  },
  {
    id: 'ai',
    index: '05',
    title: 'AI & Emerging Technologies',
    summary:
      'Connecting modern language models and interactive 3D web graphics into practical, human-centered digital products.',
    capabilities: ['Generative AI', 'OpenAI API', 'LLM Integration', '3D Web'],
    gridClass: 'bento-span-4',
    tone: 'amber',
    visualType: 'ai',
    iconName: 'Sparkles',
  },
  {
    id: 'fullstack',
    index: '06',
    title: 'Full-Stack Engineering',
    summary:
      'Owning the complete product lifecycle — from system architecture and Docker-supported workflows to tested production deployment.',
    capabilities: [
      'End-to-End Application Development',
      'Product Architecture',
      'Deployment',
      'Docker Fundamentals',
    ],
    gridClass: 'bento-span-12',
    tone: 'teal',
    visualType: 'architecture',
    iconName: 'Layers',
  },
]

export const TECH_STACK: TechStackItem[] = [
  {
    name: 'React.js',
    category: 'Frontend',
    tone: 'cyan',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  },
  {
    name: 'JavaScript',
    category: 'Language',
    tone: 'amber',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
  },
  {
    name: 'Node.js',
    category: 'Backend',
    tone: 'emerald',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
  },
  {
    name: 'Express.js',
    category: 'Backend',
    tone: 'violet',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg',
  },
  {
    name: 'MySQL',
    category: 'Database',
    tone: 'cyan',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
  },
  {
    name: 'Python',
    category: 'Language',
    tone: 'amber',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
  },
  {
    name: 'HTML5',
    category: 'Markup',
    tone: 'rose',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
  },
  {
    name: 'CSS3',
    category: 'Styling',
    tone: 'cyan',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
  },
  {
    name: 'Bootstrap',
    category: 'UI Toolkit',
    tone: 'violet',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg',
  },
  {
    name: 'MongoDB',
    category: 'Database',
    tone: 'emerald',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
  },
  {
    name: 'Docker',
    category: 'DevOps',
    tone: 'cyan',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
  },
  {
    name: 'Git',
    category: 'Version Control',
    tone: 'rose',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
  },
]

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'aspirella',
    company: 'Aspirella',
    role: 'Software Engineer / Full Stack Developer',
    period: 'October 2026 – Present',
    status: 'Current Role',
    location: 'Anantapur, India',
    focusArea: 'Interactive EdTech & Technical Learning Platform',
    summary:
      'Contributing to an interactive EdTech and technical learning platform — spanning UI/UX design, React component architecture, interactive learning experiences, 3D model integrations, and full-stack REST API delivery.',
    responsibilities: [
      {
        id: 'asp-1',
        title: 'Interactive EdTech Platform Engineering',
        detail:
          'Building core product features for an interactive EdTech platform focused on technical documentation and structured engineering learning.',
      },
      {
        id: 'asp-2',
        title: 'React Frontend & Reusable UI Systems',
        detail:
          'Engineering reusable UI components, dark/light theme switching, student dashboards with learning-progress metrics, productivity timers, and notifications.',
      },
      {
        id: 'asp-3',
        title: 'Interactive Learning & 3D Model Integrations',
        detail:
          'Implementing interactive learning stages, quizzes, XP reward mechanics, and 3D model integrations for engaging technical education.',
      },
      {
        id: 'asp-4',
        title: 'Full-Stack & API Integrations',
        detail:
          'Integrating frontend workflows cleanly with Node.js and Express.js REST APIs inside Docker-supported development environments.',
      },
      {
        id: 'asp-5',
        title: 'UI/UX Design & Product Architecture',
        detail:
          'Collaborating on product planning, user interface flows, and responsive layouts across desktop and mobile viewports.',
      },
    ],
    technologies: [
      'React.js',
      'JavaScript (ES6+)',
      'Node.js',
      'Express.js',
      'REST APIs',
      '3D Integrations',
      'Docker',
      'UI/UX',
    ],
  },
  {
    id: 'skillcraft',
    company: 'SkillCraft Technology',
    role: 'Web Development Intern',
    period: 'June 2024',
    status: 'Internship',
    location: 'Remote',
    summary:
      'Developed interactive frontend web applications with semantic markup, responsive styling, and DOM-driven JavaScript interactivity.',
    responsibilities: [
      {
        id: 'sc-1',
        title: 'Interactive Web Applications',
        detail:
          'Built responsive web utilities and interfaces using HTML5, CSS3, and modern JavaScript event handling.',
      },
      {
        id: 'sc-2',
        title: 'DOM Manipulation & UX Polish',
        detail:
          'Applied clean DOM updates and mobile-friendly layouts for smooth user interaction.',
      },
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
  },
]

export const ACHIEVEMENTS_DATA: AchievementItem[] = [
  {
    id: 'codeverse-18',
    title: 'Rank 25 — DSA CodeVerse Bi-Weekly Contest #18',
    context: 'Advanced Tier · August 2025',
    tone: 'teal',
    detail:
      'Placed top-25 in competitive algorithmic problem solving under timed contest constraints.',
  },
  {
    id: 'codeverse-16',
    title: 'Rank 85 — DSA CodeVerse Bi-Weekly Contest #16',
    context: 'Beginner Tier · July 2025',
    tone: 'cyan',
    detail:
      'Strong early competitive placement leading into rapid advancement into the Advanced Tier.',
  },
  {
    id: 'leetcode',
    title: '100+ DSA Problems Solved on LeetCode',
    context: 'Data Structures & Algorithms',
    tone: 'amber',
    detail:
      'Consistent practice across arrays, trees, graphs, dynamic programming, and sliding-window patterns.',
  },
]

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 1,
    title: 'Nxt Trendz',
    category: 'fullstack-ai',
    layoutVariant: 'hero',
    tone: 'cyan',
    shortDescription:
      'Responsive e-commerce application with product browsing, category filtering, authentication, and shopping cart experiences.',
    fullDescription:
      'A responsive full-stack e-commerce platform built with React, JavaScript, and MySQL. Features JWT authentication, protected route guards, Prime Deals carousel, multi-parameter search and sorting, detailed product views, and interactive shopping cart state.',
    technologies: ['React', 'JavaScript', 'MySQL'],
    contribution:
      'Engineered the storefront architecture, JWT login & protected routing, multi-facet product filters, and real-time shopping cart management.',
    imageUrl:
      'https://res.cloudinary.com/dujxyjzqn/image/upload/v1747471632/p-1_px9fam.png',
    demoLink: 'https://nxttrendzkpk.ccbp.tech/login',
    demoCredentials: {
      username: 'rahul',
      password: 'rahul@2021',
    },
    architectureNotes: [
      'Protected route guards with persistent JWT cookie session handling',
      'Dynamic product discovery by category, rating threshold, and price sorting',
      'Interactive cart quantity controls and live order total calculation',
    ],
  },
  {
    id: 2,
    title: 'Jobby App',
    category: 'fullstack-ai',
    layoutVariant: 'wide',
    tone: 'violet',
    shortDescription:
      'Job search portal with REST API integration, multi-parameter job filtering, protected routing, and JWT authentication.',
    fullDescription:
      'A full-featured job portal built with React, REST APIs, JWT, and Cookies. Enables users to authenticate securely, search live listings, combine employment-type and salary filters, inspect job details, and recover gracefully from network/API errors.',
    technologies: ['React', 'JavaScript', 'REST APIs', 'JWT'],
    contribution:
      'Built authenticated routing, multi-parameter search & filtering, and resilient loading, failure-retry, and empty states.',
    imageUrl:
      'https://res.cloudinary.com/dujxyjzqn/image/upload/v1747471632/p-3_bvgrr3.png',
    demoLink: 'https://jobbykpk.ccbp.tech/login',
    demoCredentials: {
      username: 'rahul',
      password: 'rahul@2021',
    },
    architectureNotes: [
      'Combined employment-type checkboxes with minimum package salary filters',
      'Detailed job specification view with company profile and similar openings',
      'Dedicated API failure retry recovery and empty-search feedback views',
    ],
  },
  {
    id: 3,
    title: 'Generative AI',
    category: 'fullstack-ai',
    layoutVariant: 'wide',
    tone: 'amber',
    shortDescription:
      'AI-powered web application generating human-like text responses through OpenAI language model integration.',
    fullDescription:
      'An interactive Generative AI web interface connecting React frontend workflows with OpenAI language models to deliver responsive, natural-language answers in real time.',
    technologies: ['React', 'OpenAI API'],
    contribution:
      'Designed the conversational prompt-response UI, async request lifecycle handling, and clean output formatting.',
    imageUrl:
      'https://res.cloudinary.com/dujxyjzqn/image/upload/v1747471632/p-5_dezod5.png',
    demoLink: 'https://genaikpk.ccbp.tech/',
    architectureNotes: [
      'Real-time prompt submission with clear pending and error feedback',
      'OpenAI API integration for contextual natural-language generation',
      'Readable editorial output layout optimized for long-form responses',
    ],
  },
  {
    id: 4,
    title: 'Todo Application',
    category: 'fullstack-ai',
    layoutVariant: 'standard',
    tone: 'emerald',
    shortDescription:
      'Task management application supporting full CRUD operations with Node.js backend integration.',
    fullDescription:
      'A clean, responsive task manager built with React and Node.js enabling users to create, inspect, update, complete, and remove daily tasks smoothly.',
    technologies: ['React', 'Node.js', 'MongoDB'],
    contribution:
      'Implemented the complete CRUD task lifecycle, status persistence, and responsive task list interface.',
    imageUrl:
      'https://res.cloudinary.com/dujxyjzqn/image/upload/v1747471632/p-6_jf5lii.jpg',
    demoLink: 'https://todokpk.ccbp.tech/',
    githubLink: 'https://github.com/pavankumarkaniki/Todo-App-MERN-Project-',
    architectureNotes: [
      'Create, update, toggle completion, and delete flows with instant UI sync',
      'Node.js backend alignment for structured task persistence',
    ],
  },
  {
    id: 5,
    title: 'Portfolio Website',
    category: 'frontend',
    layoutVariant: 'standard',
    tone: 'teal',
    shortDescription:
      'Personal portfolio showcasing projects, technical skills, and certifications with light/dark theme switching.',
    fullDescription:
      'An earlier responsive developer portfolio built with React, React Router, Context API, and custom CSS featuring dark/light mode toggling and EmailJS contact integration.',
    technologies: ['React', 'React Router', 'CSS'],
    contribution:
      'Designed the visual system, custom responsive sections, reusable components, and Context API theme switching.',
    imageUrl:
      'https://res.cloudinary.com/dujxyjzqn/image/upload/v1747472251/Home_-_Light_1_zqfiap.png',
    demoLink: 'https://myportfoliokpk.ccbp.tech/',
    githubLink: 'https://github.com/pavankumarkaniki/My-Portfolio',
    architectureNotes: [
      'Reusable React component structure with light/dark theme switching',
      'Integrated EmailJS contact form and responsive navigation',
    ],
  },
  {
    id: 6,
    title: 'Food Munch',
    category: 'frontend',
    layoutVariant: 'standard',
    tone: 'rose',
    shortDescription:
      'Responsive food ordering and restaurant showcase website crafted with semantic HTML, CSS, and Bootstrap.',
    fullDescription:
      'A mobile-first restaurant landing and food ordering showcase built with HTML5, CSS3, and Bootstrap, featuring curated menu sections, delivery highlights, and promotional offers.',
    technologies: ['HTML', 'CSS', 'Bootstrap'],
    contribution:
      'Designed and built the responsive Bootstrap grid, menu showcase cards, and clean mobile navigation.',
    imageUrl:
      'https://res.cloudinary.com/dujxyjzqn/image/upload/v1747471632/p-2_xgjqu8.jpg',
    demoLink: 'https://foodmunchkpk.ccbp.tech/',
    architectureNotes: [
      'Responsive Bootstrap grid for dish categories and restaurant sections',
      'Fast-loading static layout tailored for mobile and desktop ordering',
    ],
  },
  {
    id: 7,
    title: 'Tic Tac Toe',
    category: 'games',
    layoutVariant: 'standard',
    tone: 'cyan',
    shortDescription:
      'Interactive two-player game featuring real-time state updates and instant win detection.',
    fullDescription:
      'An interactive two-player Tic Tac Toe game in React with deterministic win/draw evaluation, active turn tracking, and instant board resets.',
    technologies: ['React', 'JavaScript'],
    contribution:
      'Built the board state matrix, winning-combination evaluator, and responsive interactive UI.',
    imageUrl:
      'https://res.cloudinary.com/dujxyjzqn/image/upload/v1747471632/p-4_bur9k2.png',
    demoLink: 'https://tictactoekpk.ccbp.tech/',
    githubLink: 'https://github.com/pavankumarkaniki/tic-tac-toe',
    architectureNotes: [
      'Deterministic win/draw evaluation across rows, columns, and diagonals',
      'Immediate replay flow with clear player turn indicators',
    ],
  },
  {
    id: 8,
    title: 'Rock Paper Scissors',
    category: 'games',
    layoutVariant: 'standard',
    tone: 'violet',
    shortDescription:
      'Interactive game with dynamic gameplay, randomized computer moves, and live score tracking.',
    fullDescription:
      'A dynamic Rock Paper Scissors game built with React featuring instant matchup resolution, randomized opponent choices, live scoreboard updates, and an interactive rules overlay.',
    technologies: ['React', 'JavaScript'],
    contribution:
      'Engineered the game rules engine, live score counter, and responsive play controls.',
    imageUrl:
      'https://res.cloudinary.com/dujxyjzqn/image/upload/v1747471632/p-7_n9dbtk.jpg',
    demoLink: 'https://rpskpk.ccbp.tech/',
    architectureNotes: [
      'Instant win/loss/draw outcome resolution against randomized opponent moves',
      'Live session scoreboard and clean rematch flow',
    ],
  },
]

export const GITHUB_REPOS: GitHubRepoItem[] = [
  {
    id: 'jobgraph-cognodb',
    name: 'jobgraph-cognodb',
    title: 'JobGraph — Graph Job Matching',
    stack: ['React', 'Node.js', 'Express', 'CognoDB'],
    tone: 'cyan',
    category: 'Full-Stack & Graph DB',
    description:
      'Full-stack job matching application connecting jobs, companies, candidates, and skills through graph relationships and Cypher queries.',
    repoUrl: 'https://github.com/pavankumarkaniki/jobgraph-cognodb',
  },
  {
    id: 'eduboard',
    name: 'EduBoard',
    title: 'EduBoard — Student Productivity App',
    stack: ['React', 'JavaScript', 'Responsive UI'],
    tone: 'emerald',
    category: 'EdTech Dashboard',
    description:
      'Responsive student dashboard to manage tasks, track deadlines, inspect progress indicators, and organize study notes across all devices.',
    repoUrl: 'https://github.com/pavankumarkaniki/EduBoard',
  },
  {
    id: 'patient-dashboard',
    name: 'coalition-patient-dashboard',
    title: 'Patient Health Insights Dashboard',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'REST APIs'],
    tone: 'rose',
    category: 'Healthcare UI',
    description:
      'Responsive patient health analytics dashboard crafted from an Adobe XD specification with live API integration and chart visualizations.',
    repoUrl: 'https://github.com/pavankumarkaniki/coalition-patient-dashboard',
  },
  {
    id: 'smart-expense-tracker',
    name: 'Smart-Expense-Tracker',
    title: 'Smart Expense Tracker REST API',
    stack: ['Node.js', 'Express.js', 'REST API'],
    tone: 'violet',
    category: 'Backend API',
    description:
      'RESTful expense tracking API built with Node.js and Express.js supporting category filtering, totals calculation, deletion, and structured JSON storage.',
    repoUrl: 'https://github.com/pavankumarkaniki/Smart-Expense-Tracker',
  },
  {
    id: 'netflix-clone',
    name: 'netflix-clone',
    title: 'Streaming Platform Clone (MERN)',
    stack: ['React.js', 'Node.js', 'Express', 'MongoDB'],
    tone: 'amber',
    category: 'MERN Application',
    description:
      'Movie browsing and streaming interface featuring authentication, Trending/Top Rated categories, search, and personal watchlist management.',
    repoUrl: 'https://github.com/pavankumarkaniki/netflix-clone',
  },
  {
    id: 'student-report-card',
    name: 'Student-Report-Card-Manager',
    title: 'Student Report Card Manager',
    stack: ['Python', 'OOP', 'JSON Persistence'],
    tone: 'teal',
    category: 'Python CLI',
    description:
      'Object-oriented Python application using Student and GradeManager classes to record subject scores, calculate averages, assign grades, and persist JSON records.',
    repoUrl: 'https://github.com/pavankumarkaniki/Student-Report-Card-Manager',
  },
]

export const CERTIFICATES_DATA: CertificateItem[] = [
  {
    id: 1,
    title: 'Static Website',
    issuer: 'NxtWave CCBP 4.0 Academy',
    credentialId: 'UIEWOFFHRW',
    category: 'Frontend Foundations',
    tone: 'cyan',
    certificateLink:
      'https://certificates.ccbp.in/academy/static-website?id=UIEWOFFHRW',
    imageUrl:
      'https://res.cloudinary.com/dujxyjzqn/image/upload/v1747473121/g-1_byumzt.png',
    skillsCovered: ['HTML5', 'CSS3', 'Bootstrap', 'Semantic Structure'],
  },
  {
    id: 2,
    title: 'Programming Foundations with Python',
    issuer: 'NxtWave CCBP 4.0 Academy',
    credentialId: 'JBVRHGEEZQ',
    category: 'Core Programming',
    tone: 'amber',
    certificateLink:
      'https://certificates.ccbp.in/academy/programming-foundations-with-python?id=JBVRHGEEZQ',
    imageUrl:
      'https://res.cloudinary.com/dujxyjzqn/image/upload/v1747473118/g-2_eq5rwc.png',
    skillsCovered: ['Python', 'Problem Solving', 'OOP', 'Data Structures'],
  },
  {
    id: 3,
    title: 'Introduction to Databases',
    issuer: 'NxtWave CCBP 4.0 Academy',
    credentialId: 'AHSHGLHIMC',
    category: 'Data & Storage',
    tone: 'emerald',
    certificateLink:
      'https://certificates.ccbp.in/academy/introduction-to-databases?id=AHSHGLHIMC',
    imageUrl:
      'https://res.cloudinary.com/dujxyjzqn/image/upload/v1747473125/g-3_y8uers.png',
    skillsCovered: ['SQL', 'Relational Modelling', 'Joins', 'Aggregations'],
  },
  {
    id: 4,
    title: 'React JS',
    issuer: 'NxtWave CCBP 4.0 Academy',
    credentialId: 'SKFYLYKCFF',
    category: 'Frontend Engineering',
    tone: 'cyan',
    certificateLink:
      'https://certificates.ccbp.in/academy/react-js?id=SKFYLYKCFF',
    imageUrl:
      'https://res.cloudinary.com/dujxyjzqn/image/upload/v1747475889/w-1_diup1s.jpg',
    skillsCovered: [
      'React Components',
      'Routing',
      'Authentication',
      'State & Context',
    ],
  },
  {
    id: 5,
    title: 'Responsive Web Design using Flexbox',
    issuer: 'NxtWave CCBP 4.0 Academy',
    credentialId: 'FHZAQMEZAN',
    category: 'UI Architecture',
    tone: 'rose',
    certificateLink:
      'https://certificates.ccbp.in/academy/responsive-web-design-using-flexbox?id=FHZAQMEZAN',
    imageUrl:
      'https://res.cloudinary.com/dujxyjzqn/image/upload/v1747473137/g-4_uwrpx7.png',
    skillsCovered: ['CSS Flexbox', 'Media Queries', 'Adaptive Layouts'],
  },
  {
    id: 6,
    title: 'Developer Foundations',
    issuer: 'NxtWave CCBP 4.0 Academy',
    credentialId: 'ESCSURKBUA',
    category: 'Engineering Tooling',
    tone: 'violet',
    certificateLink:
      'https://certificates.ccbp.in/academy/developer-foundations?id=ESCSURKBUA',
    imageUrl:
      'https://res.cloudinary.com/dujxyjzqn/image/upload/v1747473131/g-5_q5g7ow.png',
    skillsCovered: ['Git', 'Command Line', 'Developer Workflows'],
  },
  {
    id: 7,
    title: 'JavaScript Essentials',
    issuer: 'NxtWave CCBP 4.0 Academy',
    credentialId: 'PUDVLHOQOH',
    category: 'Core Language',
    tone: 'amber',
    certificateLink:
      'https://certificates.ccbp.in/academy/javascript-essentials?id=PUDVLHOQOH',
    imageUrl:
      'https://res.cloudinary.com/dujxyjzqn/image/upload/v1747475889/w-2_haxdzd.jpg',
    skillsCovered: ['ES6+', 'Asynchronous JS', 'Closures', 'DOM APIs'],
  },
  {
    id: 8,
    title: 'Node.js',
    issuer: 'NxtWave CCBP 4.0 Academy',
    credentialId: 'CBRXQJBIZI',
    category: 'Backend Engineering',
    tone: 'emerald',
    certificateLink:
      'https://certificates.ccbp.in/academy/node-js?id=CBRXQJBIZI',
    imageUrl:
      'https://res.cloudinary.com/dujxyjzqn/image/upload/v1747475889/w-3_qddirb.jpg',
    skillsCovered: ['Node.js', 'Express.js', 'REST APIs', 'JWT Auth'],
  },
]

export const APPROACH_STEPS: ApproachStep[] = [
  {
    id: 'understand',
    index: '01',
    title: 'Understand',
    tone: 'cyan',
    tagline: 'Align on the core problem, users, and constraints.',
    description:
      'Every reliable product starts with clarity. I dissect user needs, edge cases, and technical boundaries before choosing tools or writing code.',
    deliverables: ['Problem Framing', 'User Flows', 'Technical Constraints'],
  },
  {
    id: 'explore',
    index: '02',
    title: 'Explore',
    tone: 'violet',
    tagline: 'Evaluate architectural options and interaction directions.',
    description:
      'I research data models, API boundaries, and UI patterns — weighing trade-offs early so the architecture stays simple and extensible.',
    deliverables: ['System Sketch', 'API Contract', 'UI Exploration'],
  },
  {
    id: 'design',
    index: '03',
    title: 'Design',
    tone: 'rose',
    tagline: 'Shape intuitive interfaces and reusable component systems.',
    description:
      'With typography hierarchy, spacing discipline, and accessibility in mind, I craft clean design systems that feel effortless across every screen.',
    deliverables: ['Design Tokens', 'Responsive Grids', 'Interactive States'],
  },
  {
    id: 'develop',
    index: '04',
    title: 'Develop',
    tone: 'emerald',
    tagline: 'Build modular frontends and resilient backend services.',
    description:
      'I write clean React & JavaScript interfaces paired with structured Node.js, Express, and MySQL endpoints designed for long-term maintainability.',
    deliverables: ['Modular Components', 'RESTful Endpoints', 'Relational Schema'],
  },
  {
    id: 'refine',
    index: '05',
    title: 'Refine',
    tone: 'amber',
    tagline: 'Audit responsiveness, contrast, motion, and edge-case states.',
    description:
      'I polish loading states, keyboard navigation, contrast ratios, and animation frame budgets so the experience feels crisp on every device.',
    deliverables: ['Responsive QA', 'Accessibility Audit', 'Performance Tuning'],
  },
  {
    id: 'deliver',
    index: '06',
    title: 'Deliver',
    tone: 'teal',
    tagline: 'Ship cleanly and iterate based on real-world usage.',
    description:
      'Shipping in Docker-supported workflows is only the midpoint — I verify production behavior and evolve features thoughtfully as users interact.',
    deliverables: ['Production Release', 'Telemetry Review', 'Continuous Growth'],
  },
]

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'web-app-dev',
    index: '01',
    category: 'web',
    title: 'Web Application Development',
    tagline: 'Fast, responsive React & JavaScript experiences.',
    description:
      'Custom single-page and multi-view web applications engineered with modular React components, clean state architecture, and pixel-accurate responsiveness across every viewport.',
    deliverables: [
      'Modular React.js UI architecture',
      'Responsive desktop & mobile layouts',
      'Interactive themes & accessible flows',
    ],
    idealFor: 'SaaS dashboards, portals & interactive web apps',
    tone: 'cyan',
    iconName: 'Globe',
  },
  {
    id: 'fullstack-engineering',
    index: '02',
    category: 'fullstack',
    title: 'Full-Stack Product Engineering',
    tagline: 'End-to-end architecture from UI to database.',
    description:
      'Complete production builds connecting intuitive frontends with Node.js, Express.js, JWT authentication, and MySQL or MongoDB persistence ready for scale.',
    deliverables: [
      'Frontend + Backend + Database delivery',
      'JWT session security & protected routes',
      'Docker-supported deployment readiness',
    ],
    idealFor: 'Startups, MVPs & full product launches',
    tone: 'emerald',
    iconName: 'Layers',
  },
  {
    id: 'ui-ux-systems',
    index: '03',
    category: 'design-ai',
    title: 'UI/UX Design & Design Systems',
    tagline: 'Editorial interfaces with cohesive token architecture.',
    description:
      'Translating complex product requirements into clear user journeys, wireframes, reusable component libraries, and high-contrast dark/light visual systems.',
    deliverables: [
      'Wireframing & user flow mapping',
      'Reusable token & component systems',
      'Tactile micro-interactions & polish',
    ],
    idealFor: 'Product redesigns & brand-forward interfaces',
    tone: 'rose',
    iconName: 'Palette',
  },
  {
    id: 'api-database',
    index: '04',
    category: 'fullstack',
    title: 'REST API & Database Design',
    tagline: 'Structured endpoints & reliable data modeling.',
    description:
      'Designing normalized MySQL schemas, MongoDB collections, graph relationships, and clean Express.js REST APIs built with validation and resilient error handling.',
    deliverables: [
      'RESTful API contracts & controllers',
      'Normalized SQL & NoSQL data models',
      'External & graph API integrations',
    ],
    idealFor: 'Data-driven platforms & backend modernization',
    tone: 'violet',
    iconName: 'Server',
  },
  {
    id: 'ai-3d-web',
    index: '05',
    category: 'design-ai',
    title: 'AI & Interactive 3D Web',
    tagline: 'LLM workflows & Three.js spatial interfaces.',
    description:
      'Bringing next-generation capabilities into web products through OpenAI language model integrations, real-time prompt interfaces, and interactive WebGL / Three.js visuals.',
    deliverables: [
      'OpenAI / LLM prompt & response UX',
      'Interactive Three.js & WebGL scenes',
      'Real-time 3D UI & model integration',
    ],
    idealFor: 'EdTech, interactive showcases & AI tools',
    tone: 'amber',
    iconName: 'Cpu',
  },
  {
    id: 'performance-deploy',
    index: '06',
    category: 'web',
    title: 'Performance, QA & Deployment',
    tagline: 'Crisp frame rates, accessibility & clean releases.',
    description:
      'Auditing responsive breakpoints, keyboard navigation, WCAG color contrast, and bundle performance so applications ship cleanly and run smoothly in production.',
    deliverables: [
      'Cross-browser & mobile QA audits',
      'Accessibility & contrast verification',
      'Production build & hosting setup',
    ],
    idealFor: 'Existing web apps needing speed & polish',
    tone: 'teal',
    iconName: 'Gauge',
  },
]
