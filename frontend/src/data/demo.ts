export type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  matchScore: number;
  posted: string;
  requiredSkills: string[];
  matchedSkills: string[];
  missingSkills: string[];
};

export type Application = {
  id: string;
  jobTitle: string;
  company: string;
  status: 'applied' | 'shortlisted' | 'interview' | 'offered' | 'rejected';
  appliedOn: string;
  updatedOn: string;
};

export type Milestone = {
  id: string;
  stage: string;
  title: string;
  description: string;
  targetDate: string;
  progress: number;
  done: boolean;
};

export const DEMO_NOTICE =
  'Demonstration data — connect the FastAPI backend to see your live data.';

export const profileSummary = {
  name: 'Aarav Sharma',
  role: 'B.Tech Computer Science · Class of 2026',
  college: 'Netaji Subhas Institute of Technology',
  profileCompletion: 78,
  readiness: 72,
  resumeStatus: 'Analyzed 2 days ago',
  skillAlignment: 74,
};

export const recommendedJobs: Job[] = [
  {
    id: 'j1',
    title: 'Frontend Engineer (Early Career)',
    company: 'Nimbus Labs',
    location: 'Bengaluru · Hybrid',
    type: 'Full-time',
    salary: '₹9–14 LPA',
    matchScore: 91,
    posted: '3 days ago',
    requiredSkills: ['React', 'TypeScript', 'CSS', 'REST APIs', 'Testing'],
    matchedSkills: ['React', 'TypeScript', 'CSS'],
    missingSkills: ['Testing'],
  },
  {
    id: 'j2',
    title: 'Software Engineer — Platform',
    company: 'Corewave Systems',
    location: 'Hyderabad · On-site',
    type: 'Full-time',
    salary: '₹10–16 LPA',
    matchScore: 84,
    posted: '1 week ago',
    requiredSkills: ['Python', 'SQL', 'Data Structures', 'System Design'],
    matchedSkills: ['Python', 'SQL', 'Data Structures'],
    missingSkills: ['System Design'],
  },
  {
    id: 'j3',
    title: 'Data Analyst (Campus Program)',
    company: 'Fintrail Analytics',
    location: 'Pune · Hybrid',
    type: 'Full-time',
    salary: '₹7–10 LPA',
    matchScore: 77,
    posted: '5 days ago',
    requiredSkills: ['SQL', 'Python', 'Statistics', 'Tableau'],
    matchedSkills: ['SQL', 'Python'],
    missingSkills: ['Statistics', 'Tableau'],
  },
  {
    id: 'j4',
    title: 'Backend Engineer Intern',
    company: 'Arcstack',
    location: 'Remote',
    type: 'Internship',
    salary: '₹40k/mo',
    matchScore: 72,
    posted: '2 weeks ago',
    requiredSkills: ['Node.js', 'PostgreSQL', 'Git', 'Docker'],
    matchedSkills: ['Node.js', 'Git'],
    missingSkills: ['Docker', 'PostgreSQL'],
  },
  {
    id: 'j5',
    title: 'UI Engineer — Design Systems',
    company: 'Lumen Studio',
    location: 'Mumbai · Hybrid',
    type: 'Full-time',
    salary: '₹8–12 LPA',
    matchScore: 68,
    posted: '4 days ago',
    requiredSkills: ['React', 'Figma', 'Tailwind', 'Accessibility'],
    matchedSkills: ['React', 'Tailwind'],
    missingSkills: ['Figma', 'Accessibility'],
  },
  {
    id: 'j6',
    title: 'Graduate SDE — Cloud Services',
    company: 'Northbeam Cloud',
    location: 'Chennai · On-site',
    type: 'Full-time',
    salary: '₹9–13 LPA',
    matchScore: 64,
    posted: '1 day ago',
    requiredSkills: ['Java', 'AWS', 'Linux', 'Networking'],
    matchedSkills: ['Java', 'Linux'],
    missingSkills: ['AWS', 'Networking'],
  },
];

export const allSkills = [
  { name: 'React', level: 88, category: 'Frontend' },
  { name: 'TypeScript', level: 76, category: 'Frontend' },
  { name: 'Python', level: 82, category: 'Backend' },
  { name: 'SQL', level: 70, category: 'Data' },
  { name: 'Data Structures', level: 74, category: 'Core CS' },
  { name: 'Node.js', level: 62, category: 'Backend' },
  { name: 'Git & Collaboration', level: 80, category: 'Tools' },
  { name: 'Tailwind CSS', level: 85, category: 'Frontend' },
];

export const skillGaps = [
  { name: 'System Design', current: 30, target: 70, priority: 'high' as const, reason: 'Required by 64% of roles matching your profile' },
  { name: 'Testing (Jest / RTL)', current: 22, target: 60, priority: 'high' as const, reason: 'Top gap for frontend positions' },
  { name: 'Statistics', current: 38, target: 65, priority: 'medium' as const, reason: 'Needed for data-oriented roles' },
  { name: 'Docker', current: 34, target: 60, priority: 'medium' as const, reason: 'Common in platform & intern roles' },
  { name: 'Accessibility', current: 45, target: 65, priority: 'low' as const, reason: 'Differentiator for UI engineering roles' },
];

