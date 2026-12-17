export const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#certifications', label: 'Certifications' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
];

export const ROLES = [
  'Software Intern',
  'Full-Stack Web Developer',
  'MERN Stack Developer',
  'Problem Solver',
];

export const ABOUT_STATS = [
  { value: '8.0', label: 'B.Tech CGPA' },
  { value: '95.8%', label: 'Intermediate Score' },
  { value: '4+', label: 'Full-Stack Builds' },
];

export const SKILL_CATEGORIES = [
  {
    title: 'Languages',
    iconColor: 'text-orange',
    iconPath:
      'M12 2A10 10 0 0 0 2 12A10 10 0 0 0 12 22A10 10 0 0 0 22 12A10 10 0 0 0 12 2M12 4A8 8 0 0 1 20 12A8 8 0 0 1 12 20A8 8 0 0 1 4 12A8 8 0 0 1 12 4M11 6V14H13V6H11M11 16V18H13V16H11Z',
    skills: [
      { name: 'Python', glow: 'glow-orange' },
      { name: 'JavaScript (ES6+)', glow: 'glow-purple' },
      { name: 'HTML5', glow: 'glow-cyan' },
      { name: 'CSS3', glow: 'glow-cyan' },
      { name: 'C', glow: 'glow-orange' },
      { name: 'Java (Basics)', glow: 'glow-purple' },
    ],
  },
  {
    title: 'Frontend Tools',
    iconColor: 'text-cyan',
    iconPath:
      'M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z',
    skills: [
      { name: 'React.js', glow: 'glow-cyan' },
      { name: 'Tailwind CSS', glow: 'glow-cyan' },
      { name: 'Vite', glow: 'glow-purple' },
      { name: 'FullCalendar', glow: 'glow-orange' },
      { name: 'Recharts', glow: 'glow-purple' },
      { name: 'DnD Kit', glow: 'glow-cyan' },
    ],
  },
  {
    title: 'Backend & Realtime',
    iconColor: 'text-purple',
    iconPath:
      'M12 2a10 10 0 0 0-10 10a10 10 0 0 0 10 10a10 10 0 0 0 10-10A10 10 0 0 0 12 2m0 4a6 6 0 0 1 6 6a6 6 0 0 1-6 6a6 6 0 0 1-6-6a6 6 0 0 1 6-6Z',
    skills: [
      { name: 'Node.js', glow: 'glow-purple' },
      { name: 'Express.js', glow: 'glow-purple' },
      { name: 'WebRTC', glow: 'glow-cyan' },
      { name: 'Socket.io', glow: 'glow-cyan' },
      { name: 'Web-Push Notifications', glow: 'glow-orange' },
      { name: 'Node-Cron Jobs', glow: 'glow-purple' },
      { name: 'PDFKit Rendering', glow: 'glow-cyan' },
    ],
  },
  {
    title: 'Databases & DevOps',
    iconColor: 'text-orange',
    iconPath:
      'M19.31 9.9L12.5 3.08a.74.74 0 0 0-1 0L4.69 9.9a.74.74 0 0 0 0 1l6.81 6.82a.74.74 0 0 0 1 0l6.81-6.82a.74.74 0 0 0 0-1M12 4.12l6 6l-6 6l-6-6Z',
    skills: [
      { name: 'MongoDB', glow: 'glow-orange' },
      { name: 'Git', glow: 'glow-orange' },
      { name: 'GitHub', glow: 'glow-purple' },
      { name: 'VS Code', glow: 'glow-cyan' },
      { name: 'Postman', glow: 'glow-orange' },
      { name: 'JWT Authentication', glow: 'glow-purple' },
      { name: 'Passport.js OAuth 2.0', glow: 'glow-cyan' },
    ],
  },
];

