import textToSqlImg from '../assets/project-text-to-sql.jpg';
import crmImg from '../assets/project-crm.jpg';
import cancerImg from '../assets/project-cancer-prediction.jpg';
import fakeNewsImg from '../assets/project-fake-news.jpg';
import forgeryImg from '../assets/project-forgery-detection.jpg';

/**
 * Featured projects.
 * Replace placeholder GitHub and live demo URLs with your actual repository links.
 */
export const projects = [
  {
    id: 'text-to-sql-ai',
    title: 'Text-to-SQL using AI',
    category: 'AI & Backend',
    date: null,
    image: textToSqlImg,
    imageAlt: 'Visualization of natural language transforming into structured database queries',
    shortDescription:
      'An AI-powered system that converts natural language questions into validated SQL queries using multiple language models and a FastAPI backend.',
    technologies: ['Python', 'FastAPI', 'SQL', 'SAP HANA', 'SQLCoder', 'Qwen', 'Ollama'],
    highlights: [
      'Developed an AI-powered system that converts natural language questions into SQL queries.',
      'Integrated multiple language models for SQL generation and validation.',
      'Implemented database schema-based query generation.',
      'Designed a FastAPI backend for processing user requests.',
      'Implemented SQL comparison and validation using SQLGlot.',
    ],
    githubUrl: 'https://github.com/YOUR_GITHUB_USERNAME/text-to-sql-ai',
    demoUrl: null,
    isPlaceholderLinks: true,
    featured: true,
  },
  {
    id: 'crm-lead-management',
    title: 'CRM Lead Management System',
    category: 'Frontend & Full Stack',
    date: null,
    image: crmImg,
    imageAlt: 'Isometric interface representation of a CRM lead management dashboard',
    shortDescription:
      'A modern CRM frontend for managing leads, opportunities, tasks, analytics dashboards, priority workflows, and light/dark themes.',
    technologies: ['React.js', 'Vite', 'Tailwind CSS', 'React Router', 'JavaScript'],
    highlights: [
      'Developed a modern CRM frontend for managing leads and opportunities.',
      'Implemented lead management, task tracking, dashboards and analytics interfaces.',
      'Created reusable components and responsive layouts.',
      'Designed lead hierarchy, priority management and comment sections.',
      'Implemented light and dark mode support.',
    ],
    githubUrl: 'https://github.com/YOUR_GITHUB_USERNAME/crm-lead-management',
    demoUrl: 'https://your-crm-demo-url.example.com',
    isPlaceholderLinks: true,
    featured: true,
  },
  {
    id: 'cancer-prediction-system',
    title: 'Cancer Prediction System',
    category: 'Machine Learning',
    date: 'Aug. 2022',
    image: cancerImg,
    imageAlt: 'Abstract visualization of cellular spheres and neural network nodes',
    shortDescription:
      'A machine learning-based cancer prediction web application pairing data preprocessing and trained Scikit-learn models with 90% prediction accuracy.',
    technologies: ['Python', 'Flask', 'Django', 'Scikit-learn', 'Pandas', 'Matplotlib', 'Seaborn'],
    highlights: [
      'Built a cancer prediction model to analyze patient data and identify risk patterns using Scikit-learn.',
      'Cleaned datasets, tested multiple algorithms, and visualized results using Matplotlib and Seaborn.',
      'Achieved 90% prediction accuracy.',
      'Integrated the trained model with a web application and interactive prediction interface.',
    ],
    githubUrl: 'https://github.com/YOUR_GITHUB_USERNAME/cancer-prediction-system',
    demoUrl: null,
    isPlaceholderLinks: true,
    featured: false,
  },
  {
    id: 'fake-news-detection',
    title: 'Fake News Detection',
    category: 'NLP & Machine Learning',
    date: 'Mar. 2024',
    image: fakeNewsImg,
    imageAlt: 'Conceptual visualization of document layers filtered through an optical prism',
    shortDescription:
      'An NLP classification system using TF-IDF vectorization and multiple ML classifiers to predict whether news articles are real or fake.',
    technologies: ['Python', 'Machine Learning', 'NLP', 'Scikit-learn', 'Pandas', 'TF-IDF'],
    highlights: [
      'Built an ML model to classify news articles as real or fake using NLP and text feature extraction.',
      'Preprocessed and vectorized text data using TF-IDF; trained and compared multiple classifiers.',
      'Evaluated performance across news datasets and built a user-friendly prediction interface.',
    ],
    githubUrl: 'https://github.com/YOUR_GITHUB_USERNAME/fake-news-detection',
    demoUrl: null,
    isPlaceholderLinks: true,
    featured: false,
  },
  {
    id: 'digital-forgery-detection',
    title: 'Digital Forgery Detection',
    category: 'Deep Learning',
    date: 'Feb. 2025',
    image: forgeryImg,
    imageAlt: 'Abstract visualization of a glass photograph frame scanned by a laser grid',
    shortDescription:
      'A computer vision and deep learning system using CNNs and OpenCV feature extraction to identify digitally manipulated images and documents.',
    technologies: ['Python', 'OpenCV', 'CNN', 'Deep Learning', 'Scikit-learn'],
    highlights: [
      'Developed a model to detect digitally forged images and documents using CNNs and feature extraction.',
      'Preprocessed image datasets with OpenCV, applied classification algorithms, and evaluated with multiple metrics.',
      'Designed an end-to-end pipeline to identify manipulated digital content.',
    ],
    githubUrl: 'https://github.com/YOUR_GITHUB_USERNAME/digital-forgery-detection',
    demoUrl: null,
    isPlaceholderLinks: true,
    featured: false,
  },
];

export const projectCategories = [
  'All',
  'Frontend & Full Stack',
  'AI & Backend',
  'Machine Learning',
  'NLP & Machine Learning',
  'Deep Learning',
];
