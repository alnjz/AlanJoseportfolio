export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SocialLink {
  name: "GitHub" | "LinkedIn" | "Instagram" | "Threads";
  href: string;
  handle: string;
}

export interface SkillItem {
  name: string;
  stage: "applied" | "exploring";
  note?: string;
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  summary: string;
  items: SkillItem[];
}

export interface ProjectItem {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  tagline?: string;
  category: string;
  status: "Completed" | "In Development";
  statusDetail: string;
  overview: string;
  problemStatement: string;
  objectives: string[];
  features: string[];
  technologies: string[];
  developmentApproach: string;
  technicalDeepDiveTitle: string;
  technicalDeepDive: string;
  practicalApplications: string[];
  plannedSections?: string[];
  futureRoadmapNote?: string;
  visualType: "gatekeeper" | "journal" | "voice" | "nexora" | "eventhub";
  visualCaption: string;
  githubNote: string;
  githubProfileUrl: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  location: string;
  duration: string;
  description: string;
  responsibilities: string[];
  stack: string[];
}

export interface EducationItem {
  degree: string;
  stream?: string;
  institution: string;
  location: string;
  duration: string;
  statusLabel: string;
  statusValue: string;
}

export interface CertificationItem {
  title: string;
  organisation: string;
  duration: string;
  year: string;
  focus: string;
}

export interface SoftSkillItem {
  title: string;
  description: string;
}

export interface LanguageItem {
  name: string;
  proficiency: string;
}

export interface InterestArea {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  hasPhotoPlaceholder?: boolean;
}

export const SITE_IDENTITY = {
  monogram: "AJ.",
  name: "Alan Jose",
  title: "Software Developer",
  subtitle: "AI & Technology Enthusiast",
  statusLine: "BCA Graduate | Software Developer",
  availability: "Open to Opportunities",
  location: "Malappuram, Kerala, India",
  detailedLocation: "Nilambur, Malappuram, Kerala, India",
  email: "alenjoseathikkad2005@gmail.com",
  phone: "+91 8848980369",
  phoneHref: "tel:+918848980369",
  cvPath: "/documents/Alan_Jose_CV.pdf",
  cvFileName: "Alan_Jose_CV.pdf",
  homePortraitPath: "/images/alan-home.jpg",
  aboutPortraitPath: "/images/alan-about.jpg",
  travelPhotoPath: "/images/alan-travel.jpg",
  specialisations: [
    "Artificial Intelligence",
    "Machine Learning",
    "Computer Vision",
    "Web Development",
  ],
};

export const HERO_CONTENT = {
  quote: "I bow to no storm, break for no obstacle, and live by no one's limits.",
  quoteAuthor: "Alan Jose",
  name: "ALAN JOSE",
  role: "SOFTWARE DEVELOPER",
  statement:
    "Where analytical thinking meets creative engineering, transforming ideas into purposeful technology.",
};

export const PHILOSOPHY_QUOTE = {
  heading: "Personal Philosophy",
  quote: "Let nothing break you. Let everything build you.",
  author: "Alan Jose",
};

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", href: "/#home" },
  { id: "about", label: "About", href: "/#about" },
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "projects", label: "Projects", href: "/#projects" },
  { id: "console", label: "Console", href: "/#console" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "journey", label: "Journey", href: "/#journey" },
  { id: "education", label: "Education", href: "/#education" },
  { id: "certifications", label: "Certifications", href: "/#certifications" },
  { id: "beyond-technology", label: "Beyond Technology", href: "/#beyond-technology" },
  { id: "gallery", label: "Gallery", href: "/#gallery" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "GitHub",
    href: "https://github.com/alnjz",
    handle: "@alnjz",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/alan-jose-aa1a16405/",
    handle: "alan-jose",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/alnjz/",
    handle: "@alnjz",
  },
  {
    name: "Threads",
    href: "https://www.threads.net/@alnjz",
    handle: "@alnjz",
  },
];

