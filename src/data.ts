import { UserProfile, TechDomain, Project, Note } from './types';

export const initialProfile: UserProfile = {
  name: 'Amal Krishna',
  nickname: 'amal',
  role: 'B.Tech CSE Student & Tech Explorer',
  college: 'St. Thomas College of Engineering and Technology, Kannur',
  degree: 'B.Tech Computer Science & Engineering',
  batch: 'Batch of 2025–2029',
  location: 'Kannur, Kerala, India',
  statusTag: 'Exploring tech disciplines · Semester 1',
  email: 'contact.bassboost.yt@gmail.com',
  github: 'https://github.com',
  linkedin: 'https://linkedin.com',
  twitter: 'https://x.com',
  bioShort: 'First-year computer science undergrad at St. Thomas Kannur. Treating B.Tech not as a fixed destination, but as a four-year launchpad to experiment, break things, build real software, and find my true obsession in tech.',
  manifesto: [
    'B.Tech is a sandbox, not a syllabus checklist. The real learning happens outside classroom walls.',
    'Build things in public. Even small CLI scripts and buggy prototypes teach 10x more than passive tutorials.',
    'Depth follows breadth. I am actively testing different domains (web, AI, low-level systems, cloud) to find what truly excites me.',
    'Focus on craftsmanship over complexity. Clean code, minimal aesthetics, and deliberate problem-solving.'
  ],
  currentlyReading: {
    title: 'The Pragmatic Programmer',
    author: 'David Thomas & Andrew Hunt',
    note: 'Learning the mindset of pragmatic craft and debugging early in my engineering journey.'
  },
  nowFocus: {
    coding: ['C Programming fundamentals', 'TypeScript & React', 'Linux Shell & Git'],
    exploring: ['How LLMs work under the hood', 'Modern Web Architecture', 'Computer Architecture & memory'],
    campusLife: 'Settling into STM Kannur campus life, lab sessions, and building an informal peer hack circle.',
    weeklyGoal: 'Ship 1 mini tool each weekend and publish raw learning notes to my digital garden.'
  }
};

export const initialDomains: TechDomain[] = [
  {
    id: 'web-engineering',
    name: 'Modern Web & Full-Stack Systems',
    category: 'Application Engineering',
    status: 'Active Tinkering',
    excitementLevel: 5,
    summary: 'Building ultra-fast, responsive web interfaces and distributed backend APIs.',
    whyInterested: 'Web is the fastest distribution channel on earth. You write code, hit deploy, and anyone worldwide with a URL can use what you made.',
    currentMilestone: 'Mastering React 19, TypeScript strict mode, Tailwind design systems, and building REST/GraphQL endpoints.',
    toolsAndTopics: ['TypeScript', 'React', 'Tailwind CSS', 'Node.js', 'Next.js / Vite', 'PostgreSQL / Supabase'],
    resources: ['Full Stack Open (University of Helsinki)', 'Frontend Masters', 'Josh Comeau CSS/React articles']
  },
  {
    id: 'ai-llms',
    name: 'AI, LLMs & Intelligent Agents',
    category: 'Artificial Intelligence',
    status: 'Deeply Curious',
    excitementLevel: 5,
    summary: 'Understanding foundation models, local inference, embeddings, and building agentic workflows.',
    whyInterested: 'Software engineering is undergoing a generational shift. Learning how to build AI-augmented systems and understand the underlying math is essential.',
    currentMilestone: 'Experimenting with Gemini API, Ollama on local machine, vector embeddings, and LangChain/LlamaIndex paradigms.',
    toolsAndTopics: ['Google GenAI SDK', 'Python', 'PyTorch basics', 'Vector DBs', 'Ollama / Local LLMs', 'Prompt Engineering'],
    resources: ['Andrej Karpathy Neural Networks Zero to Hero', 'Fast.ai Practical Deep Learning', 'DeepLearning.AI short courses']
  },
  {
    id: 'low-level-systems',
    name: 'Low-Level Systems, C & Operating Systems',
    category: 'Computer Science Core',
    status: 'Foundational',
    excitementLevel: 4,
    summary: 'Understanding how hardware actually executes instructions, memory allocation, pointers, and kernel syscalls.',
    whyInterested: 'As a CSE student at STM Kannur, this forms the bedrock. If you understand memory and OS primitives, high-level abstraction becomes intuitive.',
    currentMilestone: 'Mastering pointers, memory layouts (stack vs heap), structs, and writing custom data structures in C.',
    toolsAndTopics: ['C (C11/C17)', 'GDB Debugger', 'Valgrind', 'Makefiles', 'Linux Syscalls', 'Rust (Next on list)'],
    resources: ['CS50x Harvard', 'Beej’s Guide to C Programming', 'Operating Systems: Three Easy Pieces']
  },
  {
    id: 'cloud-devops',
    name: 'Cloud, Containers & DevOps Tooling',
    category: 'Infrastructure',
    status: 'Dipping Toes',
    excitementLevel: 4,
    summary: 'Automating builds, Docker containerization, CI/CD pipelines, and cloud deployment.',
    whyInterested: 'Writing code on localhost is only step one; shipping it reliably to production with zero downtime is what makes software resilient.',
    currentMilestone: 'Containerizing Node.js/Python apps with Docker, understanding reverse proxies (Nginx), and GitHub Actions.',
    toolsAndTopics: ['Docker', 'GitHub Actions', 'Linux Server admin', 'Cloud Run / AWS Free Tier', 'Nginx', 'Vercel'],
    resources: ['Docker Mastery by Bret Fisher', 'DevOps Roadmap by roadmap.sh', 'TechWorld with Nana']
  },
  {
    id: 'ui-ux-craft',
    name: 'UI/UX Design & Aesthetic Product Craft',
    category: 'Product & Design',
    status: 'Active Tinkering',
    excitementLevel: 5,
    summary: 'Crafting minimalist, high-contrast, distraction-free user interfaces and micro-interactions.',
    whyInterested: 'Most tech websites are cluttered and clunky. Great engineering combined with tasteful design is a superpower for an indie builder.',
    currentMilestone: 'Studying typography scales, optical spacing, dark mode color science, and fluid motion transitions.',
    toolsAndTopics: ['Figma', 'Tailwind CSS', 'Framer Motion / Motion', 'Design Systems', 'Micro-copywriting'],
    resources: ['Refactoring UI', 'Laws of UX', 'Dieter Rams Ten Principles of Good Design']
  },
  {
    id: 'cybersecurity',
    name: 'Computer Networks & Security Basics',
    category: 'Infrastructure & Security',
    status: 'On Radar',
    excitementLevel: 3,
    summary: 'Exploring network protocols (TCP/IP, HTTP/3), cryptography primitives, and application security.',
    whyInterested: 'Understanding how data travels across wires and how to protect systems against common vulnerabilities.',
    currentMilestone: 'Packet inspection with Wireshark, learning HTTP headers, and playing beginner CTF challenges.',
    toolsAndTopics: ['Wireshark', 'Burp Suite (Basics)', 'Nmap', 'Cryptography concepts', 'OWASP Top 10'],
    resources: ['OverTheWire Bandit wargame', 'NetworkChuck tutorials', 'Professor Messer Security+']
  }
];

