export type ProjectStatus =
  | 'Live on Google Play'
  | 'Playable Build · Polish'
  | 'Working Prototype'
  | 'Open-Source Release'
  | 'In Active Development'
  | 'Research & Architecture'
  | 'Hardware / Concept';

export type ProjectCategory = 'product' | 'game' | 'ai' | 'research' | 'experiment' | 'hardware';

export interface ProjectMedia {
  type: 'image' | 'video';
  src: string;
  poster?: string;
  caption: string;
  alt: string;
}

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  status: ProjectStatus;
  featured: boolean;
  displayOrder: number;
  accentColor: string;
  posterArt?: string;
  shortDescription: string;
  fullDescription: string;
  problem: string;
  myContribution: string;
  technicalApproach: string;
  technologies: string[];
  highlights: string[];
  screenshots: ProjectMedia[];
  video?: {
    webm?: string;
    mp4: string;
    poster: string;
    caption: string;
  };
  repositoryLink?: string;
  liveLink?: string;
  playStoreLink?: string;
  cardIcon: 'vaak' | 'beenhere' | 'chronofix' | 'aara' | 'ems' | 'retrosense' | 'breakpoint' | 'penfight';
}

export interface ExperimentItem {
  id: string;
  title: string;
  tagline: string;
  status: ProjectStatus;
  dateLabel: string;
  summary: string;
  notes: string[];
  stack: string[];
  screenshot?: string;
  repoUrl?: string;
  honestScope: string;
}

export interface ResearchItem {
  id: string;
  title: string;
  kind: string;
  status: string;
  summary: string;
  approach: string[];
  links: { label: string; href: string }[];
}

export interface WorkspaceHotspot {
  id: string;
  objectLabel: string;
  shortHint: string;
  destinationLabel: string;
  targetRoute: string;
  targetHash?: string;
  xPercent: number;
  yPercent: number;
  widthPercent: number;
  heightPercent: number;
}

export const IDENTITY = {
  fullName: 'Y. Manas Vignesh Varma',
  displayName: 'MANAS',
  brandMark: 'Manas.',
  eyebrow: 'Y. MANAS VIGNESH VARMA',
  tagline: 'PRODUCT BUILDER / FULL-STACK ENGINEER / GAME DEVELOPER',
  intro:
    'I build real products, playful experiments and useful tools — from mobile apps to AI systems, games and open source.',
  annotations: ['Builder', 'Student', 'Hacker', 'Creator'],
  location: 'Hyderabad, Telangana',
  education: {
    degree: 'B.Tech in Computer Science and Engineering (Data Science)',
    institution: 'MLR Institute of Technology (MLRIT), Hyderabad',
    period: 'Second Year · 2025 – Present',
  },
  aboutHeadlineTop: 'BUILDER BY',
  aboutHeadlineAccent: 'CURIOSITY.',
  aboutBio:
    'Second-year B.Tech CSE (Data Science) student at MLR Institute of Technology, Hyderabad. I build and ship products across mobile apps, full-stack systems, AI, games and open-source tools — turning raw ideas into working, playful experiences.',
  domainTags: ['Mobile Apps', 'Full-Stack', 'Games', 'AI Systems', 'Open Source'],
  links: {
    email: 'manasvig43@gmail.com',
    github: 'https://github.com/manasvignesh',
    linkedin: 'https://www.linkedin.com/in/manas-vignesh-56254b364/',
    playStoreBreakpoint: 'https://play.google.com/store/apps/details?id=com.ciedaily.app',
    resumePdf: '/Y_Manas_Vignesh_Varma_Resume.pdf',
  },
  beyondCode: [
    {
      id: 'hackathons',
      title: 'Hackathons & Competitions',
      detail:
        'AWS Cloud Trek Top 6 Finalist (ChronoFix), zignasa National Hackathon (n8n fact verification), SAE India 2-hour no-AI build, Next Wave × OpenAI Hackathon, Monad Blitz.',
      icon: 'trophy' as const,
    },
    {
      id: 'cie',
      title: 'Technical Member, CIE — MLRIT',
      detail: 'Contributing to campus innovation initiatives and collaborative student builds at the Centre for Innovation & Entrepreneurship.',
      icon: 'users' as const,
    },
    {
      id: 'cr',
      title: 'Class Representative, MLRIT',
      detail: 'Acting as the coordination link between students and faculty across academic and technical schedules.',
      icon: 'badge' as const,
    },
    {
      id: 'oss',
      title: 'Open Source & Foundations',
      detail: 'Documentation contributor for Spawn (Python scaffolding CLI on PyPI); Cisco Networking Academy C Essentials 1 (Nov 2025).',
      icon: 'code' as const,
    },
  ],
};

