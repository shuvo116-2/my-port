export type ProjectCategory = 'Software' | 'Robotics' | 'Research';

export interface CounterItem {
  id: string;
  value: number | null;
  suffix?: string;
  label: string;
  isFill?: boolean;
  fillText?: string;
}

export interface LeadershipItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  highlight: boolean;
  details: string;
  fillNote?: string;
}

export interface HostGalleryItem {
  id: string;
  eventTitle: string;
  roleLabel: string;
  photoLabel: string;
  photoUrl?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle?: string;
  category: ProjectCategory;
  featured?: boolean;
  description: string;
  highlights?: string[];
  tags: string[];
  techFill?: string;
  liveDemoUrl?: string;
  repoUrl?: string;
  linkFill?: string;
}

export interface MiniCProject {
  id: string;
  title: string;
  description: string;
  githubUrl: string;
}

export interface ClubItem {
  id: string;
  name: string;
  affiliation: string;
  role: string;
}

export interface AchievementBadge {
  id: string;
  title: string;
  context: string;
  kind: 'competition' | 'robotics' | 'bootcamp' | 'hackathon';
}

export interface BeyondCodeItem {
  id: string;
  title: string;
  description: string;
  isFillDescription?: boolean;
  photoPlaceholder: string;
  photoUrl?: string;
  iconKey: 'football' | 'fitness' | 'marathon' | 'acting' | 'editing' | 'gaming';
}

export interface LanguageItem {
  id: string;
  name: string;
  level: string;
  percentage: number;
}