export const ABOUT_CONTENT = {
  openingStatement:
    "Where analytical thinking meets creative engineering, transforming ideas into purposeful technology.",
  paragraphs: [
    "I'm Alan Jose, a Computer Applications graduate with a growing foundation in software development and an interest in the engineering behind intelligent systems.",
    "My approach to technology is rooted in curiosity and analytical thinking. I enjoy breaking down complex problems, understanding the logic behind systems and exploring how different technologies can work together to create practical solutions.",
    "My experience across programming, artificial intelligence, computer vision and web development has shaped the way I approach challenges. I value understanding over imitation, purposeful experimentation over unnecessary complexity, and building solutions that have a reason to exist.",
    "Beyond technology, I value discipline, independence and continuous growth. Travelling, exploring new places and maintaining an active lifestyle keep me curious beyond my professional interests.",
    "My ambition extends beyond becoming a software developer. I aspire to build and lead a technology company of my own — developing ideas and creating products that bring meaningful solutions into the world.",
  ],
  careerObjective:
    "Software Developer and BCA graduate focusing on Artificial Intelligence, Computer Vision, and full-stack software development — committed to translating real-world requirements into clean, reliable, and practical software systems.",
  interests: [
    "Artificial Intelligence & Applied ML",
    "Real-Time Computer Vision",
    "Natural Language Processing",
    "Modern Web Architecture",
  ],
  values: [
    "Consistency",
    "Discipline",
    "Timekeeping",
    "Teamwork",
    "Continuous Improvement",
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    index: "01",
    title: "Programming Languages",
    summary: "Core languages used across software development, automation, and web coursework.",
    items: [
      { name: "Python", stage: "applied", note: "AI, CV, NLP & Automation" },
      { name: "Java", stage: "applied", note: "Object-oriented programming" },
      { name: "JavaScript", stage: "applied", note: "Interactive web logic" },
      { name: "TypeScript", stage: "exploring", note: "Typed Next.js projects" },
    ],
  },
  {
    id: "frontend",
    index: "02",
    title: "Frontend Development",
    summary: "Foundational web standards alongside modern React and Next.js frameworks in active use.",
    items: [
      { name: "HTML5", stage: "applied" },
      { name: "CSS3", stage: "applied" },
      { name: "JavaScript", stage: "applied" },
      { name: "Web Development", stage: "applied" },
      { name: "Next.js", stage: "exploring", note: "Nexora & modern web builds" },
      { name: "React", stage: "exploring", note: "Component architecture" },
      { name: "Tailwind CSS", stage: "exploring", note: "Structured UI styling" },
    ],
  },
  {
    id: "ai-ml",
    index: "03",
    title: "AI and Machine Learning",
    summary: "Applied intelligent systems spanning real-time vision pipelines and text understanding.",
    items: [
      { name: "Artificial Intelligence", stage: "applied" },
      { name: "Machine Learning", stage: "applied" },
      { name: "Computer Vision", stage: "applied" },
      { name: "Face Recognition", stage: "applied" },
      { name: "OpenCV", stage: "applied" },
      { name: "NumPy", stage: "applied" },
      { name: "Natural Language Processing", stage: "applied" },
      { name: "YOLO Models", stage: "applied", note: "Object & compliance detection" },
      { name: "NLTK & TextBlob", stage: "applied", note: "Sentiment analysis" },
    ],
  },
  {
    id: "backend-db",
    index: "04",
    title: "Backend and Databases",
    summary: "Lightweight Python web backends and relational / document data storage.",
    items: [
      { name: "Flask", stage: "applied", note: "AI integration & APIs" },
      { name: "MySQL", stage: "applied", note: "Relational storage" },
      { name: "MongoDB", stage: "applied", note: "Document database" },
    ],
  },
  {
    id: "tools",
    index: "05",
    title: "Tools and Development Practices",
    summary: "Daily engineering workflow, debugging discipline, and collaborative version control.",
    items: [
      { name: "Visual Studio Code", stage: "applied" },
      { name: "Debugging", stage: "applied" },
      { name: "Git", stage: "applied" },
      { name: "GitHub", stage: "applied" },
      { name: "Agile Methodology", stage: "applied" },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "ai-gatekeeper",
    number: "01",
    title: "AI Gatekeeper — Smart Attendance and Uniform Compliance System",
    shortTitle: "AI Gatekeeper",
    tagline: "Automated Student Identification & Uniform Verification",
    category: "Artificial Intelligence | Machine Learning | Computer Vision",
    status: "Completed",
    statusDetail: "Academic & Applied Computer Vision System",
    overview:
      "An AI-powered attendance and monitoring system designed to automate student identification, attendance management and uniform compliance monitoring through computer vision.",
    problemStatement:
      "Manual attendance roll calls and visual uniform inspections in academic institutions consume valuable instructional time, introduce human error, and leave administrative records fragmented across paper logs.",
    objectives: [
      "Automate student identification in real time using facial recognition.",
      "Eliminate manual attendance registers by writing verified entries automatically.",
      "Detect dress code and uniform compliance simultaneously from live camera streams.",
      "Provide a lightweight web interface in Flask to review and export attendance records.",
    ],
    features: [
      "Face recognition",
      "Automated attendance marking",
      "Real-time student identification",
      "Uniform compliance detection",
      "Computer vision-based monitoring",
      "Automated attendance record generation",
    ],
    technologies: [
      "Python",
      "OpenCV",
      "Face Recognition",
      "YOLO-based computer vision models",
      "Flask",
    ],
    developmentApproach:
      "Built as a modular Python pipeline where OpenCV handles frame capture and preprocessing, facial embeddings match enrolled student profiles against live video feeds, and a YOLO-based detection model evaluates uniform compliance before Flask logs structured attendance records.",
    technicalDeepDiveTitle: "Purpose, Implementation & Practical Applications",
    technicalDeepDive:
      "AI Gatekeeper combines identity verification and visual rule checking into a single pass at entry points. By pairing real-time face recognition with YOLO-based uniform detection inside a Flask application, the system reduces manual effort for faculty and administrative staff while keeping attendance logs structured, timestamped, and auditable. In practice, this architecture applies directly to schools, colleges, laboratories, and controlled campus entry gates.",
    practicalApplications: [
      "Automated classroom and campus gate attendance logging",
      "Consistent institutional uniform compliance screening",
      "Digitised attendance record generation for academic administration",
    ],
    visualType: "gatekeeper",
    visualCaption: "Architectural Schematic — Live Frame Capture, Face Matching & Uniform Detection Pipeline",
    githubNote: "Source code inquiries available via GitHub profile.",
    githubProfileUrl: "https://github.com/alnjz",
  },
  {
    slug: "ai-mood-journal",
    number: "02",
    title: "AI Mood-Based Journaling System",
    shortTitle: "AI Mood-Based Journaling System",
    tagline: "Sentiment-Aware Reflective Writing Companion",
    category: "Artificial Intelligence | Natural Language Processing",
    status: "Completed",
    statusDetail: "NLP-Driven Journaling Application",
    overview:
      "An intelligent journaling application designed to analyse written journal entries and identify emotional patterns using Natural Language Processing.",
    problemStatement:
      "Conventional digital diaries store text passively without helping writers notice recurring emotional tones or offering constructive, context-aware reflections over time.",
    objectives: [
      "Provide a calm, distraction-free space for daily journal entry creation.",
      "Evaluate emotional polarity and sentiment from unstructured written entries using NLP.",
      "Translate detected mood cues into supportive, personalised suggestions.",
      "Help users observe emotional patterns across entries to encourage mindful reflection.",
    ],
    features: [
      "Journal entry creation",
      "Text sentiment analysis",
      "Emotion-related analysis",
      "Personalised suggestions",
      "AI-assisted journaling experience",
    ],
    technologies: ["Python", "NLP", "NLTK", "TextBlob"],
    developmentApproach:
      "Written entries are tokenised and cleaned using NLTK pipelines before TextBlob evaluates polarity and subjectivity. Rule-mapped recommendation logic then pairs the inferred emotional state with tailored prompts and constructive feedback.",
    technicalDeepDiveTitle: "How Sentiment Analysis Enhances Journaling",
    technicalDeepDive:
      "Applying Natural Language Processing directly to personal journal entries transforms passive note-taking into an interactive feedback loop. Sentiment and emotion-related analysis detect subtle shifts in tone—such as stress, optimism, or fatigue—and surface personalised suggestions that prompt deeper reflection, healthier habits, or calming follow-up exercises without overwhelming the writer.",
    practicalApplications: [
      "Daily personal reflection with automated emotional tone tagging",
      "Identifying recurring mood patterns across journal history",
      "Guided prompts and supportive recommendations based on entry sentiment",
    ],
    visualType: "journal",
    visualCaption: "Conceptual Interface — Entry Editor, NLP Polarity Pipeline & Reflection Prompts",
    githubNote: "Source code inquiries available via GitHub profile.",
    githubProfileUrl: "https://github.com/alnjz",
  },
  {
    slug: "python-voice-assistant",
    number: "03",
    title: "Python Voice Assistant",
    shortTitle: "Python Voice Assistant",
    tagline: "Hands-Free Desktop Command & Information Automation",
    category: "Artificial Intelligence | Python Automation",
    status: "Completed",
    statusDetail: "Desktop Voice Automation Utility",
    overview:
      "A Python-based voice assistant designed to recognise spoken commands and perform useful computer operations through voice interaction.",
    problemStatement:
      "Frequent context-switching between keyboard shortcuts, browser tabs, and desktop utilities interrupts focus when users only need quick lookups or routine system actions.",
    objectives: [
      "Capture and transcribe spoken user instructions reliably using Python speech libraries.",
      "Deliver clear audible responses via offline text-to-speech synthesis.",
      "Automate everyday computer actions including launching apps, web searches, and time checks.",
      "Integrate encyclopaedic lookup through the Wikipedia API for rapid spoken summaries.",
    ],
    features: [
      "Voice command recognition",
      "Text-to-speech responses",
      "Opening applications",
      "Web searching",
      "Wikipedia information retrieval",
      "Current time retrieval",
      "Basic system command execution",
    ],
    technologies: [
      "Python",
      "SpeechRecognition",
      "pyttsx3",
      "Wikipedia API",
      "OS module",
    ],
    developmentApproach:
      "A continuous command loop captures microphone audio via SpeechRecognition, normalises recognised intent phrases, dispatches matching handlers across OS-level calls, web queries, or Wikipedia summaries, and vocalises answers cleanly using pyttsx3.",
    technicalDeepDiveTitle: "Role of Speech Recognition & Voice Automation",
    technicalDeepDive:
      "Speech recognition bridges natural human phrasing and deterministic operating system commands. By pairing real-time audio transcription with pyttsx3 speech synthesis and Python's OS module, routine interactions—checking the time, querying Wikipedia, initiating web searches, or launching local applications—become hands-free workflows that improve accessibility and day-to-day productivity.",
    practicalApplications: [
      "Hands-free desktop utility execution and application launching",
      "Rapid voice-driven web searches and Wikipedia knowledge summaries",
      "Accessible voice-first interaction for routine workstation tasks",
    ],
    visualType: "voice",
    visualCaption: "Architectural Schematic — Audio Capture, Intent Routing & Spoken Feedback Loop",
    githubNote: "Source code inquiries available via GitHub profile.",
    githubProfileUrl: "https://github.com/alnjz",
  },
  {
    slug: "nexora",
    number: "04",
    title: "Nexora — The World in One Place",
    shortTitle: "Nexora",
    tagline: "The World in One Place.",
    category: "Web Development | AI | News Technology",
    status: "In Development",
    statusDetail: "Evolving Web Platform Concept — In Development",
    overview:
      "Nexora is a modern news platform concept designed to bring international, national, regional and local news together in a structured digital experience.",
    problemStatement:
      "Readers seeking both global developments and local Kerala or district-level updates often have to jump across cluttered, inconsistent portals with poor topical organisation.",
    objectives: [
      "Unify international, Indian national, Kerala regional, and local district news in one structured interface.",
      "Provide concise news summaries that help readers grasp key context quickly.",
      "Organise specialist verticals—from AI and Technology to Business, Science, and Cryptocurrency—with editorial clarity.",
      "Build a fast, responsive Next.js and TypeScript web architecture as the platform evolves.",
    ],
    features: [
      "Structured multi-tier geographic news hierarchy (International to Local)",
      "Concise, readable story summaries for rapid exploration",
      "Dedicated subject verticals across technology, markets, science, and culture",
      "Responsive editorial layout engineered with Next.js and Tailwind CSS",
    ],
    plannedSections: [
      "International News",
      "Indian National News",
      "Kerala Regional News",
      "Local and District News",
      "AI and Technology",
      "Business and Markets",
      "Science",
      "Sports",
      "Entertainment",
      "Cryptocurrency",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    developmentApproach:
      "Currently being architected in Next.js, React, TypeScript, and Tailwind CSS with an emphasis on modular content taxonomy, clean typography, and scalable routing as an evolving web project.",
    technicalDeepDiveTitle: "Platform Concept & Editorial Direction",
    technicalDeepDive:
      "Nexora is an evolving web project rather than a fully launched news publication. Its architecture focuses on solving information scatter: uniting global headlines with regional Kerala and local district coverage, paired with concise summaries and distraction-free section navigation.",
    practicalApplications: [
      "Unified reading flow from district updates to international affairs",
      "Structured topic discovery across AI, Science, Business, and Sports",
      "Clean, responsive web reading experience built for modern browsers",
    ],
    visualType: "nexora",
    visualCaption: "Concept Wireframe — Multi-Tier Geographic & Topical News Architecture (In Development)",
    githubNote: "Active development repository updates will be shared on GitHub.",
    githubProfileUrl: "https://github.com/alnjz",
  },
  {
    slug: "eventhub",
    number: "05",
    title: "EventHub",
    shortTitle: "EventHub",
    tagline: "Structured Event Planning & Vendor Coordination Platform",
    category: "Web Development | Event Management Technology",
    status: "In Development",
    statusDetail: "Developing Web Platform Concept",
    overview:
      "EventHub is an event management platform concept designed to simplify event planning and connect customers with event service providers.",
    problemStatement:
      "Coordinating events often relies on scattered spreadsheets, fragmented chat threads with vendors, manual guest lists, and disconnected expense notes.",
    objectives: [
      "Connect customers and verified event service providers within a unified booking workflow.",
      "Centralise guest lists, QR-based check-ins, planning tasks, and expense tracking.",
      "Support distinct customer, vendor, and administrator workflows with role-based access.",
    ],
    features: [
      "Event creation and management",
      "Vendor discovery",
      "Vendor booking management",
      "Customer and vendor accounts",
      "Guest management",
      "QR-based guest management",
      "Task management",
      "Expense tracking",
      "Admin dashboard",
      "Role-based access",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    developmentApproach:
      "Designed around clear role boundaries—customer planners, service vendors, and platform administrators—with an MVP scope focused strictly on core operational workflows: event setup, vendor discovery and bookings, QR guest management, task tracking, and expense logging.",
    technicalDeepDiveTitle: "MVP Scope & Operational Workflow",
    technicalDeepDive:
      "As a developing project, EventHub prioritises dependable core coordination before experimental extras. Customers can create events, discover and book service vendors, organise tasks, monitor expenses, and manage guests with QR check-in support, all governed by role-based access and overseen through an admin dashboard.",
    practicalApplications: [
      "End-to-end coordination between event hosts and local service vendors",
      "Streamlined event-day entry with QR-based guest management",
      "Centralised task checklists and expense tracking per event",
    ],
    futureRoadmapNote:
      "Future Roadmap (Post-MVP): Capabilities such as AI theme suggestions, digital invitation creation, and a smart budget calculator are planned exclusively for later phases beyond the current MVP.",
    visualType: "eventhub",
    visualCaption: "System Concept — Role-Based Event Planning, Vendor Booking & QR Guest Workflow (In Development)",
    githubNote: "Developing concept — updates will be published via GitHub.",
    githubProfileUrl: "https://github.com/alnjz",
  },
];

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    company: "EDXERA",
    role: "Software Development Intern",
    location: "Kochi, Kerala, India",
    duration: "1 December 2025 – 1 January 2026",
    description:
      "Gained practical exposure to real-time Computer Vision and backend AI integration. Assisted in optimising Python pipelines and developing low-latency machine learning modules within a Flask environment.",
    responsibilities: [
      "Worked with real-time computer vision modules.",
      "Assisted in Python pipeline optimisation.",
      "Explored backend AI integration.",
      "Contributed to machine learning module development.",
      "Worked in a collaborative Flask development environment.",
      "Gained practical exposure to software development workflows.",
    ],
    stack: ["Python", "Computer Vision", "Machine Learning", "Flask", "Backend AI Integration"],
  },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "De Paul Institute of Science and Technology (DiSAT)",
    location: "Nilambur, Kerala",
    duration: "August 2023 – May 2026",
    statusLabel: "Status",
    statusValue: "Successfully Completed",
  },
  {
    degree: "Higher Secondary Education",
    stream: "Computer Science",
    institution: "Little Flower EHSS",
    location: "Nilambur, Kerala",
    duration: "August 2021 – January 2023",
    statusLabel: "Year of Passing",
    statusValue: "2023",
  },
];