export const WORKSPACE_PINBOARD = [
  { label: 'Breakpoint v2', done: true, route: '/work/breakpoint' },
  { label: 'Pen Fight', done: true, route: '/work/pen-fight' },
  { label: 'Trading Lab', done: false, route: '/experiments' },
  { label: 'VAAK', done: false, route: '/work/vaak' },
  { label: 'BeenHere', done: false, route: '/work/beenhere' },
];

export const WORKSPACE_HOTSPOTS: WorkspaceHotspot[] = [
  {
    id: 'monitor',
    objectLabel: 'Main Monitor',
    shortHint: 'Featured Releases',
    destinationLabel: 'Featured Projects',
    targetRoute: '/',
    targetHash: '#breakpoint',
    xPercent: 47,
    yPercent: 33.4,
    widthPercent: 31.6,
    heightPercent: 33.5,
  },
  {
    id: 'laptop',
    objectLabel: 'Dev Laptop',
    shortHint: 'Ongoing Labs',
    destinationLabel: 'Experiments',
    targetRoute: '/experiments',
    xPercent: 67.5,
    yPercent: 59.5,
    widthPercent: 19.8,
    heightPercent: 28.5,
  },
  {
    id: 'controller',
    objectLabel: 'Controller',
    shortHint: 'Games & Physics',
    destinationLabel: 'Pen Fight & Games',
    targetRoute: '/work/pen-fight',
    xPercent: 35.8,
    yPercent: 80.5,
    widthPercent: 13,
    heightPercent: 11.5,
  },
  {
    id: 'notebook',
    objectLabel: 'Sketch Notebook',
    shortHint: 'Engineering Notes',
    destinationLabel: 'Research & Notes',
    targetRoute: '/research',
    xPercent: 49.8,
    yPercent: 84.5,
    widthPercent: 26,
    heightPercent: 13.5,
  },
  {
    id: 'books',
    objectLabel: 'Books Stack',
    shortHint: 'Systems & OSS',
    destinationLabel: 'Open Source & Research',
    targetRoute: '/research',
    xPercent: 34.4,
    yPercent: 52,
    widthPercent: 11.2,
    heightPercent: 26,
  },
  {
    id: 'pinboard',
    objectLabel: 'Pinboard',
    shortHint: 'Building Now',
    destinationLabel: 'Active Build Log',
    targetRoute: '/experiments',
    xPercent: 53.5,
    yPercent: 2,
    widthPercent: 30,
    heightPercent: 27,
  },
];