export const SITE_DATA = {
  bootSequence: {
    prefix: 'INITIALIZING SHUVO.OS',
    completeText: 'SYSTEM READY // WELCOME',
  },

  nav: {
    brand: 'SHUVO',
    links: [
      { id: 'about', label: 'About' },
      { id: 'leadership', label: 'Leadership' },
      { id: 'skills', label: 'Skills' },
      { id: 'projects', label: 'Projects' },
      { id: 'contact', label: 'Contact' },
    ],
    ctaLabel: 'Contact Me',
  },

  identity: {
    fullName: 'Md. Ratul Hassan Shuvo',
    shortName: 'Shuvo',
    university: 'Varendra University, Rajshahi, Bangladesh',
    since: 'Since July 2025',
    degree: 'CSE Student',
    location: 'Sirajganj, Bangladesh',
    team: 'Team UTOPIANS',
    rolesLine: 'App Developer • Roboticist • Event Host/MC • Volunteer • Leadership • Athlete • Actor • Video Editor',
    rotatingRoles: [
      'App Developer',
      'Roboticist',
      'Event Host',
      'Volunteer',
      'Leadership',
      'Athlete',
    ],
    tagline: 'I build robots and apps that solve real problems, and I lead the people who build them.',
    summary:
      'Motivated CSE student with strong foundations in C/C++, Git, and digital media editing. Experienced in coordinating technical teams to design robotics projects and presenting research at competitive student contests. Combines technical problem-solving with leadership, task management, and clear communication.',
    careerGoals:
      'Robotics and AI software engineering, building intelligent, practical technology; seeking hands-on projects and internships.',
    cvLink: '[FILL]',
  },

  hero: {
    primaryCta: 'View Projects',
    secondaryCta: 'Contact Me',
    tertiaryCta: 'Download CV',
  },

  sections: {
    about: { code: '01 // ABOUT', title: 'Profile & Mission' },
    leadership: { code: '02 // LEADERSHIP', title: 'Leadership & Command' },
    hostVolunteer: { code: '03 // HOST & VOLUNTEER', title: 'Stage & Community' },
    skills: { code: '04 // SKILLS', title: 'Interactive Skill Matrix' },
    projects: { code: '05 // PROJECTS', title: 'Engineering & Research' },
    clubs: { code: '06 // CLUBS & ORGANIZATIONS', title: 'Affiliations Timeline' },
    achievements: { code: '07 // ACHIEVEMENTS', title: 'Unlocked Badges' },
    beyondCode: { code: '08 // BEYOND CODE', title: 'Human Dimension' },
    languages: { code: '09 // LANGUAGES', title: 'Communication Channels' },
    contact: { code: '10 // CONTACT', title: 'Establish Uplink' },
  },

  aboutCounters: [
    { id: 'projects', value: 8, suffix: '+', label: 'Projects' },
    { id: 'clubs', value: 3, suffix: '', label: 'University Clubs' },
    { id: 'leadership', value: 2, suffix: '', label: 'Current Leadership Roles' },
    {
      id: 'custom-fill',
      value: null,
      label: 'Additional Metric',
      isFill: true,
      fillText: '[FILL: metric & label]',
    },
  ] as CounterItem[],

  leadership: [
    {
      id: 'rsvu',
      role: 'Assistant Event Management Secretary',
      organization: 'Robotic Society of Varendra University (RSVU)',
      period: 'Current',
      highlight: true,
      details: 'Coordinating robotics society events, technical workflows, and member execution.',
      fillNote: '[FILL: responsibilities, events organized]',
    },
    {
      id: 'rtv',
      role: 'Campus Ambassador',
      organization: 'Robo Tech Valley',
      period: 'Current',
      highlight: true,
      details: 'Representing Robo Tech Valley on campus and connecting students with robotics initiatives.',
    },
    {
      id: 'hult',
      role: 'Event Management Team',
      organization: 'Hult Prize at Varendra University',
      period: 'Nov 2026',
      highlight: false,
      details: 'Event management operations and coordination for Hult Prize at Varendra University.',
    },
    {
      id: 'alokjatra',
      role: 'Founding Member',
      organization: 'ALOKJATRA Organization',
      period: 'Founding',
      highlight: false,
      details: 'Co-founded ALOKJATRA Organization to drive community and youth initiatives.',
    },
  ] as LeadershipItem[],

  hostVolunteer: {
    description:
      'I host/MC events and volunteer in many community and university programmes with large participant groups.',
    linkedinCta: 'View Event Highlights on LinkedIn',
    linkedinUrl: 'https://www.linkedin.com/in/md-ratul-hassan-shuvo-56b99541b/',
    gallery: [
      {
        id: 'hv-1',
        eventTitle: '[FILL: Event Name 01]',
        roleLabel: 'Event Host / MC',
        photoLabel: '[FILL: Stage / Hosting Photo]',
      },
      {
        id: 'hv-2',
        eventTitle: '[FILL: Event Name 02]',
        roleLabel: 'University Programme',
        photoLabel: '[FILL: Event Photo]',
      },
      {
        id: 'hv-3',
        eventTitle: '[FILL: Event Name 03]',
        roleLabel: 'Community Volunteer',
        photoLabel: '[FILL: Volunteer Group Photo]',
      },
      {
        id: 'hv-4',
        eventTitle: '[FILL: Event Name 04]',
        roleLabel: 'Participant Coordination',
        photoLabel: '[FILL: Backstage / Audience Photo]',
      },
    ] as HostGalleryItem[],
  },

  skills: {
    technical: [
      'C',
      'C++',
      'Git & GitHub',
      'VS Code',
      'Arduino',
      'ESP32',
      'Embedded Systems',
      'Kotlin',
      'Jetpack Compose',
      'React',
      'Tailwind CSS',
      'Firebase',
      'Gemini API',
      'Digital Logic Design',
      'Circuit Simulation',
      'Video Editing',
    ],
    soft: [
      'Leadership',
      'Team Building',
      'Public Speaking',
      'Project Management',
      'Problem Solving',
      'Team Collaboration',
    ],
  },

  projects: [
    {
      id: 'logiclab',
      title: 'LOGICLAB',
      subtitle: 'Digital Electronics Virtual Laboratory',
      category: 'Software',
      featured: true,
      description:
        'An interactive DSD/DLD lab where students build, connect and simulate digital circuits with accurate breadboard connectivity. Built and deployed by me.',
      highlights: [
        'Real-time circuit simulation engine',
        '830-point breadboard simulator',
        'Virtual trainer kit',
        'Verified TTL/CMOS IC library',
        'Logic analysis tools & university-level DSD experiments',
      ],
      tags: ['Digital Logic Design', 'Circuit Simulation', 'Virtual Lab'],
      techFill: '[FILL: tech stack]',
      liveDemoUrl: 'https://logiclab-rhshuvovu.vercel.app/',
    },
    {
      id: 'krishokbondhu',
      title: 'KRISHOKBONDHU',
      subtitle: 'Bangla-first AI Farming Assistant',
      category: 'Software',
      description:
        'Bangla-first AI farming assistant for Bangladeshi farmers: crop disease detection, weather, crop info, market prices, Gemini chatbot, Bangla text-to-speech.',
      highlights: [
        'Crop disease detection & crop info',
        'Weather & market price insights',
        'Gemini chatbot & Bangla text-to-speech',
      ],
      tags: ['Kotlin', 'Jetpack Compose', 'Firebase', 'Gemini API'],
      linkFill: '[FILL: link]',
    },
    {
      id: 'health-life',
      title: 'HEALTH&LIFE',
      subtitle: '24-Hour Hackathon Healthcare Companion',
      category: 'Software',
      description:
        'AI healthcare companion built in a 24-hour hackathon with React, Tailwind CSS, Firebase and the Gemini API.',
      highlights: [
        'Rapidly engineered during a 24-hour hackathon',
        'AI-powered health guidance interface',
      ],
      tags: ['React', 'Tailwind CSS', 'Firebase', 'Gemini API'],
    },
    {
      id: 'study-buddy',
      title: 'Study Buddy',
      subtitle: 'AI Student Productivity & Wellness Concept',
      category: 'Software',
      description:
        'AI student productivity and wellness app concept featuring AI tutor chat, study stopwatch, screen-time tracking, and exam countdown.',
      highlights: [
        'AI tutor chat & study stopwatch',
        'Screen-time tracking & exam countdown',
      ],
      tags: ['Concept', 'Productivity', 'Wellness', 'AI Tutor'],
    },
    {
      id: 'bt-soccer-robot',
      title: 'Bluetooth Soccer Robot (ESP32)',
      subtitle: 'Competitive Robo Soccer Bot',
      category: 'Robotics',
      description:
        'Competed live in the Robo Soccer event; BTS7960 motor drivers, Android BLE joystick remote; migrated PWM code from Arduino core 2.x to 3.x and fixed reversed-turn behavior.',
      highlights: [
        'BTS7960 high-current motor drivers',
        'Android BLE joystick remote control',
        'Migrated PWM code from Arduino core 2.x to 3.x',
        'Debugged and fixed reversed-turn steering behavior',
      ],
      tags: ['ESP32', 'BTS7960', 'Android BLE', 'Arduino Core 3.x'],
    },
    {
      id: 'line-follower-robot',
      title: 'Line Follower Robot',
      subtitle: 'Robo Spark 1.0 Live Showcase',
      category: 'Robotics',
      description:
        'Co-designed and programmed with a technical team; showcased live at Robo Spark 1.0, Varendra University.',
      highlights: [
        'Co-designed and programmed with a technical team',
        'Live demonstration at Robo Spark 1.0, Varendra University',
      ],
      tags: ['Embedded Systems', 'Robotics', 'Team Engineering'],
    },
    {
      id: 'smart-green-campus',
      title: 'AI-Based Smart Green Campus',
      subtitle: 'Climate Camp 2026 — Team UTOPIANS',
      category: 'Research',
      description:
        'AI-driven renewable energy management framework; pitched at a student idea showcase (Climate Camp 2026, Team UTOPIANS).',
      highlights: [
        'AI-driven renewable energy management framework',
        'Pitched with Team UTOPIANS at Climate Camp 2026',
      ],
      tags: ['AI Framework', 'Renewable Energy', 'Team UTOPIANS'],
    },
    {
      id: 'bioethanol-research',
      title: 'Bioethanol from Agricultural Waste',
      subtitle: 'A Bangladesh Perspective',
      category: 'Research',
      description:
        'Research and concept pitch before a judging panel exploring bioethanol production from agricultural waste in Bangladesh.',
      highlights: [
        'Focused on Bangladesh agricultural waste streams',
        'Presented as a concept pitch before a judging panel',
      ],
      tags: ['Research', 'Sustainability', 'Concept Pitch'],
    },
  ] as ProjectItem[],

  cProjects: [
    {
      id: 'c-calculator',
      title: 'Calculator',
      description: 'C programming arithmetic utility project.',
      githubUrl: 'https://github.com/shuvosnow10',
    },
    {
      id: 'c-guessing-gui',
      title: 'Number Guessing Game with GUI',
      description: 'Interactive C number guessing game built with a GUI.',
      githubUrl: 'https://github.com/shuvosnow10',
    },
    {
      id: 'c-tictactoe',
      title: 'Tic-Tac-Toe',
      description: 'Classic two-player Tic-Tac-Toe game implemented in C.',
      githubUrl: 'https://github.com/shuvosnow10',
    },
  ] as MiniCProject[],

  clubs: [
    {
      id: 'club-rsvu',
      name: 'Robotic Society of Varendra University (RSVU)',
      affiliation: 'Varendra University',
      role: 'Assistant Event Management Secretary (Current)',
    },
    {
      id: 'club-computing',
      name: 'Computing Club',
      affiliation: 'Varendra University',
      role: 'Club Member',
    },
    {
      id: 'club-programming',
      name: 'Programming Club',
      affiliation: 'Varendra University',
      role: 'Club Member',
    },
    {
      id: 'club-sports',
      name: 'Sports Club',
      affiliation: 'Varendra University',
      role: 'Club Member',
    },
    {
      id: 'club-alokjatra',
      name: 'ALOKJATRA Organization',
      affiliation: 'Community Organization',
      role: 'Founding Member',
    },
    {
      id: 'club-hult',
      name: 'Hult Prize at Varendra University',
      affiliation: 'Varendra University (Nov 2026)',
      role: 'Event Management Team',
    },
    {
      id: 'club-rtv',
      name: 'Robo Tech Valley',
      affiliation: 'Robotics Community',
      role: 'Campus Ambassador (Current)',
    },
  ] as ClubItem[],

  achievements: [
    {
      id: 'ach-showcase',
      title: 'Contestant & Presenter',
      context: 'Student Idea and Project Showcase Competition',
      kind: 'competition',
    },
    {
      id: 'ach-robospark',
      title: 'Robo Spark 1.0 Participant',
      context: 'Varendra University — Live Line Follower Robot Showcase',
      kind: 'robotics',
    },
    {
      id: 'ach-robosoccer',
      title: 'Robo Soccer Participant',
      context: 'Live Competition — ESP32 Bluetooth Soccer Robot',
      kind: 'robotics',
    },
    {
      id: 'ach-bdapps',
      title: 'Digital Application Development Bootcamp',
      context: 'Organized by BDapps',
      kind: 'bootcamp',
    },
    {
      id: 'ach-hackathon',
      title: '24-Hour Hackathon Participant',
      context: 'Built HEALTH&LIFE AI Healthcare Companion',
      kind: 'hackathon',
    },
  ] as AchievementBadge[],

  beyondCode: [
    {
      id: 'bc-football',
      title: 'Football',
      description: 'Strategic team sport',
      photoPlaceholder: '[FILL: Football Photo]',
      iconKey: 'football',
    },
    {
      id: 'bc-gym',
      title: 'Gym & Fitness',
      description: 'Discipline',
      photoPlaceholder: '[FILL: Gym & Fitness Photo]',
      iconKey: 'fitness',
    },
    {
      id: 'bc-marathon',
      title: 'Marathon Running',
      description: '[FILL: distances/events]',
      isFillDescription: true,
      photoPlaceholder: '[FILL: Marathon Running Photo]',
      iconKey: 'marathon',
    },
    {
      id: 'bc-acting',
      title: 'Acting',
      description: '[FILL: plays/films]',
      isFillDescription: true,
      photoPlaceholder: '[FILL: Acting Photo]',
      iconKey: 'acting',
    },
    {
      id: 'bc-editing',
      title: 'Video & Photo Editing',
      description: 'Sports-themed digital media',
      photoPlaceholder: '[FILL: Editing Showcase Photo]',
      iconKey: 'editing',
    },
    {
      id: 'bc-gaming',
      title: 'Gaming',
      description: 'Strategy and open-world',
      photoPlaceholder: '[FILL: Gaming Photo]',
      iconKey: 'gaming',
    },
  ] as BeyondCodeItem[],

  languages: [
    { id: 'lang-bn', name: 'Bengali', level: 'Native', percentage: 100 },
    { id: 'lang-en', name: 'English', level: 'B2', percentage: 75 },
    { id: 'lang-hi', name: 'Hindi', level: 'A2', percentage: 45 },
    { id: 'lang-ur', name: 'Urdu', level: 'A2', percentage: 45 },
  ] as LanguageItem[],

  contact: {
    email: 'ratulhasan01715@gmail.com',
    location: 'Sirajganj, Bangladesh',
    linkedin: 'https://www.linkedin.com/in/md-ratul-hassan-shuvo-56b99541b/',
    github: 'https://github.com/shuvosnow10',
    facebook: '[FILL]',
    instagram: '[FILL]',
    footerText: 'Designed & built by Shuvo',
  },
} as const;