export const CERTIFICATIONS_LIST: CertificationItem[] = [
  {
    title: "AI with Machine Learning",
    organisation: "Edxera, Kochi",
    duration: "120 Hours",
    year: "2025",
    focus:
      "Intensive training covering Python foundations, machine learning concepts, and applied AI workflows.",
  },
  {
    title: "Prompt Engineering",
    organisation: "Edxera, Kochi",
    duration: "1 Month",
    year: "2025",
    focus:
      "Structured prompt design, reasoning patterns, and practical application of generative AI systems.",
  },
];

export const SOFT_SKILLS: SoftSkillItem[] = [
  {
    title: "Problem-solving",
    description:
      "Structuring ambiguous requirements into clear, testable engineering steps.",
  },
  {
    title: "Communication",
    description:
      "Conveying technical decisions, trade-offs, and progress with clarity.",
  },
  {
    title: "Teamwork",
    description:
      "Working reliably across shared repositories and collaborative development cycles.",
  },
  {
    title: "Adaptability",
    description:
      "Adjusting steadily to new tooling, frameworks, and evolving project constraints.",
  },
  {
    title: "Consistency",
    description:
      "Sustaining measured output and code quality across extended builds.",
  },
  {
    title: "Timekeeping",
    description:
      "Honouring schedules, milestones, and commitments across academic and project work.",
  },
  {
    title: "Discipline",
    description:
      "Applying methodical debugging, version control, and structured engineering habits.",
  },
  {
    title: "Motivation",
    description:
      "Maintaining independent initiative when studying and prototyping new systems.",
  },
  {
    title: "Continuous Learning",
    description:
      "Strengthening core fundamentals alongside modern software and AI developments.",
  },
];