export const FEATURED_BREAKPOINT: ProjectCaseStudy = {
  slug: 'breakpoint',
  title: 'BREAKPOINT',
  subtitle: 'Engineering News & Content App',
  category: 'product',
  status: 'Live on Google Play',
  featured: true,
  displayOrder: 1,
  accentColor: '#FF4F1F',
  shortDescription:
    'A mobile app for engineering students to discover technical news, learning material and expert insights.',
  fullDescription:
    'Breakpoint (published on Google Play under com.ciedaily.app) cuts through noisy tech feeds with crisp "In 20 Seconds" briefs, full deep-dive articles, short-form reels, creator profiles, live Spaces, and direct connection codes for curious students.',
  problem:
    'Engineering students are flooded by scattered LinkedIn hype, shallow clickbait, and fragmented campus updates — making it hard to keep up with real technology, startups, AI, and design in one calm, focused surface.',
  myContribution:
    'Contributed to core product surfaces including article feeds, content discovery, interactive reels, creator profiles, and publishing workflows; integrated Firebase services and managed the end-to-end Android release on Google Play Console.',
  technicalApproach:
    'Structured fast-scrolling editorial card feeds paired with Firebase auth/data sync, audio article playback, swipeable briefs, creator attribution, and an accompanying web surface (CIE Daily / Studio).',
  technologies: ['React', 'JavaScript', 'Firebase', 'Android Release'],
  highlights: [
    'Article Feeds & 20-Second Briefs',
    'Content Discovery',
    'Interactive Reels',
    'Creator Profiles & Publishing',
  ],
  screenshots: [
    {
      type: 'image',
      src: '/assets/projects/breakpoint/screen-2.webp',
      caption: 'Discover — curated Startups, Tech, and AI & ML briefs',
      alt: 'Breakpoint Discover screen showing Featured Briefs and category filters',
    },
    {
      type: 'image',
      src: '/assets/projects/breakpoint/screen-3.webp',
      caption: 'Editorial Briefs — crisp technical news feed with read times',
      alt: 'Breakpoint Latest Editorial Briefs feed',
    },
    {
      type: 'image',
      src: '/assets/projects/breakpoint/screen-4.webp',
      caption: 'Reels — short-form technical explainers & creator attribution',
      alt: 'Breakpoint Reels view featuring short-form video explainer',
    },
    {
      type: 'image',
      src: '/assets/projects/breakpoint/screen-5.webp',
      caption: 'Connect — direct student connection codes & 1-to-1 article sharing',
      alt: 'Breakpoint Connect view with connection code and direct messages',
    },
    {
      type: 'image',
      src: '/assets/projects/breakpoint/screen-6.webp',
      caption: 'Spaces — live learning rooms with Q&A and topic tags',
      alt: 'Breakpoint Spaces screen with audio room controls and topic tags',
    },
    {
      type: 'image',
      src: '/assets/projects/breakpoint/screen-1.webp',
      caption: 'Breakpoint launch splash — "Worth stopping for."',
      alt: 'Breakpoint dark launch splash screen',
    },
  ],
  playStoreLink: 'https://play.google.com/store/apps/details?id=com.ciedaily.app',
  liveLink: 'https://cie-daily-website.vercel.app/',
  repositoryLink: 'https://github.com/manasvignesh/Cie-Daily-Website',
  cardIcon: 'breakpoint',
};