export const milestones: Milestone[] = [
  {
    id: 'm1',
    stage: 'Stage 1 · Foundations',
    title: 'Strengthen CS fundamentals',
    description: 'Revise data structures, complete 40 targeted practice problems, cover operating-system basics.',
    targetDate: 'Jan 15',
    progress: 100,
    done: true,
  },
  {
    id: 'm2',
    stage: 'Stage 2 · Skill Depth',
    title: 'System design foundations',
    description: 'Work through core system-design concepts and complete two guided design case studies.',
    targetDate: 'Feb 20',
    progress: 55,
    done: false,
  },
  {
    id: 'm3',
    stage: 'Stage 2 · Skill Depth',
    title: 'Testing & tooling for web',
    description: 'Add Jest and React Testing Library to your capstone project; learn Docker basics.',
    targetDate: 'Mar 12',
    progress: 20,
    done: false,
  },
  {
    id: 'm4',
    stage: 'Stage 3 · Placement Ready',
    title: 'Interview sprint',
    description: 'Ten mock interviews, refine STAR stories, polish resume for the placement season.',
    targetDate: 'Apr 08',
    progress: 0,
    done: false,
  },
];

export const applications: Application[] = [
  { id: 'a1', jobTitle: 'Frontend Engineer (Early Career)', company: 'Nimbus Labs', status: 'interview', appliedOn: 'Nov 18', updatedOn: '2 days ago' },
  { id: 'a2', jobTitle: 'Software Engineer — Platform', company: 'Corewave Systems', status: 'shortlisted', appliedOn: 'Nov 25', updatedOn: '4 days ago' },
  { id: 'a3', jobTitle: 'Graduate SDE — Cloud Services', company: 'Northbeam Cloud', status: 'applied', appliedOn: 'Dec 02', updatedOn: '1 day ago' },
  { id: 'a4', jobTitle: 'Data Analyst (Campus Program)', company: 'Fintrail Analytics', status: 'applied', appliedOn: 'Dec 04', updatedOn: '1 day ago' },
  { id: 'a5', jobTitle: 'Backend Engineer Intern', company: 'Arcstack', status: 'offered', appliedOn: 'Oct 30', updatedOn: '1 week ago' },
  { id: 'a6', jobTitle: 'Junior Full-Stack Developer', company: 'Zephyr Digital', status: 'rejected', appliedOn: 'Oct 12', updatedOn: '3 weeks ago' },
];

export const resumeInsights = {
  fileName: 'aarav_sharma_resume_v3.pdf',
  analyzedAt: 'Analyzed 2 days ago',
  overallScore: 74,
  extractedSkills: ['React', 'TypeScript', 'Python', 'SQL', 'Node.js', 'Git', 'Tailwind CSS', 'REST APIs'],
  strengths: [
    { title: 'Strong project framing', detail: 'Two projects describe impact and outcomes clearly, not just tech stacks.' },
    { title: 'Clean, scannable layout', detail: 'Consistent formatting and a readable single-page structure.' },
    { title: 'Relevant keyword coverage', detail: 'Core frontend keywords align well with target roles.' },
  ],
  improvements: [
    { title: 'Quantify achievements', detail: 'Add measurable results to the capstone and internship bullets.' },
    { title: 'Add a testing mention', detail: 'Testing experience is expected in most frontend job descriptions.' },
    { title: 'Trim the coursework block', detail: 'Coursework adds length without new signal for recruiters.' },
  ],
};

export const interviewCategories = [
  { id: 'c1', name: 'Data Structures & Algorithms', questions: 42, readiness: 68, description: 'Arrays, trees, graphs, dynamic programming.' },
  { id: 'c2', name: 'Frontend & React', questions: 30, readiness: 82, description: 'Hooks, rendering, state management, performance.' },
  { id: 'c3', name: 'System Design Basics', questions: 18, readiness: 41, description: 'Load balancing, caching, API design, scaling.' },
  { id: 'c4', name: 'Behavioral (STAR)', questions: 24, readiness: 74, description: 'Ownership, conflict, leadership, failures.' },
  { id: 'c5', name: 'SQL & Databases', questions: 20, readiness: 63, description: 'Joins, indexing, transactions, modeling.' },
  { id: 'c6', name: 'HR & Culture Fit', questions: 16, readiness: 79, description: 'Motivation, goals, company research.' },
];

export const practiceQuestions = {
  'c1': [
    'Given an array of integers, return indices of two numbers that add up to a target. Walk through your approach and complexity.',
    'How would you detect a cycle in a directed graph? Compare two different approaches.',
  ],
  'c2': [
    'Explain when a React component re-renders and how you would prevent unnecessary renders.',
    'How do you decide between local component state and a global store?',
  ],
  'c3': [
    'Design a URL shortener. Start with the API, then discuss storage and scaling.',
    'How would you add caching to a slow read-heavy API? What could go wrong?',
  ],
  'c4': [
    'Tell me about a time you disagreed with a teammate. How did you resolve it?',
    'Describe a project that slipped. What did you change afterwards?',
  ],
  'c5': [
    'You have a query joining three large tables that is slow. How do you approach optimizing it?',
    'Explain the difference between INNER JOIN and LEFT JOIN with an example.',
  ],
  'c6': [
    'Why do you want to start your career here specifically?',
    'Where do you see your skills in two years, and how does this role fit?',
  ],
};
