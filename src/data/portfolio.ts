export const personalInfo = {
  fullName: 'John Mark S. Reyes',
  title: 'Software Developer',
  shortIntro:
    'A passionate IT graduate ready to bring fresh skills, creativity, and dedication to a professional team.',
  email: 'johnmarkreyes369@gmail.com',
  phone: '0921-594-7015',
  location: 'Brgy. Quezon, Lipa City, Batangas',
  linkedin: 'https://linkedin.com/in/john-mark-reyes',
  github: 'https://github.com/jeem-xx',
  resumePath: '/JohnMarkReyes_Resume.pdf',
};

export const aboutMe = {
  summary:
    'I am a Bachelor of Science in Information Technology graduate who enjoys learning new technologies and solving real-world problems through data and technology. My interests include data analytics, database management, and software development, and I am always looking for opportunities to improve my skills and contribute to meaningful projects.',
  goal:
    'Seeking an entry-level IT position where I can apply my technical and analytical skills while contributing to organizational success and continuously developing my professional expertise.',
  education: [
    {
      degree: 'Bachelor of Science in Information Technology',
      school: 'STI College Lipa',
      period: 'Graduated: 2026',
    },
    {
      degree: 'Senior High School – Mobile Application and Web Development',
      school: 'STI College Lipa',
      period: '2020 – 2022',
    },
  ],
  experience: {
    role: 'IT / Data Analytics Intern (OJT)',
    company: 'CANB Inc.',
    period: 'January 2026 – April 2026',
    highlights: [
      'Developed and maintained SQL databases using Microsoft SQL Server, including table creation, normalization, and execution of queries for data management and reporting.',
      'Collected, cleaned, and validated attendance and sales data to ensure accuracy, consistency, and readiness for analysis and business reporting.',
      'Built and supported Power BI dashboards through data modeling, transformation, and visualization to enable data-driven insights and decision-making.',
    ],
  },
};

export const achievements = [
  { label: 'Projects Completed', value: 2, suffix: '+' },
  { label: 'Certifications Earned', value: 4, suffix: '' },
  { label: 'Months OJT Experience', value: 4, suffix: '' },
  { label: 'Years in IT Education', value: 4, suffix: '+' },
];

export const skillCategories = [
  {
    title: 'Programming',
    skills: [
      { name: 'Java', level: 75 },
      { name: 'C#', level: 70 },
    ],
  },
  {
    title: 'Web Development',
    skills: [
      { name: 'HTML', level: 85 },
      { name: 'CSS', level: 85 },
      { name: 'JavaScript', level: 80 },
      { name: 'Bootstrap', level: 80 },
    ],
  },
  {
    title: 'Databases',
    skills: [
      { name: 'SQL Server', level: 85 },
      { name: 'T-SQL', level: 85 },
      { name: 'ER Modeling', level: 80 },
    ],
  },
  {
    title: 'Data & BI',
    skills: [
      { name: 'Data Cleaning', level: 85 },
      { name: 'Data Transformation', level: 85 },
      { name: 'Microsoft Power BI', level: 88 },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'SSMS', level: 85 },
      { name: 'VS Code', level: 90 },
      { name: 'MS Excel', level: 85 },
    ],
  },
  {
    title: 'Soft Skills',
    skills: [
      { name: 'Problem Solving', level: 90 },
      { name: 'Analytical Thinking', level: 90 },
      { name: 'Team Collaboration', level: 88 },
      { name: 'Adaptability', level: 92 },
    ],
  },
];

export const projects = [
  {
    title: 'Benta PH Web Application',
    role: 'Front-End Developer',
    description:
      'Designed and developed a responsive user interface using HTML, CSS, JavaScript, and Bootstrap for a modern web application experience.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    gradient: 'from-sky-500/20 to-blue-600/20',
  },
  {
    title: 'LearnIT Capstone Project',
    role: 'Front-End Developer',
    description:
      'Built and implemented the front-end interface of an AI-based learning application designed for both web and mobile platforms.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
    gradient: 'from-violet-500/20 to-purple-600/20',
  },
];

export const certifications = [
  {
    title: 'On-the-Job Training (OJT) Completion Certificate',
    issuer: 'CANB Inc.',
    year: '2026',
  },
  {
    title: 'Skills to Succeed Academy – Certificate of Achievement',
    issuer: 'Skills to Succeed Academy',
    year: '2025',
  },
  {
    title: 'Introduction to S/4HANA using Global Bike',
    issuer: 'SAP University Alliances',
    year: '2024',
  },
  {
    title: 'Data Science, Artificial Intelligence and Business Analytics',
    issuer: 'DATABIZ Conference',
    year: '2024',
  },
];

export const navLinks = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];