export const FEATURED_PEN_FIGHT: ProjectCaseStudy = {
  slug: 'pen-fight',
  title: 'PEN FIGHT',
  subtitle: 'THE AURA WARS',
  category: 'game',
  status: 'Playable Build · Polish',
  featured: true,
  displayOrder: 2,
  accentColor: '#FF171D',
  shortDescription:
    'Turns classic Indian classroom desk pen fights into a physics-based competitive duel with best-of-three rounds, unlockable pens, and Aura Points.',
  fullDescription:
    'Pen Fight — The Aura Wars brings childhood school-desk flick battles to mobile and desktop with real Matter.js rigid-body physics, grip-based spin/whip shots, 24 tournament rivals, online ranked matchmaking, and a Workbench for upgrading pen grip and nib handling.',
  problem:
    'School-desk pen fighting is pure tactile geometry — weight, edge friction, tip spin, and split-second rebounds — yet most mobile adaptations feel floaty or rely on canned animations instead of real physics.',
  myContribution:
    'Built the Matter.js physics engine and flick gesture feel (including tip-grip Whip Spin), designed 6 distinct pen archetypes with individual mass/handling stats, built tournament + online ranked WebSocket matchmaking, and packaged Android APK & companion release site.',
  technicalApproach:
    'Deterministic 2D rigid-body simulation via Matter.js synchronized over an authoritative Node/Express multiplayer server for online duels, wrapped in a responsive React + Capacitor Android shell.',
  technologies: ['TypeScript', 'React', 'Matter.js', 'Capacitor Android', 'Node.js'],
  highlights: [
    'Multiplayer (Best of 3)',
    '6 Unlockable Pens & Handling',
    'Aura Points & Upgrades',
    'Mobile Touch Flick Controls',
  ],
  screenshots: [
    {
      type: 'image',
      src: '/assets/projects/pen-fight/arena-poster.jpg',
      caption: 'Live arena duel frame — Whip Crit impact on School Oak Desk',
      alt: 'Pen Fight arena frame showing Whip Crit impact between two pens on an oak desk',
    },
    {
      type: 'image',
      src: '/assets/projects/pen-fight/classroom-match.webp',
      caption: 'Classroom duel atmosphere artwork',
      alt: 'Classroom pen fight illustration on a warm sunlit wooden desk',
    },
    {
      type: 'image',
      src: '/assets/projects/pen-fight/progress.jpg',
      caption: 'Aura Points & 24-rival progression tracker',
      alt: 'Pen Fight progress screen showing Classic Ballpoint, Hyper Gel Pro unlock, and 24 rivals',
    },
    {
      type: 'image',
      src: '/assets/projects/pen-fight/garage.jpg',
      caption: 'Pen Workbench — grip & nib tuning before matches',
      alt: 'Pen Fight Workbench interface upgrading pen grip and nib',
    },
    {
      type: 'image',
      src: '/assets/projects/pen-fight/weekly.jpg',
      caption: 'Weekly Tournament bracket & rival progression',
      alt: 'Pen Fight weekly bracket interface',
    },
  ],
  video: {
    webm: '/assets/projects/pen-fight/arena.webm',
    mp4: '/assets/projects/pen-fight/arena.mp4',
    poster: '/assets/projects/pen-fight/arena-poster.jpg',
    caption: 'Live arena replay — Whip Crit flick knockout on School Oak Desk',
  },
  repositoryLink: 'https://github.com/manasvignesh/Pen-Fight-Aura-Wars',
  liveLink: 'https://pen-fight-aura-wars.manasvig43.workers.dev',
  cardIcon: 'penfight',
};

