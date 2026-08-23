import { UserProfile, TechDomain, Project, Note } from './types';

export const initialProfile: UserProfile = {
  name: 'Anmol Nambiar',
  nickname: 'anmol',
  role: 'B.Tech CSE Student | Cybersecurity & Innovation Enthusiast',
  college: 'St. Thomas College of Engineering and Technology, Kannur',
  degree: 'B.Tech Computer Science & Engineering',
  batch: 'Batch of 2026–2030',
  location: 'Kannur, Kerala, India',
  statusTag: 'Cybersecurity & CTF · Semester 1',
  email: '3donlinestudios@gmail.com',
  github: 'https://github.com/anmol-123456789',
  linkedin: 'https://linkedin.com/in/anmol-nambiar-4188b53a2',
  twitter: 'https://x.com/yourhandle',
  bioShort: 'First-year Computer Science student at St. Thomas College, Kannur. National finalist at MOE & AICTE Student Innovation Marathon. Rajya Puraskar scout awardee. Passionate about cybersecurity, CTFs, and building impactful tech solutions.',
  manifesto: [
    'B.Tech is a sandbox, not a syllabus checklist. Real learning happens outside the classroom.',
    'Build things in public. Every project teaches 10x more than passive tutorials.',
    'Cybersecurity is about understanding systems deeply—not just attacking them.',
    'Craftsmanship over complexity: clean code, deliberate design, continuous improvement.'
  ],
  currentlyReading: {
    title: 'The Web Application Hacker\'s Handbook',
    author: 'Dafydd Stuttard & Marcus Pinto',
    note: 'Building a strong foundation in web security and common vulnerabilities.'
  },
  nowFocus: {
    coding: ['C Programming fundamentals', 'TypeScript & React', 'Linux & Shell scripting'],
    exploring: ['Web application security', 'CTF challenge patterns', 'Cryptography basics'],
    campusLife: 'Getting involved in STM Kannur tech community and building a peer learning group.',
    weeklyGoal: 'Solve CTF challenges and document learnings in my digital garden.'
  }
};

export const initialDomains: TechDomain[] = [
  {
    id: 'cybersecurity',
    name: 'Cybersecurity & Ethical Hacking',
    category: 'Security',
    status: 'Active Tinkering',
    excitementLevel: 5,
    summary: 'Exploring web security, cryptography, and penetration testing methodologies.',
    whyInterested: 'Understanding how systems break is the best way to learn how to build them securely.',
    currentMilestone: 'Mastering OWASP Top 10, solving CTF challenges, and learning network security.',
    toolsAndTopics: ['Wireshark', 'Burp Suite', 'Nmap', 'Cryptography', 'OWASP Top 10'],
    resources: ['OverTheWire Bandit', 'PortSwigger Web Security Academy', 'HackTheBox']
  },
  {
    id: 'web-engineering',
    name: 'Modern Web & Full-Stack Development',
    category: 'Application Engineering',
    status: 'Active Tinkering',
    excitementLevel: 4,
    summary: 'Building fast, responsive web interfaces and backend APIs.',
    whyInterested: 'Web development is the fastest way to ship software to the world.',
    currentMilestone: 'Building with React 19, TypeScript, Tailwind CSS, and Node.js.',
    toolsAndTopics: ['TypeScript', 'React', 'Tailwind CSS', 'Node.js', 'Vite'],
    resources: ['Full Stack Open', 'Frontend Masters', 'React Documentation']
  },
  {
    id: 'low-level-systems',
    name: 'Low-Level Systems & C Programming',
    category: 'Computer Science Core',
    status: 'Foundational',
    excitementLevel: 4,
    summary: 'Understanding memory management, pointers, and operating system fundamentals.',
    whyInterested: 'Strong fundamentals in C and systems programming build better engineers.',
    currentMilestone: 'Mastering pointers, dynamic memory allocation, and data structures in C.',
    toolsAndTopics: ['C (C11/C17)', 'GDB Debugger', 'Valgrind', 'Linux Syscalls'],
    resources: ['CS50x', 'Beej\'s Guide to C', 'Operating Systems: Three Easy Pieces']
  },
  {
    id: 'ai-llms',
    name: 'AI, LLMs & Intelligent Agents',
    category: 'Artificial Intelligence',
    status: 'Curious',
    excitementLevel: 3,
    summary: 'Understanding foundation models and building AI-augmented tools.',
    whyInterested: 'AI is transforming software engineering—knowing how to leverage it is essential.',
    currentMilestone: 'Experimenting with Gemini API, Python, and prompt engineering.',
    toolsAndTopics: ['Google GenAI SDK', 'Python', 'Ollama', 'Prompt Engineering'],
    resources: ['Fast.ai', 'DeepLearning.AI', 'Andrej Karpathy\'s lectures']
  }
];

