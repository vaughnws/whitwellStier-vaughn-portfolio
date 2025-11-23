import { Project, Skill } from '../types';

export const projects: Project[] = [
  {
    id: 1,
    title: 'RRC Edu AI',
    description: 'AI-powered educational assistant built for Red River College students. Provides intelligent tutoring, assignment help, and study resources using advanced language models.',
    image: '/projects/EduAI.png',
    tags: ['React', 'Vercel', 'OpenRouter', 'Supabase'],
    github: 'https://github.com/vaughnws/RRC_Edu_AI',
    demo: 'https://rrc-edu-ai.vercel.app/'
  },
  {
    id: 2,
    title: 'Pi-Hub Development Tool',
    description: 'Portable development environment with automated documentation, testing, and deployment features, and self healing capabilities, designed to be user-friendly and efficient.',
    image: '/projects/pihub.jpg',
    tags: ['Docker', 'Python', 'React', 'N8N', 'Ollama'],
    github: 'https://github.com/vaughnws/Pi-Hub'
  },
    {
    id: 3,
    title: 'Ground Control Station',
    description: 'Custom-built ground control station for UAV operations. Features real-time telemetry monitoring, mission planning, autonomous flight control, and video streaming integration.',
    image: '/projects/gcs2.jpeg',
    tags: ['C++', 'Fusion360', 'BASH'],
    reddit: 'https://www.reddit.com/r/drones/comments/1b6e5y0/my_custom_ground_control_station/'
  },
  {
    id: 4,
    title: 'Method Explorer',
    description: 'Java development tool for exploring and analyzing class methods. Features include method signature analysis, inheritance tree visualization, and real-time code insights.',
    image: '/projects/melogo.png',
    tags: ['JavaFX', 'Maven', 'PostgreSQL'],
    github: 'https://github.com/vaughnws/methodexplorer'
  },
  {
    id: 5,
    title: 'RRC Grade Tracker',
    description: 'Comprehensive grade tracking application for college students. Track assignments, calculate GPA, visualize performance trends, and manage multiple courses efficiently.',
    image: '/projects/gt.png',
    tags: ['JavaFX', 'Gradle', 'PostgreSQL'],
    github: 'https://github.com/vaughnws/GradeTracker'
  },
  {
    id: 6,
    title: 'JDoc Generator',
    description: 'Automated JavaDoc documentation generator. Analyzes Java source code and generates comprehensive, properly formatted Javadoc comments with intelligent parameter and return value descriptions.',
    image: '/projects/jdoc.png',
    tags: ['JavaFX', 'BASH', 'CMD'],
    github: 'https://github.com/vaughnws/JDocGenerator'
  },
  {
    id: 7,
    title: 'Directional Antenna Array',
    description: 'High-gain directional antenna array system designed for long-range communication. Includes RF simulation, custom PCB design, and mechanical integration for autonomous tracking.',
    image: '/projects/antenna.png',
    tags: ['ve2dbe', 'Fusion360', 'Qucs'],
    reddit: 'https://www.reddit.com/r/amateurradio/comments/1ayrfki/my_directional_array_for_my_ground_control_station/'
  }
];

export const skills: Skill[] = [
  // Frontend
  { name: 'JavaScript', category: 'frontend' },
  { name: 'CSS', category: 'frontend' },
  { name: 'HTML5', category: 'frontend' },
  { name: 'React', category: 'frontend' },

  // Backend
  { name: 'Python', category: 'backend' },
  { name: 'Java', category: 'backend' },
  { name: 'Ruby', category: 'backend' },
  { name: 'PHP', category: 'backend' },

  // Database & Infrastructure
  { name: 'PostgreSQL', category: 'database' },
  { name: 'Rails', category: 'database' },
  { name: 'Git', category: 'database' },
  { name: 'Docker', category: 'database' },

  // Hardware and Design
  { name: 'Onshape/Fusion', category: 'hardware' },
  { name: 'RF Simulation', category: 'hardware' },
  { name: '3D Printing', category: 'hardware' },
  { name: 'Systems Integration', category: 'hardware' },
  { name: 'ARDU/PX4', category: 'hardware' },
  { name: 'MILTAK/CIVTAK', category: 'hardware' }
];

export const skillCategories = {
  frontend: 'Frontend',
  backend: 'Backend',
  database: 'Database & Infrastructure',
  hardware: 'Hardware and Design'
};

export const flavorTexts = [
        "How's it going :)",
        "Welcome to my portfolio.",
        "I'm probably working on a project.",
        "I love solving problems.",
        "Let's make something together.",
        "Hey there 👋",
        "I'm Always up for a challenge.",
        "I write code and occasionally make things",
        "I love learning new things.",
        "Builder of bugs... I mean features"
];