export const MORE_WORK_PROJECTS: ProjectCaseStudy[] = [
  {
    slug: 'vaak',
    title: 'VAAK',
    subtitle: 'Classroom Accessibility & Smart Notes',
    category: 'ai',
    status: 'Working Prototype',
    featured: false,
    displayOrder: 3,
    accentColor: '#7C5CFF',
    posterArt: '/assets/env/poster-vaak.webp',
    shortDescription: 'Live captions and notes for Indian classrooms.',
    fullDescription:
      'A voice-first, two-way Indian classroom accessibility workspace built for deaf, hard-of-hearing, speech-disabled, and low-vision students. Combines multilingual live captioning (Indian English, Hindi, and Telugu code-switching) with uncertainty markers, two-way student text-to-speech participation, and evidence-linked study notes.',
    problem:
      'English-only caption tools break down when Indian professors naturally code-switch between English, Hindi, and Telugu, while students with speech or visual barriers have no seamless way to participate aloud or navigate lecture timestamps.',
    myContribution:
      'Designed and built the live classroom interface, voice-command workflow (`VAAK, ...`), uncertainty-aware transcript display, two-way TTS participation lane, and structured note export.',
    technicalApproach:
      'React + TypeScript frontend paired with speech-to-text, Gemini-assisted structuring/translation, deterministic local note fallbacks, and hands-free voice-command navigation.',
    technologies: ['TypeScript', 'React', 'Speech APIs', 'Gemini', 'Text-to-Speech'],
    highlights: [
      'Code-switched English/Hindi/Telugu live captions',
      'Two-way student participation via synthesized voice',
      'Timestamped, evidence-linked revision notes',
    ],
    screenshots: [
      {
        type: 'image',
        src: '/assets/projects/vaak/vaak-home.webp',
        caption: 'VAAK voice-first workspace home & live command bar',
        alt: 'VAAK web interface showing voice-command controls and live classroom navigation',
      },
      {
        type: 'image',
        src: '/assets/projects/vaak/vaak-classroom.webp',
        caption: 'Mobile Live Classroom captioning view',
        alt: 'VAAK mobile live classroom captions',
      },
      {
        type: 'image',
        src: '/assets/projects/vaak/vaak-notes.webp',
        caption: 'Structured Smart Notes breakdown',
        alt: 'VAAK smart study notes screen',
      },
    ],
    repositoryLink: 'https://github.com/manasvignesh/VAAK',
    cardIcon: 'vaak',
  },
  {
    slug: 'beenhere',
    title: 'BeenHere',
    subtitle: 'Pre-Build Research Agent Skill',
    category: 'research',
    status: 'Open-Source Release',
    featured: false,
    displayOrder: 4,
    accentColor: '#22C55E',
    posterArt: '/assets/env/poster-beenhere.webp',
    shortDescription: 'Research before you build. Find existing solutions.',
    fullDescription:
      'BeenHere is an open-source Agent Skill (v1.1.0, MIT) built in zero-dependency Python standard library that systematically searches existing products, reusable open-source code, academic papers, cross-industry patterns, and integration/license risks before a developer writes line one.',
    problem:
      'Developers and AI coding agents routinely jump straight into scaffolding boilerplate from scratch without checking what already exists, which licenses apply, or which real integration failure modes will ambush the build.',
    myContribution:
      'Conceived the research taxonomy, authored the Python standard-library concept-expansion & evidence-gathering scripts, wrote the Codex end-to-end verification tests, and shipped the companion documentation site.',
    technicalApproach:
      'Packaged as an installable Agent Skill (`npx skills add manasvignesh/BeenHere`) producing structured `IDEA_LANDSCAPE.md` and `INTEGRATION_BLUEPRINT.md` artifacts backed by explicit posture decisions (integrate, adopt, or build custom).',
    technologies: ['Python 3.8+', 'Agent Skills', 'CLI Tooling', 'TanStack Start', 'MIT License'],
    highlights: [
      'Zero third-party Python dependencies',
      'Produces explicit Idea Landscape & Integration Blueprint reports',
      'Verified end-to-end in Codex workflows',
    ],
    screenshots: [
      {
        type: 'image',
        src: '/assets/projects/beenhere/after-desktop-case.webp',
        caption: 'BeenHere field-notes case study — "Build the review layer, not another ATS."',
        alt: 'BeenHere documentation site showing investigation evidence artifacts and build posture',
      },
      {
        type: 'image',
        src: '/assets/projects/beenhere/after-desktop-method.webp',
        caption: 'Five-stage pre-build research method overview',
        alt: 'BeenHere research methodology view',
      },
      {
        type: 'image',
        src: '/assets/projects/beenhere/after-desktop-install.webp',
        caption: 'One-command skill installation for Codex & Claude Code',
        alt: 'BeenHere installation view',
      },
    ],
    repositoryLink: 'https://github.com/manasvignesh/BeenHere',
    cardIcon: 'beenhere',
  },
  {
    slug: 'chronofix',
    title: 'ChronoFix',
    subtitle: 'Institutional Timetable Resolution',
    category: 'product',
    status: 'Working Prototype',
    featured: false,
    displayOrder: 5,
    accentColor: '#FF5C58',
    shortDescription: 'Institutional timetable system.',
    fullDescription:
      'An institutional academic scheduling platform built for the AWS Cloud Trek Hackathon (Top 6 Finalist) that detects multi-dimensional faculty, room, and section clashes, supports drag-and-drop timetable editing, and simulates automatic schedule rebalancing when faculty members are absent.',
    problem:
      'A single unexpected faculty leave or room maintenance conflict at a university creates cascading clashes across dozens of student sections that administrators still resolve manually in spreadsheets.',
    myContribution:
      'Built the interactive timetable grid, drag-and-drop conflict validation, and automated substitution workflow presented at AWS Cloud Trek (Top 6 Finalist).',
    technicalApproach:
      'Constraint-aware slot validation matrix in TypeScript and React comparing instructor availability, room capacity, and cohort overlaps in real time during drag-and-drop or leave simulation.',
    technologies: ['TypeScript', 'React', 'Scheduling Constraints', 'Drag & Drop'],
    highlights: [
      'AWS Cloud Trek Hackathon — Top 6 Finalist',
      'Real-time clash detection across rooms, batches, and faculty',
      'One-click absence disruption simulation & resolution proposals',
    ],
    screenshots: [],
    repositoryLink: 'https://github.com/manasvignesh/Chrono-fix',
    cardIcon: 'chronofix',
  },
  {
    slug: 'aara',
    title: 'AaRa',
    subtitle: 'AI Wellness & Personalization Platform',
    category: 'product',
    status: 'Working Prototype',
    featured: false,
    displayOrder: 6,
    accentColor: '#84CC16',
    posterArt: '/assets/env/poster-aara.webp',
    shortDescription: 'AI-powered wellness and personalization platform.',
    fullDescription:
      'A full-stack wellness platform generating personalized meal and workout plans tuned around real regional Indian diets, dietary restrictions, meal regeneration, calorie/macro logging, and daily hydration tracking.',
    problem:
      'Generic global fitness trackers suggest Western meal plans that ignore regional Indian kitchens, making adherence unrealistic for students and everyday users.',
    myContribution:
      'Built full-stack personalization workflows, meal regeneration logic, daily nutrition and water-intake logging, and PostgreSQL schema/service layers around reusable meal and workout datasets.',
    technicalApproach:
      'React + TypeScript frontend served with Node.js/Express REST APIs backed by PostgreSQL structured datasets for regional food substitutions and adaptive daily targets.',
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL'],
    highlights: [
      'Regional Indian dietary personalization',
      'On-demand meal regeneration without breaking daily macros',
      'Meal, nutrition & hydration logging backed by PostgreSQL',
    ],
    screenshots: [],
    repositoryLink: 'https://github.com/manasvignesh/AaRa.1',
    liveLink: 'https://aara-1.onrender.com/',
    cardIcon: 'aara',
  },
  {
    slug: 'event-management-system',
    title: 'Event Management System',
    subtitle: 'Campus Discovery, Ticketing & Venues',
    category: 'product',
    status: 'Working Prototype',
    featured: false,
    displayOrder: 7,
    accentColor: '#FF171D',
    posterArt: '/assets/env/poster-ems.webp',
    shortDescription: 'Event discovery, ticketing and auditorium booking.',
    fullDescription:
      'A role-based campus event platform separating Administrator, Club Organizer, and Student workflows for event discovery, ticket reservation, auditorium slot booking, and an integrated event-assistance chatbot prototype.',
    problem:
      'College clubs juggle fragmented Google Forms, manual auditorium approvals, and WhatsApp announcements with zero unified visibility into venue conflicts or attendance.',
    myContribution:
      'Architected the role-based flows for students, clubs, and admins across event publishing, ticket booking, auditorium scheduling, and the companion chatbot navigation prototype.',
    technicalApproach:
      'Next.js and TypeScript application structured around role-scoped views, Supabase auth/data workflows, and a Python/web event query assistant.',
    technologies: ['Next.js', 'TypeScript', 'React', 'Supabase', 'Python'],
    highlights: [
      'Dedicated Admin, Club & Student dashboards',
      'Ticket booking & auditorium reservation workflows',
      'Integrated campus event chatbot prototype',
    ],
    screenshots: [],
    repositoryLink: 'https://github.com/manasvignesh/ems-chatbot',
    cardIcon: 'ems',
  },
  {
    slug: 'retrosense',
    title: 'RetroSense',
    subtitle: 'Retrofit-First Industry 4.0 for MSMEs',
    category: 'hardware',
    status: 'Hardware / Concept',
    featured: false,
    displayOrder: 8,
    accentColor: '#D58B43',
    posterArt: '/assets/env/poster-retrosense.webp',
    shortDescription: 'Retrofit IoT for MSMEs (predictive maintenance).',
    fullDescription:
      'An external, non-invasive Industry 4.0 retrofit concept designed at MLRIT so small and medium manufacturers can monitor vibration, temperature, and electrical patterns on legacy factory equipment without replacing machines or buying expensive PLC/SCADA upgrades.',
    problem:
      'Most Indian MSME workshops run reliable legacy mechanical machinery that lacks built-in telemetry, while full industrial automation upgrades are cost-prohibitive.',
    myContribution:
      'Co-authored the modular non-invasive sensor architecture, machine-specific baseline health-scoring methodology, and predictive maintenance use cases submitted under MSME Idea Hackathon.',
    technicalApproach:
      'Proposed clip-on multi-sensor edge node (vibration, thermal, current) learning per-machine operating baselines to flag drift and early fault signatures before unplanned downtime.',
    technologies: ['IoT Architecture', 'Sensor Fusion', 'Edge Computing', 'Anomaly Baselines'],
    highlights: [
      'Zero-modification external clamp-on sensor model',
      'Machine-specific health baseline scoring',
      'Designed specifically for budget-constrained MSMEs',
    ],
    screenshots: [],
    cardIcon: 'retrosense',
  },
];