export const initialProjects: Project[] = [
  {
    id: 'moae-aicte-pitch',
    title: 'MOE & AICTE Student Innovation Marathon',
    tagline: 'National Finalist – Pitched innovative tech solution at national level',
    description: 'Selected as a national finalist in the Ministry of Education & AICTE Student Innovation Marathon. Competed against thousands of teams and presented a tech-driven solution to a panel of industry experts.',
    stage: 'Shipped',
    category: 'Innovation & Pitching',
    techStack: ['Problem Solving', 'Prototyping', 'Presentation'],
    liveUrl: '#',
    highlights: [
      'Top finalist among thousands of teams nationally',
      'Presented to industry experts and academic leaders',
      'Developed proof-of-concept for an innovative solution'
    ],
    featured: true
  },
  {
    id: 'inctf-cybersecurity',
    title: 'InCTF Cybersecurity Challenge',
    tagline: 'India\'s premier Capture The Flag competition participant',
    description: 'Actively participated in InCTF, India\'s leading cybersecurity competition. Solved challenges across web security, cryptography, and binary exploitation.',
    stage: 'Active Build',
    category: 'Cybersecurity',
    techStack: ['Web Security', 'Cryptography', 'Binary Exploitation'],
    githubUrl: 'https://github.com/anmol-123456789',
    highlights: [
      'Solved multiple web security and cryptography challenges',
      'Learned practical vulnerability assessment and exploitation',
      'Collaborated effectively in a competitive team environment'
    ],
    featured: true
  },
  {
    id: 'rajya-puraskar',
    title: 'Rajya Puraskar Scout Award',
    tagline: 'Highest scouting honor at the state level – Kerala',
    description: 'Awarded the Rajya Puraskar, the highest scouting award in Kerala. Recognized for exceptional leadership, community service, and dedication to scouting values over 10+ years.',
    stage: 'Shipped',
    category: 'Leadership & Service',
    techStack: ['Leadership', 'Community Service', 'Teamwork'],
    highlights: [
      'Rigorous training and service requirements completed',
      'Led community service projects and youth development activities',
      'Developed strong organizational and mentoring skills'
    ],
    featured: true
  },
  {
    id: 'district-bala-puraskaram',
    title: 'District Bala Puraskaram',
    tagline: 'District-level youth award for excellence',
    description: 'Received the District Bala Puraskaram, a prestigious youth award recognizing achievement and contribution at the district level.',
    stage: 'Shipped',
    category: 'Achievement',
    techStack: ['Excellence', 'Recognition', 'Youth Development'],
    highlights: [
      'Recognized for exceptional achievement in youth activities',
      'Showcased consistent performance and dedication'
    ],
    featured: false
  },
  {
    id: 'launchpad-site',
    title: 'Personal Digital Garden & Launchpad',
    tagline: 'React + TypeScript portfolio built from scratch',
    description: 'A minimalist, high-contrast personal website to document my B.Tech journey at St. Thomas Kannur. Features a Tech Radar, project showcase, and digital garden for learning notes.',
    stage: 'Shipped',
    category: 'Web & Design',
    techStack: ['React 19', 'TypeScript', 'Tailwind CSS', 'Vite'],
    githubUrl: 'https://github.com/anmol-123456789/Personal-website',
    liveUrl: 'https://personal-website-anmol-b632.vercel.app/',
    highlights: [
      'Zero-clutter, high-contrast minimalist typography',
      'Interactive Tech Radar to track learning domains',
      'Profile customizer with local storage persistence',
      'Integrated digital garden for micro-notes and reflections'
    ],
    featured: true
  }
];

