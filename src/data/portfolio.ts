export type MockupPreviewType =
  | 'stud-year'
  | 'profile-signal'
  | 'pet-world'
  | 'video-calling'
  | 'spotify-clone'
  | 'worknex-app'
  | 'cadence-crm'
  | 'derma-clinic'
  | 'aibitspace'
  | 'hair-co'
  | 'niche-finder'
  | 'chroma-wear'
  | 'pulse-fit'
  | 'nseyax'
  | 'bd-challenge'
  | 'job-finder'
  | 'billing-system'
  | 'opportunity-radar';

export interface Deliverable {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  tags: string[];
  liveUrl?: string;
  liveLabel?: string;
  repoUrl?: string;
  mockupTheme: {
    gradient: string;
    accent: string;
    badge: string;
    headline: string;
    subline: string;
    ctaText: string;
    previewType: MockupPreviewType;
  };
}

export interface DoorProject {
  id: string;
  navLabel: string;
  plateTitle: string;
  doorColor: string;
  doorTrimColor: string;
  glowColor: string;
  tagline: string;
  summary: string;
  role: string;
  year: string;
  isComingSoon?: boolean;
  deliverables: Deliverable[];
}

export interface JourneyPlanet {
  id: string;
  year: string;
  period: string;
  title: string;
  organization: string;
  bullets: string[];
  planetStyle: {
    name: string;
    type: 'rocky' | 'ocean' | 'terracotta' | 'ringed';
    radius: number;
    orbitRadius: number;
    orbitSpeed: number;
    angleOffset: number;
    primaryColor: string;
    secondaryColor: string;
    atmosphereColor: string;
  };
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface CraftPillar {
  label: string;
  detail: string;
}

export interface PortfolioConfig {
  brandName: string;
  fullName: string;
  roleTitle: string;
  locationYear: string;
  heroGreeting: string;
  heroLeadPrefix: string;
  heroRotatingTitles: string[];
  heroBio: string;
  craftPillars: CraftPillar[];
  /** Optional path or URL to a high-contrast portrait photo (e.g. '/portrait.jpg'). Leave empty to use the studio silhouette artwork. */
  portraitUrl: string;
  cvUrl: string;
  cvFileName: string;
  email: string;
  /** Free access key from https://web3forms.com for direct email delivery. */
  web3formsAccessKey: string;
  /** Optional custom form endpoint (e.g. Formspree https://formspree.io/f/xxxx). */
  contactFormEndpoint: string;
  phone: string;
  availabilityLabel: string;
  contactHeadlineTop: string;
  contactHeadlineAccent: string;
  contactDescription: string;
  socials: {
    label: string;
    href: string;
  }[];
  doors: DoorProject[];
  journeyIntro: string;
  journeyPlanets: JourneyPlanet[];
  skillCategories: SkillCategory[];
  currentlyLearning: string;
}

export const portfolioData: PortfolioConfig = {
  brandName: 'Ahmar',
  fullName: 'Muhammad Ahmar Sohail',
  roleTitle: 'Full Stack Developer',
  locationYear: 'Gujranwala, Pakistan · 2026',
  heroGreeting: "Hi, I'm Ahmar Sohail.",
  heroLeadPrefix: 'I build',
  heroRotatingTitles: [
    'AI FOR STUDENTS',
    'MOBILE & WEB APPS',
    'AUTOMATION TOOLS',
    'FULL-STACK SYSTEMS',
  ],
  heroBio:
    'Full Stack Developer experienced in building and shipping iOS, Android, desktop, and web applications using React Native, Flutter, React, Next.js, Node.js, PHP, and Python. Skilled in designing scalable REST APIs, integrating Firebase and Gemini AI, and turning ideas into practical products across platforms.',
  craftPillars: [
    { label: 'Mobile & Web', detail: 'React Native, Flutter & Next.js' },
    { label: 'Backend & Cloud', detail: 'Node.js, Python, PHP & Firebase' },
    { label: 'AI & Automation', detail: 'Gemini, Genkit & TensorFlow' },
  ],
  portraitUrl: '/portrait.jpg',
  cvUrl: '/M-Ahmar-CV.pdf',
  cvFileName: 'M_Ahmar_CV.pdf',
  email: 'ahmersohail4567@gmail.com',
  web3formsAccessKey: '7333bd0c-9f2a-4233-a36f-aba166ff910f',
  contactFormEndpoint: '',
  phone: '0334-4493383',
  availabilityLabel: 'FULL STACK DEVELOPER · OPEN TO OPPORTUNITIES',
  contactHeadlineTop: 'Have a project in mind?',
  contactHeadlineAccent: "Let's build it together.",
  contactDescription:
    'BS Software Engineering graduate (Gift University, 2021–2025) and former Full-Stack Developer at NexlTech. Ready to build fast, scalable mobile, web, automation, and AI-powered products.',
  socials: [
    { label: 'GitHub', href: 'https://github.com/Ahmar765' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/m-ahmarr' },
    { label: 'Email', href: 'mailto:ahmersohail4567@gmail.com' },
  ],
  doors: [
    {
      id: 'ai-products',
      navLabel: 'AI Products',
      plateTitle: 'AI & GENKIT',
      doorColor: '#1d4477',
      doorTrimColor: '#143056',
      glowColor: '#60a5fa',
      tagline:
        'AI-powered education platforms and Gemini-assisted browser tools built for real workflows.',
      summary:
        'Includes Stud year (Next.js, Genkit, Gemini, Stripe) and Profile Signal (a local-first Chrome side panel with optional Gemini drafting).',
      role: 'Full-Stack & AI Developer',
      year: '2025 – 2026',
      deliverables: [
        {
          id: 'stud-year-platform',
          title: 'Stud year',
          subtitle: 'AI Education Platform · Next.js, Genkit, Gemini & Stripe',
          description:
            'Built an AI-powered education platform in Next.js for students, parents, schools, and tutors with real-time progress tracking and personalized study planning.',
          highlights: [
            'Integrated Genkit and Gemini AI flows for diagnostics, exam prediction, AI tutoring, and assignment marking',
            'Implemented Firebase authentication, Firestore real-time data, and role-based dashboards across students, parents, schools, and tutors',
            'Built Stripe billing and an ACU wallet credit system for AI feature monetization',
          ],
          tags: [
            'Next.js',
            'React',
            'TypeScript',
            'Firebase',
            'Genkit',
            'Gemini',
            'Stripe',
            'Firestore',
          ],
          liveUrl: 'https://github.com/Ahmar765/studyear',
          liveLabel: 'View on GitHub',
          mockupTheme: {
            gradient: 'from-[#1e3a8a] via-[#1d4ed8] to-[#0f172a]',
            accent: '#60a5fa',
            badge: 'AI EDUCATION PLATFORM',
            headline: 'Personalized AI tutoring, diagnostics & exam prediction.',
            subline:
              'Connecting students, parents, schools, and tutors with real-time progress tracking.',
            ctaText: 'Inspect Stud year',
            previewType: 'stud-year',
          },
        },
        {
          id: 'profile-signal',
          title: 'Profile Signal',
          subtitle: 'Local-First Chrome Side Panel · JavaScript & Gemini',
          description:
            'A local-first Chrome side panel built for Upwork keyword research, profile comparison, and optional Gemini-assisted proposal drafting.',
          highlights: [
            'Runs keyword research and competitive profile comparisons directly inside Chrome Side Panel',
            'Local-first architecture keeps research fast and private without external backend lock-in',
            'Optional Gemini drafting flow accelerates tailored outreach and profile positioning',
          ],
          tags: ['Chrome Extension', 'JavaScript', 'Side Panel API', 'Gemini AI'],
          liveUrl: 'https://github.com/Ahmar765/profile-signal',
          liveLabel: 'View on GitHub',
          mockupTheme: {
            gradient: 'from-[#0f172a] via-[#1e293b] to-[#11100f]',
            accent: '#38bdf8',
            badge: 'CHROME SIDE PANEL',
            headline: 'Keyword research, profile comparison & Gemini drafting.',
            subline: 'Local-first Chrome extension built for rapid positioning analysis.',
            ctaText: 'View Extension',
            previewType: 'profile-signal',
          },
        },
      ],
    },
    {
      id: 'mobile-ml',
      navLabel: 'Mobile & ML',
      plateTitle: 'MOBILE & ML',
      doorColor: '#9f3b16',
      doorTrimColor: '#73290d',
      glowColor: '#fb923c',
      tagline:
        'Cross-platform React Native & Expo mobile apps with deep learning, Zego Cloud video calling, and real-time Firebase.',
      summary:
        'Featuring Pet World App, Zego Video Calling & Tracker, Spotify Clone, and Worknex.',
      role: 'Mobile & ML Engineer',
      year: '2024 – 2026',
      deliverables: [
        {
          id: 'pet-world-app',
          title: 'Pet World App',
          subtitle: 'React Native, Expo, TensorFlow, PyTorch & Node.js',
          description:
            'Full-featured React Native mobile app connecting pet owners with veterinarians for consultations, AI-based breed and skin disease detection, vet search, appointments, and health tracking.',
          highlights: [
            'Integrated VGG16 and Xception deep learning models via TensorFlow and PyTorch for real-time breed and skin disease detection',
            'Built secure real-time chat on Node.js, Stripe payments, location services, and Flask/Firebase backend integration',
            'Automated veterinarian registration verification against the PVMC registry using Selenium',
          ],
          tags: [
            'React Native',
            'Expo',
            'TensorFlow',
            'PyTorch',
            'Node.js',
            'Firebase',
            'Selenium',
            'Stripe',
          ],
          liveUrl: 'https://github.com/Ahmar765/Pet-World-App',
          liveLabel: 'View on GitHub',
          mockupTheme: {
            gradient: 'from-[#7c2d12] via-[#9a3412] to-[#1c1917]',
            accent: '#fb923c',
            badge: 'MOBILE + DEEP LEARNING',
            headline: 'AI breed & skin detection with live vet consultations.',
            subline:
              'Powered by VGG16 & Xception models, real-time Node.js chat, and PVMC checks.',
            ctaText: 'Inspect Pet World',
            previewType: 'pet-world',
          },
        },
        {
          id: 'video-calling-app',
          title: 'Video Calling & Location Tracker',
          subtitle: 'React Native, TypeScript, Zego Cloud & Firebase',
          description:
            'Feature-rich React Native video calling application with one-to-one and group video/voice calls, real-time user presence, push call invitations, and continuous background location tracking.',
          highlights: [
            'Integrated Zego Cloud for low-latency 1-on-1 and group video/voice calls with offline push invitations',
            'Built Firebase Authentication, Firestore real-time user management, and online/offline/busy presence states',
            'Engineered continuous background location tracking designed for multi-day operation',
          ],
          tags: [
            'React Native',
            'TypeScript',
            'Zego Cloud',
            'Firebase Auth',
            'Firestore',
            'Background Location',
          ],
          liveUrl: 'https://github.com/Ahmar765/calling_module',
          liveLabel: 'View on GitHub',
          mockupTheme: {
            gradient: 'from-[#312e81] via-[#1e1b4b] to-[#11100f]',
            accent: '#818cf8',
            badge: 'REAL-TIME VIDEO & GPS',
            headline: '1-on-1 & group video calls with continuous location tracking.',
            subline: 'Built with React Native, TypeScript, Zego Cloud, and Firestore.',
            ctaText: 'Inspect Calling App',
            previewType: 'video-calling',
          },
        },
        {
          id: 'spotify-clone',
          title: 'Spotify Clone',
          subtitle: 'React Native, Expo, Firebase & REST API',
          description:
            'A Spotify clone built with React Native and Expo featuring album browsing, music playback, playlist management, and real-time Firebase music data.',
          highlights: [
            'Built responsive audio playback controls, loading states, and playlist creation workflows',
            'Integrated Firebase and REST APIs for real-time track, album, and artist browsing',
            'Designed user profiles, instant search, and a listening statistics dashboard',
          ],
          tags: ['React Native', 'Expo', 'JavaScript', 'Firebase', 'REST API'],
          liveUrl: 'https://github.com/Ahmar765/Spotify-Clone',
          liveLabel: 'View on GitHub',
          mockupTheme: {
            gradient: 'from-[#14532d] via-[#052e16] to-[#11100f]',
            accent: '#22c55e',
            badge: 'MOBILE STREAMING',
            headline: 'Album browsing, audio controls & real-time Firebase playback.',
            subline: 'Sleek React Native + Expo mobile music experience.',
            ctaText: 'View Player UI',
            previewType: 'spotify-clone',
          },
        },
        {
          id: 'worknex-mobile',
          title: 'Worknex',
          subtitle: 'Expo, React Native & EAS Cross-Platform Build',
          description:
            'Cross-platform mobile and web application configured with Expo and EAS Build pipelines for Android APK/AAB, iOS, and web targets.',
          highlights: [
            'Configured multi-target Expo & EAS build workflows for Android, iOS, and Web',
            'Structured modular React Native screens and asset pipelines',
          ],
          tags: ['React Native', 'Expo', 'EAS Build', 'Android', 'iOS'],
          liveUrl: 'https://github.com/Ahmar765/worknex',
          liveLabel: 'View on GitHub',
          mockupTheme: {
            gradient: 'from-[#0f172a] via-[#1e293b] to-[#141210]',
            accent: '#f59e0b',
            badge: 'CROSS-PLATFORM EXPO',
            headline: 'Unified Expo workflow targeting Android, iOS, and Web.',
            subline: 'Configured with EAS preview and release APK pipelines.',
            ctaText: 'View Repo',
            previewType: 'worknex-app',
          },
        },
      ],
    },
    {
      id: 'web-platforms',
      navLabel: 'Web Studio',
      plateTitle: 'WEB STUDIO',
      doorColor: '#1f4d36',
      doorTrimColor: '#143524',
      glowColor: '#4ade80',
      tagline:
        'Live Vercel & Firebase web platforms — from Cloud Sales CRMs and AI Venture OSes to salon booking, virtual try-on, and agency sites.',
      summary:
        'Featuring Cadence CRM, Hair & Co BKLYN, Niche Finder OS, Aura Style Virtual Try-On, PulseFit, Nseya X-Execute, 27 Days BD Challenge, DermaCare, and AibitSpace.',
      role: 'Full-Stack Web Developer',
      year: '2025 – 2026',
      deliverables: [
        {
          id: 'cadence-reporting-crm',
          title: 'Cadence — BD Reporting & Sales CRM',
          subtitle: 'React 18, TypeScript, Vite, Recharts, Firebase & Playwright',
          description:
            'Cloud-deployed BD team reporting and Sales CRM platform for 6–15 person teams, featuring daily reports, versioned targets, lead & follow-up pipelines, Recharts analytics, and CSV/XLSX/PDF exports.',
          highlights: [
            'Deployed live on Firebase Hosting + Firebase Authentication + Firestore with custom security rules and indexes',
            'Built Sales CRM lead/prospect management, follow-up tasks, parsed spreadsheet insights, and multi-format exports (CSV, XLSX, PDF)',
            'Verified end-to-end flows with automated Playwright test suites and Recharts performance dashboards',
          ],
          tags: [
            'React 18',
            'TypeScript',
            'Vite',
            'Firebase',
            'Firestore',
            'Recharts',
            'Playwright',
          ],
          liveUrl: 'https://cadence-53781.web.app',
          liveLabel: 'Visit live app',
          repoUrl: 'https://github.com/Ahmar765/Reporting-System',
          mockupTheme: {
            gradient: 'from-[#0f172a] via-[#134e4a] to-[#0a1412]',
            accent: '#2dd4bf',
            badge: 'LIVE CLOUD CRM',
            headline: 'BD team reporting, versioned targets & Sales CRM analytics.',
            subline: 'Live on Firebase Hosting with Recharts visualizations and XLSX/PDF exports.',
            ctaText: 'Open Live App',
            previewType: 'cadence-crm',
          },
        },
        {
          id: 'derma-clinic-web',
          title: 'Derma Clinic (DermaCare)',
          subtitle: 'Next.js, TypeScript, Tailwind CSS & Firebase',
          description:
            'Modern web app for dermatology clinics featuring appointment booking, real-time patient management, an administrative dashboard, and a skincare blog.',
          highlights: [
            'Implemented real-time patient appointment booking and schedule sync via Firebase',
            'Built a clinical admin dashboard and skincare blog management workflow',
            'Crafted a clean, accessible, responsive UI for patients and medical staff',
          ],
          tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Firebase'],
          liveUrl: 'https://github.com/Ahmar765/Derma-Clinic',
          liveLabel: 'View on GitHub',
          mockupTheme: {
            gradient: 'from-[#065f46] via-[#064e3b] to-[#0f1714]',
            accent: '#4ade80',
            badge: 'HEALTHCARE WEB APP',
            headline: 'Seamless dermatology bookings & real-time clinic operations.',
            subline:
              'Patient portal, appointment scheduling, skincare blog, and staff admin dashboard.',
            ctaText: 'View Clinic Portal',
            previewType: 'derma-clinic',
          },
        },
        {
          id: 'aibitspace-marketing',
          title: 'AibitSpace Marketing',
          subtitle: 'React, Responsive Motion, Strategy Finder & PHP',
          description:
            'A cinematic React marketing agency website featuring responsive motion, interactive campaign stories, a strategy finder, and a PHP contact endpoint.',
          highlights: [
            'Engineered fluid responsive motion sequences and interactive campaign story sections',
            'Built an interactive strategy finder flow tailored to agency client leads',
            'Connected a lightweight PHP contact endpoint for reliable form delivery',
          ],
          tags: ['React', 'JavaScript', 'CSS Motion', 'PHP', 'Responsive UI'],
          liveUrl: 'https://github.com/Ahmar765/aibitspace-marketing',
          liveLabel: 'View on GitHub',
          mockupTheme: {
            gradient: 'from-[#3b0764] via-[#4c1d95] to-[#11100f]',
            accent: '#c084fc',
            badge: 'AGENCY SHOWCASE',
            headline: 'Cinematic campaign storytelling & interactive strategy finder.',
            subline: 'Built with React motion choreography and a PHP backend endpoint.',
            ctaText: 'Explore Agency Site',
            previewType: 'aibitspace',
          },
        },
        {
          id: 'hair-co-bklyn',
          title: 'Hair & Co BKLYN — Salon Booking Platform',
          subtitle: 'Next.js, TypeScript, Drizzle ORM, shadcn/ui & Tailwind CSS',
          description:
            'Editorial salon redesign and owned appointment booking platform built around location-specific pricing, stylist portfolios, service discovery, and live booking management.',
          highlights: [
            'Built multi-page Next.js architecture covering /book, /appointments, /stylists, /services, /locations, /gallery, and /manage',
            'Backed scheduling, services, and location pricing with Drizzle ORM and Zod-validated booking forms',
            'Designed editorial UI with shadcn/ui, Radix primitives, and responsive portfolio galleries',
          ],
          tags: ['Next.js', 'TypeScript', 'Drizzle ORM', 'Tailwind CSS', 'shadcn/ui', 'Vercel'],
          liveUrl: 'https://hair-co-mvp.vercel.app',
          liveLabel: 'Visit live app',
          mockupTheme: {
            gradient: 'from-[#451a03] via-[#78350f] to-[#11100f]',
            accent: '#fbbf24',
            badge: 'LIVE SALON BOOKING MVP',
            headline: 'Editorial salon experience & owned appointment workflow.',
            subline: 'Location pricing, stylist profiles, portfolio gallery & live booking on Vercel.',
            ctaText: 'Open Live Site',
            previewType: 'hair-co',
          },
        },
        {
          id: 'niche-finder-os',
          title: 'Niche Finder — Venture Creation OS',
          subtitle: 'Next.js, TypeScript, Gemini, OpenAI, Stripe & Firebase',
          description:
            'AI-powered venture infrastructure operating system that discovers, scores, validates, and packages business opportunities with an immutable Venture Ledger and automated pitch exports.',
          highlights: [
            'Combined OpenAI and Google Gemini (@google/genai) with a custom scoring engine (@nichefinder/scoring-engine) for venture validation',
            'Built end-to-end workspaces including /dashboard, /admin, /admin/seo, /gov, /growth-partner, and /blog with Firebase Auth & Stripe',
            'Added automated PowerPoint deck generation (pptxgenjs) and interactive Recharts financial/opportunity forecasting',
          ],
          tags: ['Next.js', 'TypeScript', 'Gemini', 'OpenAI', 'Stripe', 'Firebase', 'Private Repo'],
          mockupTheme: {
            gradient: 'from-[#172554] via-[#1e3a8a] to-[#0f172a]',
            accent: '#38bdf8',
            badge: 'AI VENTURE OS · PRIVATE',
            headline: 'Discover, score, validate & package fundable ventures.',
            subline: 'Multi-agent scoring engine, Venture Ledger, Stripe billing & PPTX deck exports.',
            ctaText: 'Private Platform',
            previewType: 'niche-finder',
          },
        },
        {
          id: 'chroma-wear-aura',
          title: 'Aura Style (Chroma Wear) — Virtual Try-On',
          subtitle: 'React, TypeScript, Vite, Supabase, TanStack Query & Tailwind',
          description:
            'Next-generation virtual try-on fashion storefront where shoppers upload a photo or pick an avatar to visualize outfits in real time alongside full wishlist and cart flows.',
          highlights: [
            'Built interactive virtual try-on outfit visualization with avatar/photo selection and real-time styling',
            'Implemented Supabase authentication, persistent Wishlist, Cart, and SignIn routes via React Router and TanStack Query',
            'Crafted a clean, futuristic fashion UI using Radix UI primitives and Tailwind CSS',
          ],
          tags: ['React', 'TypeScript', 'Supabase', 'TanStack Query', 'Tailwind CSS', 'Vercel'],
          liveUrl: 'https://chroma-wear-nine.vercel.app',
          liveLabel: 'Visit live app',
          mockupTheme: {
            gradient: 'from-[#4a044e] via-[#701a75] to-[#11100f]',
            accent: '#f472b6',
            badge: 'LIVE VIRTUAL TRY-ON',
            headline: 'Real-time outfit visualization & modern fashion commerce.',
            subline: 'Avatar/photo try-on, Supabase auth, wishlist & cart live on Vercel.',
            ctaText: 'Open Live Store',
            previewType: 'chroma-wear',
          },
        },
        {
          id: 'pulsefit-animate-fit',
          title: 'PulseFit — Interactive Fitness Platform',
          subtitle: 'React, TypeScript, Framer Motion, Anime.js & Recharts',
          description:
            'Cinematic fitness web application pairing scroll-driven workout storytelling with interactive training trackers and animated progress analytics.',
          highlights: [
            'Choreographed scroll-driven story sections and micro-interactions using Framer Motion and Anime.js',
            'Built WorkoutTracker and Recharts-powered ProgressCharts dashboards for training metrics',
            'Deployed live on Vercel with responsive Tailwind CSS and Radix UI components',
          ],
          tags: ['React', 'TypeScript', 'Framer Motion', 'Anime.js', 'Recharts', 'Vercel'],
          liveUrl: 'https://animate-fit.vercel.app',
          liveLabel: 'Visit live app',
          mockupTheme: {
            gradient: 'from-[#7f1d1d] via-[#991b1b] to-[#11100f]',
            accent: '#f87171',
            badge: 'LIVE FITNESS WEB APP',
            headline: 'Scroll-driven training stories & animated progress charts.',
            subline: 'Workout tracker + Framer Motion & Anime.js choreography live on Vercel.',
            ctaText: 'Open Live App',
            previewType: 'pulse-fit',
          },
        },
        {
          id: 'nseyax-platform',
          title: 'Nseya X-Execute — Mentorship & AI Portal',
          subtitle: 'Next.js, TypeScript, Genkit, Gemini, Firebase & next-intl',
          description:
            'Multilingual mentorship and execution platform featuring localized routing, mentor-mentee workspaces, project submission pipelines, AI transparency, and admin user management.',
          highlights: [
            'Implemented localized [locale] App Router workflows with next-intl across dashboard, mentor/mentees, admin, and news portals',
            'Integrated Genkit + Google Gemini AI flows alongside Firebase and Firebase Admin SDK',
            'Built dedicated mentor review tools, mentee progress views, and AI transparency documentation',
          ],
          tags: ['Next.js', 'TypeScript', 'Genkit', 'Firebase', 'next-intl', 'Private Repo'],
          mockupTheme: {
            gradient: 'from-[#064e3b] via-[#115e59] to-[#0f172a]',
            accent: '#34d399',
            badge: 'MULTILINGUAL AI PORTAL · PRIVATE',
            headline: 'Localized mentor-mentee execution with Genkit & Firebase.',
            subline: 'Full [locale] dashboards, submission flows, admin controls & AI transparency.',
            ctaText: 'Private Platform',
            previewType: 'nseyax',
          },
        },
        {
          id: 'bd-27-days-challenge',
          title: '27 Days Business Development Challenge',
          subtitle: 'React, TypeScript, Vite, Express & Gemini AI',
          description:
            'Interactive 27-day business development curriculum and phase-filtered roadmap web app built around Learn, Practice, Connect, and Grow milestones.',
          highlights: [
            'Built phase-filtered CurriculumSection and interactive RoadmapSection alongside Approach, Audience, and Opportunities modules',
            'Backed with an Express server and @google/genai integration with smooth Motion transitions',
            'Deployed live on Vercel for structured daily BD skill progression',
          ],
          tags: ['React', 'TypeScript', 'Vite', 'Express', 'Gemini AI', 'Vercel'],
          liveUrl: 'https://27-days-challenge-tau.vercel.app',
          liveLabel: 'Visit live app',
          mockupTheme: {
            gradient: 'from-[#1e1b4b] via-[#312e81] to-[#11100f]',
            accent: '#a78bfa',
            badge: 'LIVE LEARNING ROADMAP',
            headline: '27-day business development curriculum & interactive roadmap.',
            subline: 'Phase-filtered learning tracks & Motion UI live on Vercel.',
            ctaText: 'Open Live App',
            previewType: 'bd-challenge',
          },
        },
      ],
    },
    {
      id: 'automation-desktop',
      navLabel: 'Tools & Desktop',
      plateTitle: 'SYSTEMS',
      doorColor: '#252321',
      doorTrimColor: '#191716',
      glowColor: '#e87a24',
      tagline:
        'Multi-source Python automation pipelines and cross-platform Electron desktop applications.',
      summary:
        'Featuring Job Finder (13-source search across desktop, web & CLI), Almaxi Billing System (Electron POS), and Opportunity Radar.',
      role: 'Python & Desktop Engineer',
      year: '2024 – 2026',
      deliverables: [
        {
          id: 'job-finder',
          title: 'Job Finder',
          subtitle: 'Python · Desktop, Web & CLI Interfaces',
          description:
            'Multi-interface Python engine that searches 13 job sources with role matching, remote filters, source diagnostics, and verified Excel exports.',
          highlights: [
            'Aggregates and matches roles across 13 distinct job sources from Desktop, Web, and CLI',
            'Includes remote job filtering, live source health diagnostics, and deduplication',
            'Generates clean, verified Excel spreadsheet exports ready for tracking',
          ],
          tags: ['Python', 'Desktop UI', 'Web & CLI', 'Diagnostics', 'Excel Export'],
          liveUrl: 'https://github.com/Ahmar765/job-finder',
          liveLabel: 'View on GitHub',
          mockupTheme: {
            gradient: 'from-[#1e293b] via-[#0f172a] to-[#11100f]',
            accent: '#f59e0b',
            badge: 'PYTHON AUTOMATION',
            headline: 'Search 13 job sources across desktop, web & CLI.',
            subline: 'Smart role matching, source diagnostics, and verified Excel exports.',
            ctaText: 'Inspect Job Finder',
            previewType: 'job-finder',
          },
        },
        {
          id: 'billing-system',
          title: 'Almaxi Billing System',
          subtitle: 'Electron, JavaScript, Node.js, HTML/CSS & JSON',
          description:
            'Cross-platform desktop billing application for managing sales and invoices, tracking multiple salespeople, categorizing products, and printing receipts.',
          highlights: [
            'Generates itemized bills with automatic total calculations and instant receipt printing',
            'Supports multiple salespeople, product categorization, and daily sales tracking',
            'Stores sales records locally in structured JSON for fast offline access and reporting',
          ],
          tags: ['Electron', 'JavaScript', 'Node.js', 'HTML/CSS', 'JSON'],
          liveUrl: 'https://github.com/Ahmar765/Billing-system',
          liveLabel: 'View on GitHub',
          mockupTheme: {
            gradient: 'from-[#78350f] via-[#451a03] to-[#11100f]',
            accent: '#fb923c',
            badge: 'ELECTRON DESKTOP',
            headline: 'Fast cross-platform invoicing, receipt printing & sales logs.',
            subline: 'Multi-salesperson billing built with Electron, Node.js, and JSON storage.',
            ctaText: 'Inspect POS App',
            previewType: 'billing-system',
          },
        },
        {
          id: 'opportunity-radar',
          title: 'Opportunity Radar',
          subtitle: 'Python · Business Discovery & Verification',
          description:
            'Automated Python pipeline for discovering business leads and verifying spreadsheet datasets cleanly.',
          highlights: [
            'Automates structured business discovery and data enrichment workflows',
            'Validates and verifies spreadsheet records to eliminate stale or malformed entries',
          ],
          tags: ['Python', 'Data Verification', 'Spreadsheets', 'Automation'],
          liveUrl: 'https://github.com/Ahmar765/opportunity-radar',
          liveLabel: 'View on GitHub',
          mockupTheme: {
            gradient: 'from-[#1f2937] via-[#111827] to-[#11100f]',
            accent: '#34d399',
            badge: 'DATA PIPELINE',
            headline: 'Automated business discovery & spreadsheet verification.',
            subline: 'Clean Python tooling for reliable lead validation.',
            ctaText: 'View Pipeline',
            previewType: 'opportunity-radar',
          },
        },
      ],
    },
  ],
  journeyIntro:
    'From Software Engineering at Gift University to shipping production web, mobile, desktop, automation, and AI systems — explore each milestone planet.',
  journeyPlanets: [
    {
      id: 'orbit-education',
      year: '2021–25',
      period: '2021 – 2025',
      title: 'BS, Software Engineering',
      organization: 'Gift University, Gujranwala',
      bullets: [
        'Completed Bachelor of Science in Software Engineering (2021 – 2025)',
        'Built strong foundations across JavaScript, TypeScript, Python, PHP, HTML/CSS, and databases',
        'Applied engineering fundamentals by shipping real mobile, desktop, web, and AI products',
      ],
      planetStyle: {
        name: 'Gift Prime',
        type: 'rocky',
        radius: 0.72,
        orbitRadius: 4.8,
        orbitSpeed: 0.24,
        angleOffset: 0.9,
        primaryColor: '#a89f91',
        secondaryColor: '#6f675c',
        atmosphereColor: '#d6cfc4',
      },
    },
    {
      id: 'orbit-mobile-desktop',
      year: '2024',
      period: 'MOBILE, VIDEO & DESKTOP BUILDS',
      title: 'Cross-Platform & Real-Time Apps',
      organization: 'Pet World · Calling Module · Spotify Clone · Billing System',
      bullets: [
        'Built Pet World App in React Native & Expo with AI breed/skin detection, Node.js chat, Stripe, and Selenium PVMC verification',
        'Engineered Video Calling App with Zego Cloud 1-on-1/group calls, Firebase presence, and continuous background GPS tracking',
        'Shipped Spotify Clone (React Native + Firebase) and Almaxi Billing System (Electron desktop POS)',
      ],
      planetStyle: {
        name: 'Nova Mobile',
        type: 'ocean',
        radius: 0.94,
        orbitRadius: 7.4,
        orbitSpeed: 0.16,
        angleOffset: 2.6,
        primaryColor: '#2563eb',
        secondaryColor: '#16a34a',
        atmosphereColor: '#60a5fa',
      },
    },
    {
      id: 'orbit-nexltech',
      year: '2025',
      period: 'JUL 2025 – NOV 2025',
      title: 'Full-Stack Developer',
      organization: 'NexlTech',
      bullets: [
        'Developed and maintained full-stack web applications using modern JavaScript/TypeScript frontend and backend technologies',
        'Built responsive, cross-browser UIs and implemented RESTful APIs integrated with relational and NoSQL databases',
        'Collaborated with engineering, design, and QA teams; improved performance via profiling, bug fixes, and Git code reviews',
      ],
      planetStyle: {
        name: 'NexlTech Orbit',
        type: 'terracotta',
        radius: 0.88,
        orbitRadius: 10.2,
        orbitSpeed: 0.12,
        angleOffset: 4.3,
        primaryColor: '#d97706',
        secondaryColor: '#7c2d12',
        atmosphereColor: '#fb923c',
      },
    },
    {
      id: 'orbit-ai-web',
      year: '2025–26',
      period: 'FLAGSHIP CLOUD & GITHUB BUILDS',
      title: 'AI, CRM & Automation Engineering',
      organization: 'Cadence CRM · Stud year · Job Finder · Profile Signal',
      bullets: [
        'Deployed Cadence BD Reporting & Sales CRM live on Firebase Hosting (React 18, TypeScript, Recharts, Playwright, XLSX/PDF exports)',
        'Built Stud year (Next.js, Genkit, Gemini, Stripe, ACU wallet) and DermaCare (Next.js, TypeScript, Firebase)',
        'Shipped Python automation tools (Job Finder across 13 sources, Opportunity Radar), AibitSpace Marketing, and Profile Signal',
      ],
      planetStyle: {
        name: 'Kronos AI',
        type: 'ringed',
        radius: 1.15,
        orbitRadius: 13.4,
        orbitSpeed: 0.085,
        angleOffset: 5.5,
        primaryColor: '#e2c290',
        secondaryColor: '#9c7848',
        atmosphereColor: '#f59e0b',
      },
    },
  ],
  skillCategories: [
    {
      title: 'Frameworks & Libraries',
      skills: [
        'React Native',
        'Flutter',
        'React',
        'Expo',
        'Next.js',
        'Express.js',
        'Tailwind CSS',
        'Node.js',
        'Electron',
        'Recharts',
      ],
    },
    {
      title: 'Programming Languages',
      skills: ['JavaScript', 'TypeScript', 'Python', 'PHP', 'HTML', 'CSS'],
    },
    {
      title: 'Databases & Cloud',
      skills: ['Firebase', 'Firestore', 'MongoDB', 'Supabase', 'REST APIs', 'JSON'],
    },
    {
      title: 'Tools, Testing & SDKs',
      skills: [
        'Git',
        'GitHub',
        'Playwright',
        'Selenium',
        'Zego Cloud',
        'Chrome Extensions',
        'Figma',
      ],
    },
  ],
  currentlyLearning:
    'Genkit, Gemini AI Flows, TensorFlow, PyTorch (VGG16 & Xception), Stripe Billing, and Python Automation.',
};