export const codeSnippets = [
  {
    language: 'JavaScript',
    code: `const developer = {\n  name: "Vaughn WS",\n  role: "Full Stack Dev",\n  passion: "Building things"\n};`
  },
  {
    language: 'CSS',
    code: `.awesome-developer {\n  display: flex;\n  creativity: maximum;\n  problem-solving: 100%;\n}`
  },
  {
    language: 'Java',
    code: `public class Developer {\n  String name = "Vaughn WS";\n  String[] skills = {"React", "Java", "Python"};\n}`
  },
  {
    language: 'SQL',
    code: `SELECT name, skills, passion\nFROM developers\nWHERE enthusiasm = 'maximum'\nAND coffee > 3;`
  },
  {
    language: 'Python',
    code: `class Developer:\n  def __init__(self):\n    self.name = "Vaughn WS"\n    self.loves_coding = True`
  }
];

export const aboutImages = [
  '/aboutpic/vaughn.png',
  '/aboutpic/vwithm.png',
  '/aboutpic/vwithm2.jpg',
  '/aboutpic/cyber.png',
  '/aboutpic/couple.png'
];

export const projectlogos = {
  1: '/projects/logos/pihub.png',
  2: '/projects/logos/opengcs.png',
  3: '/projects/logos/eduai.png',
  4: '/projects/logos/melogo.png'
};

export const clientLogos = [
  { src: '/clients/cansofcom.jpg', alt: 'CANSOFCOM' },
  { src: '/clients/ubc.png', alt: 'UBC' },
  { src: '/clients/uofm.jpg', alt: 'University of Manitoba' },
  { src: '/clients/wpgp.png', alt: 'Winnipeg' }
];

export const aboutText = `I'm a passionate Full Stack Developer with a unique blend of software engineering and hardware integration expertise. My journey into tech has been driven by curiosity and a love for solving problems.

With experience spanning web development, systems integration, and hardware development, I bring a well-rounded approach to every project. Whether it's building web applications, designing ground control systems for UAVs, or creating custom RF solutions, I thrive on challenges that push my limits and expand my skill set.

I believe in writing clean, maintainable code and creating user experiences that are functional and enjoyable. When I'm not coding, you'll find me tinkering with electronics, working on personal projects, or at the gym.`;

// Developer Setup
export const devSetup = {
  editor: {
    name: 'VS Code',
    description: 'Primary code editor with extensive customization',
    extensions: [
      { name: 'Claude Code', description: 'AI-powered coding assistant for enhanced productivity' },
      { name: 'GitLens', description: 'Supercharged Git capabilities' },
      { name: 'Prettier', description: 'Code formatter for consistent style' },
      { name: 'ESLint', description: 'JavaScript linter for code quality' }
    ],
    settings: {
      font: '0xProto',
      fontSize: '14px',
      theme: 'Dark+ (default dark)',
      transparency: true
    }
  },
  terminal: {
    name: 'iTerm2',
    description: 'Feature-rich terminal emulator for macOS',
    shell: {
      name: 'Fish Shell',
      description: 'User-friendly command line shell with autosuggestions',
      prompt: 'Starship',
      promptDescription: 'Minimal, fast, and customizable prompt'
    },
    font: {
      name: 'Nerd Fonts',
      description: 'Patched fonts with icons and glyphs',
      variant: '0xProto'
    },
    features: [
      'Syntax highlighting',
      'Autosuggestions',
      'Tab completion',
      'Git integration'
    ]
  },
  systems: [
    {
      name: 'macOS',
      type: 'Main Development',
      icon: 'fa-apple',
      description: 'Primary development machine for daily coding',
      uses: ['Web Development', 'Mobile Development', 'General Programming']
    },
    {
      name: 'Linux Server',
      type: 'Home Server',
      icon: 'fa-linux',
      description: 'Self-hosted server for projects and services',
      uses: ['Docker Containers', 'CI/CD', 'Development Environments', 'Database Hosting']
    },
    {
      name: 'Windows',
      type: 'AI Server',
      icon: 'fa-windows',
      description: 'Dedicated machine for AI/ML workloads',
      uses: ['Machine Learning', 'AI Model Training', 'GPU Computing', 'Data Processing']
    }
  ],
  preferences: {
    colorScheme: 'Dark Mode',
    transparency: 'Enabled',
    font: '0xProto',
    theme: 'Minimalist with high contrast',
    workflow: 'Keyboard-centric with Vim motions'
  }
};
