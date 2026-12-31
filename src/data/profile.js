import profilePhoto from '../assets/profile.jpg';

/**
 * Centralized personal & site configuration.
 * Updated with verified details from Dhanush M.'s resume PDF.
 */
export const profile = {
  name: 'Dhanush M',
  initials: 'DM',
  brandLabel: 'dhanush.dev',
  title: 'Full Stack Developer | React Developer | Python Developer',
  roles: [
    'Full Stack Developer',
    'React Developer',
    'Python Developer',
    'AI & ML Graduate',
  ],
  location: 'Coimbatore, Tamil Nadu, India',
  email: 'dhanushmanikandan10@gmail.com',
  phone: '+91 9952202716',
  tagline: 'Building modern, scalable and user-friendly digital experiences.',
  avatar: profilePhoto,
  avatarAlt: 'Portrait photo of Dhanush M.',
  availabilityLabel: 'Open to software engineering opportunities',
  languages: ['Tamil', 'English'],

  social: {
    github: {
      url: 'https://github.com/DHANUSHMANIKANDAN',
      label: 'GitHub',
      isPlaceholder: false,
    },
    linkedin: {
      url: 'https://www.linkedin.com/in/dhanush001m',
      label: 'LinkedIn',
      isPlaceholder: false,
    },
  },

  resume: {
    url: '/Dhanush_M_Resume.pdf',
    fileName: 'Dhanush_M_Resume.pdf',
    available: true,
  },

  aboutParagraphs: [
    'I am a passionate Full Stack Developer and B.Tech Artificial Intelligence and Machine Learning graduate with hands-on experience in frontend development, Python, React.js and backend technologies.',
    'I have gained practical industry experience through internships and professional roles involving responsive web development, REST API integration, application development and technical support.',
    'I enjoy building scalable applications, solving real-world problems and continuously learning emerging technologies. My goal is to contribute to innovative software solutions while growing as a skilled software engineer.',
  ],

  highlights: [
    { value: '8.08', label: 'B.Tech GPA / 10', sublabel: 'SNS College of Technology' },
    { value: '2', label: 'Industry Roles', sublabel: 'Frontend & IT Support' },
    { value: '2', label: 'Internships', sublabel: 'Full Stack & Frontend' },
    { value: '5', label: 'Featured Projects', sublabel: 'AI, React, ML & NLP' },
  ],
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'internships', label: 'Internships' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export const services = [
  {
    id: 'frontend',
    icon: 'Layout',
    title: 'Frontend Development',
    description:
      'Clean, accessible, and interactive user interfaces built with modern HTML5, CSS3, JavaScript, and Tailwind CSS.',
  },
  {
    id: 'fullstack',
    icon: 'Layers',
    title: 'Full Stack Development',
    description:
      'End-to-end web applications combining responsive React frontends with structured Python backends and relational databases.',
  },
  {
    id: 'react',
    icon: 'Atom',
    title: 'React.js Development',
    description:
      'Reusable component architectures using React Hooks, React Router, Axios integration, and smooth state flows.',
  },
  {
    id: 'python-backend',
    icon: 'Server',
    title: 'Python Backend Development',
    description:
      'Maintainable server-side logic and applications using Python, Django, Flask, FastAPI, and object-oriented design.',
  },
  {
    id: 'rest-api',
    icon: 'Webhook',
    title: 'REST API Development',
    description:
      'Structured CRUD APIs with authentication, filtering, searching, ordering, pagination, and clear error handling.',
  },
  {
    id: 'responsive',
    icon: 'Smartphone',
    title: 'Responsive Website Development',
    description:
      'Mobile-first layouts engineered to adapt smoothly across phones, tablets, laptops, and large desktop displays.',
  },
  {
    id: 'ai-ml',
    icon: 'BrainCircuit',
    title: 'AI and Machine Learning Applications',
    description:
      'Data preprocessing, model training, evaluation, and web integration for NLP, computer vision, and prediction systems.',
  },
];