export const EXPERIENCE_ITEMS = [
  {
    marker: 'marker-orange',
    accent: 'text-orange',
    date: '20th June 2026 – 20th July 2026',
    badge: { text: 'MSME Recognized', variant: 'orange' },
    title: 'Full Stack Development Intern',
    organization: 'CodeAlpha – Virtual Internship Program',
    meta: 'Student ID: CA/DF1/164874 | Issued 3rd August 2026',
    highlights: [
      {
        label: 'Full-Stack Applications',
        text: 'Built 3 major full-stack web applications: VibeNet (Mini Social Media), VibeMeet (Realtime Video & Collaboration), and CollabBoard (Project Management Kanban Tool).',
      },
      {
        label: 'MERN & WebRTC Integration',
        text: 'Developed RESTful backend APIs in Node.js & Express, real-time WebRTC/Socket.io messaging rooms, and responsive React.js UIs.',
      },
    ],
  },
  {
    marker: 'marker-cyan',
    accent: 'text-cyan',
    date: 'Completed – 30th May 2026',
    badge: { text: '180 Hours Training', variant: 'cyan' },
    title: 'MERN Stack Development Intern',
    organization: 'The Skill Shop – Internship-Based Training Program',
    meta: 'Certificate ID: TSS/MERN/2026/547 | BITS (Autonomous), Visakhapatnam',
    highlights: [
      {
        label: 'Hands-On MERN Stack Training',
        text: 'Completed 180 hours of comprehensive training and practical application across MongoDB, Express.js, React.js, and Node.js.',
      },
      {
        label: 'Full-Stack Delivery',
        text: 'Built component-driven UIs, integrated RESTful APIs, implemented database workflows, and collaborated using Git/GitHub version control.',
      },
    ],
  },
  {
    marker: 'marker-purple',
    accent: 'text-purple',
    date: '1st May 2025 – 15th June 2025',
    badge: { text: 'APSCHE & MSME', variant: 'purple' },
    title: 'Full Stack Web Application Intern',
    organization: 'EDYGRAD (EDYGRADONE PVT LTD) & APSCHE',
    meta: 'Certificate No: EG-IN-2026060631 | Issued 16th June 2025 | Under BITS Vizag',
    highlights: [
      {
        label: 'Full-Stack Web Application Development',
        text: 'Completed structured internship organized by EdygradOne Pvt. Ltd. in collaboration with the Andhra Pradesh State Council of Higher Education (APSCHE).',
      },
      {
        label: 'End-to-End Implementation',
        text: 'Designed and built responsive frontend interfaces, backend logic, and database integrations for full-stack web applications.',
      },
    ],
  },
];

