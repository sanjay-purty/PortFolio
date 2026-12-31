/**
 * SINGLE SOURCE OF TRUTH for the whole site.
 * Edit this file only — no component needs to change.
 * Data comes from Sanjay's resume. Anything `null` is unknown and is rendered
 * as a clearly-marked placeholder (never a dead "#" link).
 */

export const person = {
  name: 'Sanjay Purty',
  shortName: 'SANJAY',
  role: 'Full-Stack & Flutter Developer',
  tagline: 'BCA Undergraduate · MERN Stack · Flutter',
  location: 'Jamshedpur, Jharkhand, India',
  photo: '/sanjay.jpg',
  siteUrl: 'https://sanjay-purty.vercel.app',
  availability: 'Available for Opportunities',
  heroTitle: ['Building Digital', 'Experiences That', 'Make an Impact.'],
  heroSubtitle:
    "I'm Sanjay, a BCA student and full-stack & Flutter developer passionate about building modern, scalable, and user-friendly applications.",
  summary:
    'Full-stack and mobile app developer pursuing a Bachelor of Computer Applications (2024–2027), with hands-on internship experience across production Flutter and full-stack web applications. Practical experience building secure authentication flows, REST APIs and responsive user interfaces.',
  about: [
    'BCA student graduating in 2027 from Netaji Subhas University, Jamshedpur.',
    'Passionate about full-stack development, from REST APIs and databases to polished interfaces.',
    'Interested in the MERN stack and mobile app development with Flutter.',
    'I enjoy solving real-world problems through technology.',
    'Always learning and building practical projects.',
  ],
}

export const contact = {
  email: 'rpurty582@gmail.com',
  // Resume lists a phone number; intentionally not published on the site.
}

export const social = {
  github: 'https://github.com/sanjay-purty',
  linkedin: 'https://linkedin.com/in/sanjay-purty05',
  email: `mailto:${contact.email}`,
}

// Put the PDF in /public and keep the filename in sync. Set to null to disable the button.
export const resume = { url: '/Sanjay-Purty-Resume.pdf', filename: 'Sanjay-Purty-Resume.pdf' }

export const education = [
  {
    school: 'Netaji Subhas University, Jamshedpur',
    degree: 'Bachelor of Computer Applications (BCA)',
    period: '2024 – 2027 (Expected)',
    startYear: 2024,
  },
]

export const experience = [
  {
    role: 'Full Stack Developer (PPO-cum-Internship)',
    company: 'TechCoder Software Pvt. Ltd.',
    place: 'Sidhgora, Jamshedpur',
    period: '04 Sep 2026 – Present',
    current: true,
    note: 'Live production app: BSafeLinkR',
    points: [
      'Developing and maintaining the live BSafeLinkR mobile application in Flutter and Dart alongside full-stack web modules.',
      'Engineered end-to-end user authentication workflows and real-time data synchronization backed by Supabase schemas.',
      'Built and integrated RESTful APIs, optimized database queries, and executed debugging, testing, and feature deployments.',
    ],
  },
  {
    role: 'Software Engineering Intern',
    company: 'Yuga Yatra Retail (OPC) Private Limited',
    place: '',
    period: '24 Aug 2026 – 24 Oct 2026',
    current: false,
    note: '2-month internship',
    points: [
      'Completed a 2-month Software Engineering Internship, contributing to application modules, code reviews, and sprint deliverables.',
    ],
  },
]

/**
 * Skills. `icon` keys map to src/lib/icons.jsx. No percentage bars: the resume
 * gives no proficiency data, so none is invented. Optionally add `level: '...'`.
 */