export const LANGUAGES: LanguageItem[] = [
  { name: "Malayalam", proficiency: "Native" },
  { name: "English", proficiency: "Advanced" },
  { name: "Hindi", proficiency: "Advanced" },
  { name: "Tamil", proficiency: "Intermediate" },
];

export const PERSONAL_INTERESTS: InterestArea[] = [
  {
    id: "tech-explorer",
    index: "01",
    title: "Technology Explorer",
    subtitle: "AI, Machine Learning & Emerging Possibilities",
    description:
      "A strong interest in Artificial Intelligence, Machine Learning, emerging technologies, software innovation and exploring new digital possibilities — constantly studying how intelligent tools can solve practical problems cleanly.",
    highlights: [
      "Artificial Intelligence & Applied ML",
      "Computer Vision & Automation",
      "Modern Web Systems",
    ],
  },
  {
    id: "travel-exploration",
    index: "02",
    title: "Travel & Exploration",
    subtitle: "New Destinations, Cultures & Perspectives",
    description:
      "Beyond technology, I enjoy travelling, exploring new destinations and experiencing different perspectives. Every journey offers an opportunity to discover something new, appreciate different cultures and step outside familiar routines.",
    highlights: [
      "Exploring Destinations",
      "Cultural Curiosity",
      "Fresh Perspectives",
    ],
    hasPhotoPlaceholder: true,
  },
  {
    id: "entrepreneurship-vision",
    index: "03",
    title: "Entrepreneurship and Vision",
    subtitle: "Long-Term Ambition & Product Leadership",
    description:
      "Long-term ambition: To establish and lead a successful technology company. Interested in innovation, business development, building useful products, leadership and creating opportunities that deliver enduring value.",
    highlights: [
      "Building Useful Products",
      "Innovation & Strategy",
      "Leadership & Opportunity Creation",
    ],
  },
];