export const PROJECTS = [
  {
    name: 'StudySync – Automated Student Timetable Planner',
    badges: [
      { text: 'MERN Stack Application', isOrange: false },
      { text: 'AWS-Ready', isOrange: true },
    ],
    description:
      'A dynamic React + Node.js student timetable application that replaces static calendars with smart, automated, self-healing schedules. It uses custom heuristics to structure study hours based on difficulty, priority, and knowledge levels, and dynamically auto-reschedules missed sessions via server background tasks.',
    featuresHeading: 'Key Architecture Features:',
    features: [
      {
        label: 'Self-Healing Engine',
        text: 'Background cron jobs detect missed sessions and automatically reschedule them to avoid overlaps.',
      },
      {
        label: 'Web Push Notifications',
        text: 'Direct browser push reminders and analytics digests triggered by backend events.',
      },
      {
        label: 'Google Sync & Export',
        text: 'Two-way Google Calendar integration via OAuth 2.0 and PDFKit vector schedule export.',
      },
    ],
    tags: ['React.js', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'Web-Push', 'OAuth 2.0', 'Node-Cron'],
    demoUrl: 'https://lnkd.in/gNV2DJny',
    codeUrl: 'https://github.com/maheswari3013',
    visual: {
      blocks: [
        { text: 'Study', animClass: 'anim-delay-1' },
        { text: 'React', animClass: 'anim-delay-2' },
        { text: 'Node', animClass: 'anim-delay-3' },
        { text: 'Auto Sync', active: true },
      ],
    },
  },
  {
    name: 'VibeNet – Mini Social Media Platform',
    badges: [
      { text: 'CodeAlpha Project', isOrange: false },
      { text: 'MERN Full-Stack', isOrange: true },
    ],
    description:
      'A full-stack social media application enabling users to connect, share daily posts with image previews, comment on discussions, manage follower networks, and switch themes.',
    featuresHeading: 'Key Features:',
    features: [
      {
        label: 'Feeds & Posts',
        text: 'Dual Global & Following feeds with media preview attachments and live updates.',
      },
      {
        label: 'User Network & Profile',
        text: 'Complete user authentication, customizable profile bios, avatars, and follower/following tracking.',
      },
    ],
    tags: ['React.js', 'Node.js', 'Express', 'MongoDB', 'REST API', 'JWT Auth'],
    demoUrl: 'https://minisocialmediaclient.vercel.app/',
    codeUrl: 'https://github.com/maheswari3013/mini_social_media_client',
    visual: {
      gridBorderColor: 'rgba(139, 92, 246, 0.3)',
      blocks: [
        {
          text: '✨ VibeNet',
          style: { color: 'var(--c-secondary)', borderColor: 'rgba(139, 92, 246, 0.2)' },
        },
        { text: 'Global Feed', animClass: 'anim-delay-1' },
        { text: 'Comments', animClass: 'anim-delay-2' },
        {
          text: 'Social Hub',
          active: true,
          style: { borderColor: 'var(--c-secondary)', color: 'var(--c-secondary)' },
        },
      ],
    },
  },
  {
    name: 'VibeMeet – Real-time Video & Collaboration',
    badges: [
      { text: 'CodeAlpha Project', isOrange: false },
      { text: 'WebRTC & Sockets', isOrange: true },
    ],
    description:
      'A real-time conferencing and collaboration workspace offering video calling, screen sharing, file attachments, and an interactive multi-user shared whiteboard canvas.',
    featuresHeading: 'Key Features:',
    features: [
      {
        label: 'WebRTC & Sockets',
        text: 'Low-latency peer-to-peer video streaming and real-time Socket.io signaling rooms.',
      },
      {
        label: 'Shared Canvas & File Sharing',
        text: 'Multi-user interactive whiteboard canvas with draw/erase controls and instant file transfers.',
      },
    ],
    tags: ['WebRTC', 'Socket.io', 'React.js', 'Node.js', 'Express', 'HTML5 Canvas'],
    demoUrl: 'https://realtime-communication-client.vercel.app/',
    codeUrl: 'https://github.com/maheswari3013/realtime_communication_client-',
    visual: {
      gridBorderColor: 'rgba(6, 182, 212, 0.3)',
      blocks: [
        {
          text: '🎥 VibeMeet',
          style: { color: 'var(--c-accent)', borderColor: 'rgba(6, 182, 212, 0.2)' },
        },
        { text: 'WebRTC Video', animClass: 'anim-delay-1' },
        { text: 'Whiteboard', animClass: 'anim-delay-2' },
        { text: 'Live Sockets', active: true },
      ],
    },
  },
  {
    name: 'CollabBoard – Real-time Project Management',
    badges: [
      { text: 'CodeAlpha Project', isOrange: false },
      { text: 'Kanban Workflow', isOrange: true },
    ],
    description:
      'A collaborative project management dashboard featuring interactive Kanban boards (Backlog, To Do, In Progress, Done), real-time task assignments, priority tags, and shareable team invite links.',
    featuresHeading: 'Key Features:',
    features: [
      {
        label: 'Kanban Board & Workflow',
        text: 'Flexible column management, task prioritization, due dates, and real-time status transitions.',
      },
      {
        label: 'Team Collaboration',
        text: 'Member search invite modal, shareable join links, and task discussion threads.',
      },
    ],
    tags: ['React.js', 'Node.js', 'Express', 'MongoDB', 'Kanban', 'REST API'],
    demoUrl: 'https://management-tool-client-kappa.vercel.app/',
    codeUrl: 'https://github.com/maheswari3013/management_tool_client-',
    visual: {
      gridBorderColor: 'rgba(255, 153, 0, 0.3)',
      blocks: [
        {
          text: '⚡ CollabBoard',
          style: { color: 'var(--c-primary)', borderColor: 'rgba(255, 153, 0, 0.2)' },
        },
        { text: 'Kanban Boards', animClass: 'anim-delay-1' },
        { text: 'Task Assignee', animClass: 'anim-delay-2' },
        { text: 'Workflows', active: true },
      ],
    },
  },
];