export const initialNotes: Note[] = [
  {
    id: 'btech-launchpad-mindset',
    title: 'My B.Tech Journey: More Than Just a Degree',
    slug: 'btech-launchpad-mindset',
    date: 'Aug 2026',
    readTime: '3 min read',
    status: 'Evergreen',
    category: 'College & Growth',
    excerpt: 'Starting at St. Thomas College, Kannur. My approach to making the most of my 4-year engineering journey.',
    content: `I recently joined the Computer Science department at St. Thomas College of Engineering and Technology, Kannur.

My goals for the first year:
1. Build a strong foundation in C programming, data structures, and algorithms
2. Dive deep into cybersecurity through CTF competitions
3. Explore AI and web development to understand where my true interest lies
4. Document everything I learn in my digital garden
5. Compete in more national-level innovation challenges

The MOE & AICTE finalist experience showed me that with the right mindset and consistent effort, I can compete at the national level. Now it's about building the skills to back it up.`,
    tags: ['BTech CSE', 'STM Kannur', 'Mindset']
  },
  {
    id: 'what-i-learned-from-inctf',
    title: 'What InCTF Taught Me About Cybersecurity',
    slug: 'what-i-learned-from-inctf',
    date: 'Aug 2026',
    readTime: '4 min read',
    status: 'Budding',
    category: 'Cybersecurity',
    excerpt: 'Participating in India\'s biggest CTF competition—what I learned and why I\'ll keep going.',
    content: `InCTF is India's premier Capture The Flag competition. Participating in it was an eye-opening experience.

Key takeaways from my first CTF:
- Web application vulnerabilities are everywhere—understanding them is crucial
- Cryptography challenges require deep math, but they're fascinating
- Binary exploitation teaches you how systems work at the lowest level
- Teamwork makes complex challenges solvable

Why I'll keep doing CTFs:
- They're the best practical way to learn security
- They teach you to think like an attacker, which makes you a better defender
- They connect you with an amazing community

I plan to keep participating and eventually become a top-tier cybersecurity professional.`,
    tags: ['Cybersecurity', 'CTF', 'InCTF']
  },
  {
    id: 'rajya-puraskar-lessons',
    title: '10 Years of Scouting: Leadership Lessons That Last',
    slug: 'rajya-puraskar-lessons',
    date: 'Aug 2026',
    readTime: '3 min read',
    status: 'Evergreen',
    category: 'Leadership',
    excerpt: 'Receiving the Rajya Puraskar—the highest scout award in Kerala—and what it taught me about leadership.',
    content: `Scouting has been a 10+ year journey that shaped who I am today.

Winning the Rajya Puraskar (the highest scouting honor in Kerala) was a milestone, but the real value is in what I learned along the way:

1. **Leadership is about service**: A true leader serves the team first.
2. **Discipline is freedom**: Consistent effort over years beats short bursts of intensity.
3. **Community matters**: Great things are built by people, not individuals.
4. **Resilience**: Some challenges take months of effort—but they're worth it.

These lessons apply directly to engineering: building software, working in teams, and solving complex problems.`,
    tags: ['Leadership', 'Scouting', 'Rajya Puraskar']
  },
  {
    id: 'minimalist-aesthetic-web',
    title: 'Building a Minimalist Personal Website in 2026',
    slug: 'minimalist-aesthetic-web',
    date: 'Aug 2026',
    readTime: '2 min read',
    status: 'Seedling',
    category: 'Web Design',
    excerpt: 'Why I built my portfolio with a clean, minimal aesthetic—and why you should too.',
    content: `Most developer portfolios are full of distracting animations, floating elements, and loud gradients. I chose a different approach.

My design principles:
- **Crisp typography**: Clean, readable fonts that scale well
- **Intentional whitespace**: Let content breathe
- **High contrast**: Dark mode that's actually readable
- **Functional interactivity**: Features that help, not distract

Your website is your digital home on the internet. Make it calm, fast, and unmistakably yours.`,
    tags: ['Web Design', 'Minimalism', 'Typography']
  }
];