export const initialProjects: Project[] = [
  {
    id: 'launchpad-site',
    title: 'Personal Digital Garden & Launchpad',
    tagline: 'Minimalist personal website built with React 19, Tailwind v4, and dynamic launchpad features.',
    description: 'Designed from scratch with an anti-slop, clean editorial layout to document my 4-year journey at St. Thomas Kannur. Includes an interactive Tech Radar, live profile editor, and learning journal.',
    stage: 'Shipped',
    category: 'Web & Design',
    techStack: ['React 19', 'TypeScript', 'Tailwind CSS', 'Motion'],
    githubUrl: 'https://github.com',
    liveUrl: '#',
    highlights: [
      'Zero-clutter high-contrast minimalist typography',
      'Interactive Tech Radar to visually track field explorations',
      'In-browser configuration manager with local persistence and JSON export',
      'Integrated digital garden for micro-notes and college reflections'
    ],
    featured: true
  },
  {
    id: 'c-memory-cli',
    title: 'CLI Memory Inspector & Task Engine',
    tagline: 'A lightweight C terminal tool to practice pointer arithmetic and dynamic structs.',
    description: 'Built during first semester CSE lab exploration to step outside standard textbook problems. Manages dynamic task lists with custom malloc/free memory tracking to detect leaks.',
    stage: 'Active Build',
    category: 'Systems & C',
    techStack: ['C', 'Makefile', 'Valgrind', 'Linux GCC'],
    githubUrl: 'https://github.com',
    highlights: [
      'Custom dynamic array allocation and linked list implementations',
      'Zero memory leaks verified using Valgrind on Linux',
      'Fast keyboard-driven terminal interactive interface'
    ],
    featured: true
  },
  {
    id: 'stm-campus-hub',
    title: 'STM Companion Utility (Concept)',
    tagline: 'A minimal, fast timetable & lab checklist companion designed for St. Thomas Kannur students.',
    description: 'An experimental offline-first web widget to quickly check daily lecture schedules, KTU syllabus tracking, and lab assignment deadlines without bloated college portals.',
    stage: 'Experiment',
    category: 'Student Utility',
    techStack: ['TypeScript', 'React', 'Local Storage', 'PWA'],
    githubUrl: 'https://github.com',
    highlights: [
      'Instant load under 100ms with zero ads or tracking',
      'Custom timetable schedule for CSE Semester 1',
      'Clean print/export mode for offline KTU exam revision'
    ],
    featured: true
  },
  {
    id: 'gemini-tutor-cli',
    title: 'Terminal AI Concept Explainer',
    tagline: 'A lightweight CLI bridge that explains complex CS concepts in 3 simple bullet points.',
    description: 'A tool built using the Gemini API to ask quick questions like "How does stack memory differ from heap?" with zero distractions while coding in the terminal.',
    stage: 'Concept',
    category: 'AI / Tooling',
    techStack: ['Node.js', 'TypeScript', 'Google GenAI SDK'],
    githubUrl: 'https://github.com',
    highlights: [
      'Concise Socratic learning mode for CS topics',
      'Direct markdown rendering inside the terminal window'
    ]
  }
];