export const EXPERIMENTS_LAB: ExperimentItem[] = [
  {
    id: 'gullyverse',
    title: 'GullyVerse',
    tagline: 'Multiplayer Indian Neighbourhood Gaming World',
    status: 'In Active Development',
    dateLabel: 'Phase 1A · Dec 2026',
    summary:
      'An exploration-first 3D Android & desktop social world set in an Indian residential colony — complete with kirana store, banyan square, terrace houses, and walk-up street cricket & gilli-danda pitches.',
    notes: [
      'Engine decision locked (Dec 2026): Unity 6.3 LTS + URP + C# for Android render scale and humanoid avatar retargeting.',
      'Phase 1A character rigging and Blender-to-Unity locomotion validation underway with local test scene builds.',
      'Next milestone (Phase 1B/1C): continuous neighbourhood loop and tennis-ball street cricket contact physics.',
    ],
    stack: ['Unity 6.3 LTS', 'C#', 'URP', 'Blender 5.2', 'Netcode'],
    screenshot: '/assets/projects/gullyverse/gullyverse-colony.webp',
    honestScope: 'Early Phase 1A rig & world prototyping; multiplayer server pilot is planned for Phase 1E.',
  },
  {
    id: 'trading-lab',
    title: 'NSE Intraday Research & Trading Lab',
    tagline: 'Strict Out-of-Sample Strategy Forensics (Paper Only)',
    status: 'Research & Architecture',
    dateLabel: 'Phase 6.3 · Audited Dec 2026',
    summary:
      'Headless Python 3.12 quantitative research harness built over Upstox historical NSE Nifty 50 minute data (5.86M candles) to test intraday rules with explicit TRAIN / VALIDATION / HOLDOUT data discipline.',
    notes: [
      'Evaluated Opening Range Breakout, Trend Pullback, Volume Breakout, VWAP Mean Reversion, and baseline signals across 145 TRAIN days and 49 VALIDATION days.',
      'Phase 6.3 verdict: NO EDGE FOUND after realistic brokerage/slippage costs — Phase 7 live deployment explicitly denied; preserved strictly in paper-research mode.',
      'Zero-lookahead test suite guards every backtest simulator run.',
    ],
    stack: ['Python 3.12', 'SQLite', 'Upstox SDK', 'pytest', 'Walk-Forward Validation'],
    honestScope: 'Strictly offline research & paper simulator; deliberately halted before live capital due to negative net OOS expectancy.',
  },
  {
    id: 'society',
    title: 'SOCIETY (MANAS)',
    tagline: 'Many Agents, Networked Adaptive Society',
    status: 'Research & Architecture',
    dateLabel: 'Prototype Engine',
    summary:
      'A deterministic, server-authoritative synthetic-society simulation where diverse fictional personas react to a product idea across multiple discussion rounds and feed findings to specialist AI analysts.',
    notes: [
      'Streams multi-round persona responses over Server-Sent Events (SSE) with explicit provenance and replayability.',
      'Framing guardrail: offers structured perspectives, never marketed as statistical demand forecasts or replacements for human research.',
    ],
    stack: ['Python', 'Multi-Agent Systems', 'SSE', 'Deterministic State'],
    repoUrl: 'https://github.com/manasvignesh/Manas',
    honestScope: 'Experimental architecture & CLI/SSE simulator engine.',
  },
  {
    id: 'zignasa-n8n',
    title: 'Agentic Fact-Verification Pipeline',
    tagline: 'zignasa National Hackathon Build',
    status: 'Working Prototype',
    dateLabel: 'Hackathon Prototype',
    summary:
      'Multi-agent n8n automation workflow that ingests claims from corporate filings, runs live web verification queries, cross-references published facts, and scores claim fidelity.',
    notes: [
      'Chained retrieval, claim decomposition, and cross-check evaluation nodes into an end-to-end automated pipeline.',
    ],
    stack: ['n8n', 'Agentic Workflows', 'Web Retrieval', 'LLM Evaluation'],
    honestScope: 'Hackathon prototype built during zignasa National Hackathon.',
  },
  {
    id: 'bluetooth-vehicle',
    title: 'Bluetooth-Controlled Rover',
    tagline: 'Hands-On Embedded Hardware Build',
    status: 'Hardware / Concept',
    dateLabel: 'Hardware Lab',
    summary:
      'Wireless rover built from scratch using an Arduino Nano, HC-05 Bluetooth module, dual H-bridge motor drivers, and serial packet steering logic.',
    notes: [
      'Direct hardware wiring, motor PWM calibration, and mobile Bluetooth serial control loop.',
    ],
    stack: ['Arduino Nano', 'C++', 'Bluetooth Serial', 'Motor Drivers'],
    honestScope: 'Completed hardware lab prototype.',
  },
];