export const skillGroups = [
  { id: 'frontend', label: 'Frontend', blurb: 'Interfaces that are responsive, accessible and fast.', items: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Tailwind CSS'] },
  { id: 'backend', label: 'Backend & APIs', blurb: 'Server-side logic, RESTful APIs and validation.', items: ['Node.js', 'Express.js', 'PHP', 'REST APIs'] },
  { id: 'database', label: 'Databases', blurb: 'Relational and NoSQL data modelling.', items: ['MongoDB', 'MySQL', 'Supabase'] },
  { id: 'mobile', label: 'Mobile', blurb: 'Cross-platform apps with Flutter.', items: ['Flutter', 'Dart'] },
  { id: 'tools', label: 'Tools', blurb: 'Everyday tooling for building and shipping.', items: ['Git', 'GitHub', 'VS Code', 'Postman'] },
]

// Technologies shown in the marquee.
export const marquee = ['React.js', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'HTML5', 'CSS3', 'PHP', 'MySQL', 'Flutter', 'Dart', 'Supabase', 'Tailwind CSS', 'Git', 'GitHub']

/**
 * Projects. `repo` / `live` / `image` are null until real values exist:
 *  - repo null  -> button links to the GitHub profile, labelled honestly
 *  - live null  -> "Live demo" shown disabled
 *  - image null -> generated cover marked "Screenshot to be added"
 * `details` are only facts from the resume / Sanjay's own descriptions.
 */
export const projects = [
  {
    id: 'bsafelink',
    name: 'BSafeLink',
    kind: 'Mobile · Live production app',
    short: 'A Flutter-based safety and transportation application with parent and driver modules.',
    details: [
      'Live production mobile application (BSafeLinkR) built in Flutter and Dart.',
      'Parent and driver modules.',
      'End-to-end authentication and real-time data synchronization backed by Supabase schemas.',
      'Built and maintained during the full-stack role at TechCoder Software Pvt. Ltd.',
    ],
    tags: ['Flutter', 'Dart', 'Supabase', 'REST APIs'],
    repo: null, live: null, image: null,
  },
  {
    id: 'travel-adda',
    name: 'TravelAdda',
    kind: 'Web app · Travel booking & itineraries',
    short: 'A responsive travel discovery and booking interface with destination filtering, package comparison and inquiry workflows.',
    details: [
      'Responsive travel discovery and booking interface.',
      'Destination filtering and package comparison.',
      'Inquiry workflows for visitors.',
    ],
    tags: ['React.js', 'Tailwind CSS', 'Node.js'],
    repo: 'https://github.com/sanjay-purty/TravelAdda', live: null, image: null,
  },
  {
    id: 'ekart',
    name: 'e-Kart',
    kind: 'Web app · E-commerce',
    short: 'An e-commerce project. Visit the repository for its implementation details.',
    details: [
      'E-commerce project by Sanjay Purty.',
      'Open the GitHub repository to explore the code and project details.',
    ],
    tags: ['E-commerce'],
    repo: 'https://github.com/sanjay-purty/e-Kart', live: null, image: '/ekart-cover.svg',
  },  {
    id: 'mockmate',
    name: 'MockMate',
    kind: 'MERN · AI interview preparation',
    short: 'A full-stack mock interview platform where candidates practice role-specific technical questions with structured feedback.',
    details: [
      'Full-stack MERN application for interview practice.',
      'REST APIs for session management, user authentication and performance history tracking across sessions.',
      'Structured feedback on role-specific technical questions.',
    ],
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    repo: 'https://github.com/riyaghosh-tech/Meet-Sphere', live: null, image: null,
  },
  {
    id: 'school-management',
    name: 'School Management System',
    kind: 'Web portal · PHP & MySQL',
    short: 'A role-based web portal for student admissions, attendance records, fee tracking and academic schedules.',
    details: [
      'Role-based portal for admissions, attendance, fee tracking and academic schedules.',
      'Normalized MySQL tables with server-side PHP validation to streamline administrative workflows and data retrieval.',
    ],
    tags: ['PHP', 'MySQL', 'HTML5', 'CSS3', 'JavaScript'],
    repo: 'https://github.com/sanjay-purty/college-management', live: null, image: null,
  },
  {
    id: 'network-transfer',
    name: 'Network Data Transfer System',
    kind: 'Networking project',
    short: 'A practical networking project that demonstrates data transfer between computers using IP addresses.',
    details: [
      'Demonstrates data transfer between computers using IP addresses.',
      'Technology stack: to be added by Sanjay.',
    ],
    tags: ['Networking'],
    repo: 'https://github.com/sanjay-purty/IP_Address', live: null, image: null,
  },
  {
    id: 'soical-meet',
    name: '-Soical-Meet-',
    kind: 'JavaScript · Public repository',
    short: 'A public JavaScript repository. Open GitHub for the project code and details.',
    details: [
      'Public JavaScript project by Sanjay Purty.',
      'Open the GitHub repository to explore its code and documentation.',
    ],
    tags: ['JavaScript'],
    repo: 'https://github.com/sanjay-purty/-Soical-Meet-', live: null, image: '/soical-meet-cover.svg',
  },
]

export const journey = [
  { title: 'Started with HTML & CSS', text: 'Learned how the web is structured and styled — the foundation for everything after.', tech: ['HTML5', 'CSS3'] },
  { title: 'JavaScript & frontend development', text: 'Moved from static pages to interactive interfaces with JavaScript.', tech: ['JavaScript'] },
  { title: 'Backend with PHP & MySQL', text: 'Began server-side development and relational databases — later applied in the School Management System.', tech: ['PHP', 'MySQL'] },
  { title: 'React.js & the MERN stack', text: 'Explored component-based UIs and full-stack JavaScript with Node, Express and MongoDB.', tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'] },
  { title: 'Flutter applications', text: 'Started building cross-platform mobile apps with Flutter and Dart, including the live BSafeLinkR app.', tech: ['Flutter', 'Dart'] },
  { title: 'Improving full-stack skills', text: 'Currently deepening full-stack development: authentication, APIs, databases and deployment.', tech: ['Supabase', 'REST APIs', 'Git'], current: true },
]

export const faqs = [
  { q: 'What do you build?', a: 'Full-stack web applications with React, Node.js, Express and MongoDB (or PHP and MySQL), and cross-platform mobile apps with Flutter and Dart.' },
  { q: 'Are you open to new opportunities?', a: 'Yes. The quickest way to reach me is the contact form below or by email.' },
  { q: 'What are you working on right now?', a: 'I am a Full Stack Developer (PPO-cum-Internship) at TechCoder Software Pvt. Ltd., working on the live BSafeLinkR mobile app in Flutter with Supabase.' },
  { q: 'When do you graduate?', a: 'I am pursuing a BCA at Netaji Subhas University, Jamshedpur (2024–2027, expected).' },
  { q: 'Where can I see your code?', a: 'On my GitHub profile. Individual repository links are added to the project cards as they are published.' },
  { q: 'Where are you based?', a: 'Jamshedpur, Jharkhand, India.' },
]

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

/* ---------------- Skills page: animated tech tree ----------------
   Positions are in a 1000 x 570 design grid. `projects: []` is empty on purpose:
   fill in { name, description, link } for each skill yourself. */
export const skillTree = {
  branches: [
    { id: 'frontend', name: 'Frontend', color: '#22d3ee', x: 235, y: 338, path: 'M500 552 C500 470 235 500 235 366', skills: ['react', 'javascript', 'html5', 'tailwindcss'] },
    { id: 'backend', name: 'Backend', color: '#38bdf8', x: 425, y: 242, path: 'M500 552 C500 430 425 430 425 270', skills: ['nodedotjs', 'express', 'php'] },
    { id: 'mobile', name: 'Mobile', color: '#39ff6a', x: 575, y: 242, path: 'M500 552 C500 430 575 430 575 270', skills: ['flutter', 'dart'] },
    { id: 'database', name: 'Database', color: '#34d399', x: 765, y: 338, path: 'M500 552 C500 470 765 500 765 366', skills: ['mongodb', 'mysql', 'supabase'] },
  ],
  skills: {
    react: { name: 'React.js', count: 2, pos: [85, 262], tagline: 'JavaScript UI library', about: 'React is a JavaScript library for building user interfaces out of small, reusable components. It updates only the parts of the page that change, which keeps apps fast and easy to reason about.', usedFor: 'Interactive front ends, single-page apps and dashboards.', concepts: ['Components', 'Hooks', 'State & props', 'JSX'], goesWith: ['javascript', 'tailwindcss', 'nodedotjs'], projects: [] },
    javascript: { name: 'JavaScript', count: 1, pos: [70, 338], tagline: 'The language of the web', about: 'JavaScript is the programming language that makes web pages interactive. It runs in every browser, and with Node.js it also runs on servers, so one language can cover the whole stack.', usedFor: 'Page behaviour, API calls, form handling and app logic on both client and server.', concepts: ['ES6+', 'Async / await', 'DOM', 'Fetch API'], goesWith: ['react', 'nodedotjs', 'html5'], projects: [] },
    html5: { name: 'HTML5 & CSS3', count: 1, pos: [85, 414], tagline: 'Structure and style of every page', about: 'HTML gives a page its structure and meaning, and CSS controls how it looks. Together they decide layout, colours, spacing and how a site adapts from a phone to a large monitor.', usedFor: 'Page layout, semantic markup, responsive design and animations.', concepts: ['Semantic HTML', 'Flexbox', 'Grid', 'Responsive design'], goesWith: ['tailwindcss', 'javascript', 'react'], projects: [] },
    tailwindcss: { name: 'Tailwind CSS', count: 1, pos: [262, 480], tagline: 'Utility-first CSS framework', about: 'Tailwind CSS lets you style elements by combining small utility classes right in the markup. It keeps styles consistent, avoids writing lots of custom CSS and makes responsive design quick.', usedFor: 'Fast, consistent UI styling, themes and responsive layouts.', concepts: ['Utility classes', 'Responsive variants', 'Dark mode', 'Design tokens'], goesWith: ['react', 'html5'], projects: [] },
    nodedotjs: { name: 'Node.js', count: 2, pos: [310, 92], tagline: 'JavaScript on the server', about: 'Node.js is a runtime that runs JavaScript outside the browser. Its non-blocking, event-driven design makes it a good fit for APIs and real-time apps that handle many requests at once.', usedFor: 'Backend servers, REST APIs, tooling and real-time features.', concepts: ['npm', 'Event loop', 'Async I/O', 'Modules'], goesWith: ['express', 'mongodb', 'javascript'], projects: [] },
    express: { name: 'Express.js', count: 1, pos: [262, 168], tagline: 'Minimal web framework for Node', about: 'Express is a small, flexible framework on top of Node.js. It handles routing and middleware, so building a REST API with authentication and validation takes only a few clear steps.', usedFor: 'REST APIs, routing, middleware and authentication.', concepts: ['Routing', 'Middleware', 'REST APIs', 'Authentication'], goesWith: ['nodedotjs', 'mongodb', 'react'], projects: [] },
    php: { name: 'PHP', count: 1, pos: [272, 242], tagline: 'Server-side scripting language', about: 'PHP is a long-established language that runs on the server and builds web pages dynamically. Paired with MySQL it powers a large share of the web, from small sites to big platforms.', usedFor: 'Server-rendered pages, form handling, sessions and database-backed sites.', concepts: ['Forms & sessions', 'PDO / MySQLi', 'Server-rendered pages', 'Authentication'], goesWith: ['mysql', 'html5'], projects: [] },
    flutter: { name: 'Flutter', count: 1, pos: [705, 105], tagline: 'One codebase, many platforms', about: "Flutter is Google's UI toolkit for building apps for Android, iOS, web and desktop from a single codebase. Everything on screen is a widget, and hot reload shows changes almost instantly.", usedFor: 'Cross-platform mobile apps with smooth, custom interfaces.', concepts: ['Widgets', 'State management', 'Hot reload', 'Material UI'], goesWith: ['dart', 'supabase'], projects: [] },
    dart: { name: 'Dart', count: 1, pos: [740, 185], tagline: 'The language behind Flutter', about: 'Dart is the programming language used to write Flutter apps. It is typed, has sound null safety and handles asynchronous work cleanly with Futures and Streams.', usedFor: 'All Flutter app logic: screens, state, networking and data models.', concepts: ['Null safety', 'Futures & async', 'Classes', 'Streams'], goesWith: ['flutter'], projects: [] },
    mongodb: { name: 'MongoDB', count: 1, pos: [912, 262], tagline: 'Document database', about: 'MongoDB stores data as flexible, JSON-like documents instead of rigid tables. That fits JavaScript apps well, and it makes it easy to change the shape of data as a project grows.', usedFor: 'Storing app data for Node and Express back ends.', concepts: ['Collections', 'Documents', 'Queries', 'Indexes'], goesWith: ['nodedotjs', 'express'], projects: [] },
    mysql: { name: 'MySQL', count: 1, pos: [925, 338], tagline: 'Relational database', about: 'MySQL stores data in tables linked by keys and is queried with SQL. It is a good fit for structured data where relationships matter, such as users, orders and records.', usedFor: 'Structured data for PHP and other server-side apps.', concepts: ['Tables & keys', 'Joins', 'Normalization', 'Indexes'], goesWith: ['php', 'supabase'], projects: [] },
    supabase: { name: 'Supabase', count: 1, pos: [912, 414], tagline: 'Open-source backend as a service', about: 'Supabase gives a project a Postgres database, user authentication and file storage in one place, with ready-made APIs. It saves a lot of setup time for app back ends.', usedFor: 'Auth, database and storage for web and mobile apps.', concepts: ['Postgres', 'Auth', 'Storage', 'Row-level security'], goesWith: ['flutter', 'mysql', 'react'], projects: [] },
  },
  tools: [
    { name: 'Git', icon: 'git' }, { name: 'GitHub', icon: 'github' }, { name: 'VS Code', icon: 'vscode' },
    { name: 'Postman', icon: 'postman' }, { name: 'Supabase', icon: 'supabase' },
  ],
  workflow: [['Write', 'vscode'], ['Commit', 'git'], ['Push', 'github'], ['Test', 'postman'], ['Store', 'supabase']],
  focusAreas: [
    { label: 'Full-stack web', sub: 'MERN, PHP & MySQL', meta: '3 projects', n: 3, branches: ['frontend', 'backend'] },
    { label: 'Mobile apps', sub: 'Flutter & Dart', meta: '1 project', n: 1, branches: ['mobile'] },
    { label: 'REST APIs & authentication', sub: 'Node.js & Express.js', meta: '2 projects', n: 2, branches: ['backend'] },
    { label: 'Databases', sub: 'MongoDB, MySQL, Supabase', meta: '3 projects', n: 3, branches: ['database'] },
  ],
  questLog: [
    { title: 'Full Stack Developer', tag: 'PPO-cum-Internship', sub: 'TechCoder Software Pvt. Ltd.', date: 'Sep 2026 – present', now: true },
    { title: 'Software Engineering Intern', sub: 'Yuga Yatra Retail (OPC) Pvt. Ltd.', date: 'Aug – Oct 2026' },
    { title: 'BCA', sub: 'Netaji Subhas University, Jamshedpur', date: 'Expected 2027' },
  ],
  copy: {
    stripTitle: 'Skill tree',
    stripText: 'Hover any skill to light up its branch. Click a branch name (Frontend, Backend, Mobile, Database) to explore it, or click any skill to open its About panel. Click empty space or press Esc to reset.',
    hint: 'Click a branch or a skill',
  },
}