export const initialNotes: Note[] = [
  {
    id: 'btech-launchpad-mindset',
    title: 'Why I View B.Tech CSE as a Launchpad, Not Just a Degree',
    slug: 'btech-launchpad-mindset',
    date: 'Aug 2025',
    readTime: '3 min read',
    status: 'Evergreen',
    category: 'Philosophy & College',
    excerpt: 'Joining St. Thomas College of Engineering, Kannur is day one of an exploratory expedition. Here is the mindset I am holding onto for the next 4 years.',
    content: `When people enter B.Tech CSE, there is often an urge to pick a narrow niche immediately or blindly follow the semester syllabus until campus placements arrive.

I see it differently. Computer Science is vast—spanning distributed systems, intelligent models, low-level compilers, aesthetic human-computer interfaces, and network infrastructure.

My strategy for B.Tech is straightforward:
1. **Semester 1 & 2 (Broad Exploration)**: Dabble across 4-5 major disciplines. Build tiny, throwaway projects in C, Web, Python, and Linux.
2. **Learn by Building**: Theory in college makes 10x more sense once you have struggled with a real segmentation fault or a broken API call.
3. **Document the Journey**: Keep this digital garden updated so I can track my growth from day 1 at STM Kannur to graduation.
4. **Community**: Find classmates and seniors who love building cool things after college hours.`,
    tags: ['Mindset', 'BTech CSE', 'STM Kannur', 'Exploration']
  },
  {
    id: 'first-steps-in-c',
    title: 'What Pointers in C Taught Me About Computer Reality',
    slug: 'first-steps-in-c',
    date: 'Aug 2025',
    readTime: '4 min read',
    status: 'Budding',
    category: 'Systems & Code',
    excerpt: 'Stepping away from Python/JavaScript abstractions into manual memory management in C. Why it is the best thing for a beginner.',
    content: `High-level languages spoil us with automatic garbage collection, dynamic arrays, and opaque memory.

When our first-year CSE coursework introduced C, pointers felt intimidating. But once I drew memory addresses on physical paper (the stack moving down, the heap growing up, the dereference operator \`*\` fetching the value at a memory mailbox), a lightbulb went off.

Key takeaways so far:
- A pointer is just an integer that holds a memory address.
- Every \`malloc()\` requires a disciplined \`free()\`—or you leak memory.
- Segmentation faults are not your enemy; they are the operating system saving you from corrupting another process's data.

Writing C forces you to respect the CPU and RAM. Highly recommend every first-year student to write at least 500 lines of pure C before touching complex frameworks.`,
    tags: ['C Programming', 'Memory', 'CS Fundamentals']
  },
  {
    id: 'minimalist-aesthetic-web',
    title: 'Building an Anti-Slop Personal Website in 2025',
    slug: 'minimalist-aesthetic-web',
    date: 'Aug 2025',
    readTime: '2 min read',
    status: 'Seedling',
    category: 'Design & Craft',
    excerpt: 'Why modern developer portfolios have become noisy, and how to build a clean, readable personal corner on the internet.',
    content: `Modern tech websites are often crowded with floating 3D spheres, distracting neon gradients, and cookie banners before you can even read a single sentence.

For my personal launchpad site, I chose:
- Crisp typography (Instrument Serif paired with Plus Jakarta Sans & JetBrains Mono)
- Intentional whitespace and high-contrast readable neutrals
- Functional interactive components: an exploration radar and a live profile customizer
- Lightning-fast load times with zero fluff

Your website is your digital home. Make it calm, fast, and unmistakably yours.`,
    tags: ['Web Design', 'Minimalism', 'Typography']
  }
];