export const RESEARCH_AND_OPEN_SOURCE: ResearchItem[] = [
  {
    id: 'beenhere-oss',
    title: 'BeenHere — Pre-Build Discovery Skill',
    kind: 'Open-Source Tooling · MIT',
    status: 'v1.1.0 Released',
    summary:
      'Built to fix the biggest failure mode in AI-assisted engineering: jumping straight to code generation without auditing prior art, existing SDKs, academic work, or license traps.',
    approach: [
      'Splits discovery into product landscape, reusable code evaluation, cross-industry patterns, and integration risks.',
      'Outputs decision-oriented blueprints (`integrate`, `adopt`, or `build`) rather than generic link dumps.',
      'Zero external Python dependencies; verified end-to-end inside Codex workflows.',
    ],
    links: [
      { label: 'GitHub Repository', href: 'https://github.com/manasvignesh/BeenHere' },
      { label: 'Full Case Study', href: '/work/beenhere' },
    ],
  },
  {
    id: 'spawn-oss',
    title: 'Spawn — Python Project Scaffolding CLI',
    kind: 'Open-Source Documentation Contributor · PyPI (MIT)',
    status: 'Merged Contributions',
    summary:
      'Contributed documentation improvements and clarity refinements for Spawn (`spawnio`), an intent-based Python scaffolding CLI on PyPI that configures project templates, AGENTS.md, git, and virtual environments.',
    approach: [
      'Collaborated inside a public repository workflow with issue tracking and automated tests.',
      'Focused on clearer onboarding commands and agent-ready workspace documentation.',
    ],
    links: [
      { label: 'Upstream Repository (Abhiix0/Spawn)', href: 'https://github.com/Abhiix0/Spawn' },
      { label: 'Fork Reference', href: 'https://github.com/manasvignesh/Spawn' },
    ],
  },
  {
    id: 'engineering-notes',
    title: 'Field Notes on How I Build',
    kind: 'Engineering Philosophy',
    status: 'Ongoing Practice',
    summary:
      'Before choosing a stack or writing animations, I focus on one thing: does the underlying system hold up without marketing polish?',
    approach: [
      'Negative results matter: when our NSE Nifty 50 strategy suite showed zero net out-of-sample edge across 5.86M candles, I wrote up the audit and halted deployment rather than curve-fitting parameters.',
      'Deterministic state beats magic: whether synchronizing tabletop pen rebounds or multi-round persona simulations, server authority and replayability prevent silent bugs.',
      'Accessibility isn’t an add-on: VAAK started from watching real Indian multilingual classrooms where English-only caption tools fail.',
    ],
    links: [
      { label: 'Explore Experiments Lab', href: '/experiments' },
    ],
  },
];