export const CERTIFICATION_ITEMS = [
  {
    marker: 'marker-cyan',
    accent: 'text-cyan',
    date: 'Jul – Oct 2026 (12-Week Course)',
    badge: { text: 'NPTEL Elite | 4 Credits', variant: 'cyan' },
    title: 'Design & Implementation of Human-Computer Interfaces',
    organization: 'SWAYAM / NPTEL – IIT Guwahati (Funded by MoE, Govt. of India)',
    meta: 'Roll No: NPTEL26CS177S773401084 | Consolidated Score: 65% (Assignments: 24.38/25, Exam: 40.5/75)',
    highlights: [
      {
        label: 'HCI & Usability Engineering',
        text: 'Completed 12-week certified course covering Human-Computer Interaction principles, cognitive models, and interface design methodology.',
      },
      {
        label: 'Prototyping & Evaluation',
        text: 'Applied usability evaluation and user-centered prototyping techniques for interactive web products.',
      },
    ],
  },
  {
    marker: 'marker-orange',
    accent: 'text-orange',
    date: 'Jan – Apr 2026 (12-Week Course)',
    badge: { text: 'NPTEL Elite + Silver | 79%', variant: 'orange' },
    title: 'Cloud Computing',
    organization: 'SWAYAM / NPTEL – IIT Kharagpur (Funded by MoE, Govt. of India)',
    meta: 'Certificate ID: NPTEL26CS55S957200057 | Consolidated Score: 79% (Assignments: 25/25, Exam: 54.26/75) | Credits: 4',
    highlights: [
      {
        label: 'Cloud Architecture & Service Models',
        text: 'Mastered cloud infrastructure, IaaS/PaaS/SaaS service models, virtualization, and distributed storage concepts.',
      },
      {
        label: 'Cloud Security & Management',
        text: 'Explored cloud resource management, SLA fundamentals, and cloud security best practices.',
      },
    ],
  },
  {
    marker: 'marker-cyan',
    accent: 'text-cyan',
    date: 'Issued 10th Jan 2026',
    badge: { text: 'MeitY & Nasscom', variant: 'cyan' },
    title: 'Generative AI Literacy',
    organization: 'FutureSkills Prime & IT-ITeS SSC Nasscom',
    meta: 'Certificate ID: 26100109070 | Aligned to IT-ITeS Sector Skills Council Competency Standards',
    highlights: [
      {
        label: 'Generative AI Foundations',
        text: 'Completed foundational certification on Generative AI concepts, capabilities, and industry-aligned competency standards under the MeitY–Nasscom Digital Skilling Initiative.',
      },
    ],
  },
  {
    marker: 'marker-purple',
    accent: 'text-purple',
    date: '1st Sept 2025 – 23rd Dec 2025',
    badge: { text: 'Verified Certificate', variant: 'purple' },
    title: 'Artificial Intelligence Course',
    organization: 'Samsung Innovation Campus & ESSCI',
    meta: 'Certificate ID: SIC15392 | Issued by Samsung Southwest Asia & ESSCI',
    highlights: [
      {
        label: 'Machine Learning & Data Science',
        text: 'Completed intensive training in supervised learning, regression, classification, and neural network fundamentals.',
      },
      {
        label: 'AI Model Development',
        text: 'Applied practical AI concepts to solve data problems, preprocess datasets, and evaluate model performance.',
      },
    ],
  },
];

export const EDUCATION_ITEMS = [
  {
    marker: 'marker-orange',
    accent: 'text-orange',
    date: '2023 – 2027',
    title: 'Bachelor of Technology (B.Tech)',
    organization: 'Computer Science & Engineering',
    meta: 'Baba Institute of Technology and Sciences (BITS Vizag)',
    scoreLabel: 'Current CGPA:',
    scoreValue: '8.0',
  },
  {
    marker: 'marker-purple',
    accent: 'text-purple',
    date: '2021 – 2023',
    title: 'Intermediate (Class XII - MPC)',
    organization: 'Board of Intermediate Education',
    meta: 'Regency Junior College, Yanam',
    scoreLabel: 'Final Percentage:',
    scoreValue: '95.8%',
  },
  {
    marker: 'marker-cyan',
    accent: 'text-cyan',
    date: '2021',
    title: 'Secondary School Certificate (Class X - CBSE)',
    organization: 'CBSE Curriculum',
    meta: 'Jawahar Navodaya Vidyalaya, Yanam',
    scoreLabel: 'Final Percentage:',
    scoreValue: '93.4%',
  },
];
