export type ExplorationStatus = 'Active Tinkering' | 'Deeply Curious' | 'Foundational' | 'On Radar' | 'Dipping Toes';

export interface TechDomain {
  id: string;
  name: string;
  category: string;
  status: ExplorationStatus;
  excitementLevel: number; // 1-5
  summary: string;
  whyInterested: string;
  currentMilestone: string;
  toolsAndTopics: string[];
  resources: string[];
}

export type ProjectStage = 'Active Build' | 'Experiment' | 'Concept' | 'Shipped';

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  stage: ProjectStage;
  category: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  highlights: string[];
  featured?: boolean;
}

export type NoteStatus = 'Seedling' | 'Budding' | 'Evergreen';

export interface Note {
  id: string;
  title: string;
  slug: string;
  date: string;
  readTime: string;
  status: NoteStatus;
  category: string;
  excerpt: string;
  content: string;
  tags: string[];
}

export interface UserProfile {
  name: string;
  nickname: string;
  role: string;
  college: string;
  degree: string;
  batch: string;
  location: string;
  statusTag: string;
  email: string;
  github: string;
  linkedin: string;
  twitter: string;
  bioShort: string;
  manifesto: string[];
  currentlyReading: {
    title: string;
    author: string;
    note: string;
  };
  nowFocus: {
    coding: string[];
    exploring: string[];
    campusLife: string;
    weeklyGoal: string;
  };
}
