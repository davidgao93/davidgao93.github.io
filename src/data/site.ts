/**
 * Site content.
 *
 * Experience, skills, education, certifications and contact details come straight from
 * resume/resume.json, the same file that builds the PDF/DOCX resume. Edit them there, then run
 * `python resume/build.py`. Everything below is website-only content (case studies, stats, quotes).
 */
import resumeJson from '../../resume/resume.json';

export interface ResumeRole {
  title: string;
  start: string;
  end: string;
  bullets: string[];
}

export interface ResumeJob {
  company: string;
  location: string;
  roles: ResumeRole[];
}

export interface Resume {
  basics: {
    name: string;
    headline: string;
    location: string;
    email: string;
    phone: string;
    links: {label: string; url: string}[];
    summary: string;
  };
  skills: {group: string; items: string}[];
  experience: ResumeJob[];
  education: {school: string; degree: string; location: string; date: string}[];
  certifications: string[];
}

export const resume = resumeJson as Resume;

export const SITE_URL = 'https://www.david-gao.com';

export const sections = [
  {id: 'work', label: 'Work'},
  {id: 'impact', label: 'Impact'},
  {id: 'experience', label: 'Experience'},
  {id: 'skills', label: 'Skills'},
  {id: 'about', label: 'About'},
  {id: 'contact', label: 'Contact'},
] as const;

export const resumeFiles = [
  {label: 'PDF', href: '/DG_Resume_2026.pdf', note: 'For people'},
  {label: 'Word', href: '/DG_Resume_2026.docx', note: 'For application forms'},
  {label: 'Markdown', href: '/DG_Resume_2026.md', note: 'For AI agents'},
  {label: 'JSON', href: '/resume.json', note: 'Structured data'},
];

export const socials = {
  github: 'https://github.com/davidgao93',
  linkedin: 'https://www.linkedin.com/in/david-gao1993/',
};

export const hero = {
  eyebrow: 'Senior Curriculum Developer · Strategy',
  titleLead: 'I build the training,',
  titleAccent: 'and the systems that run it.',
  intro:
    'Hands-on courses and certifications on AWS, Kubernetes and the Strategy platform, plus the Python tooling that provisions the labs, grades the exams and coaches every candidate with AI.',
  status: 'Open to remote roles or on-site in Northern Virginia',
};

/** The four stages animated in the hero. */
export const engineStages = [
  {id: 'provision', label: 'Provision', detail: 'Lab environments on AWS'},
  {id: 'teach', label: 'Teach', detail: 'Hands-on courses'},
  {id: 'grade', label: 'Grade', detail: 'Automated over REST'},
  {id: 'coach', label: 'Coach', detail: 'GPT-4o feedback'},
] as const;

/** Illustrative lines in the same PASS/FAIL format the real graders write. */
export const engineLog = [
  {stage: 0, text: 'environment ready, candidate notified'},
  {stage: 1, text: 'module 4 of 10: create the EKS cluster'},
  {stage: 2, text: 'PASS: model published and refreshed (+10)'},
  {stage: 2, text: 'FAIL: security filter not assigned (0/6)'},
  {stage: 3, text: 'feedback report written: 3 topics to review'},
  {stage: 0, text: 'environment stopped, cleanup scheduled'},
];

export interface Stat {
  value: number;
  prefix?: string;
  suffix: string;
  label: string;
  detail: string;
}

export const stats: Stat[] = [
  {value: 1000, suffix: '+', label: 'instructor hours saved', detail: 'by grading certifications automatically'},
  {value: 99, suffix: '%', label: 'agreement with manual grading', detail: 'across 7 certification programs'},
  {value: 2, suffix: '×', label: 'retake pass rate', detail: 'after AI-written feedback reports'},
  {value: 50, prefix: '~', suffix: '', label: 'hands-on labs', detail: 'in the AWS and Kubernetes course'},
  {value: 20, suffix: '+', label: 'AI training modules', detail: 'on LLMs, prompting and Mosaic'},
  {value: 30, suffix: '+', label: 'training videos', detail: 'internal, customer and keynote'},
];

export type Visual = 'platform' | 'cloud' | 'schema' | 'feedback';

export interface Project {
  id: string;
  kicker: string;
  title: string;
  summary: string;
  visual: Visual;
  problem: string;
  built: string[];
  outcome: string;
  stack: string[];
  status?: string;
}

export const projects: Project[] = [
  {
    id: 'edu-cloud-manager',
    kicker: 'Internal platform',
    title: 'EDU Cloud Manager',
    summary:
      'The education team’s control panel for certification: it starts lab environments, grades the exams and tracks every result.',
    visual: 'platform',
    problem:
      'Certification exams were graded by hand, one environment at a time, and every lab environment had to be started, stopped and cleaned up manually.',
    built: [
      'A Flask app with a persistent job scheduler that boots each candidate’s environment, waits for it, grades it, then shuts it down and cleans up.',
      'One grader per certification program. Each inspects the candidate’s work through the platform’s REST APIs and logs every check with its points.',
      'Self-service account creation through AWS Lambda and API Gateway, triggered from inside the online course.',
      'AWS account management for the partner program: account creation, single sign-on access, budget alerts, daily cost tracking and teardown.',
      'An audit log, leaderboard and student lookup so instructors can answer questions without digging through logs.',
    ],
    outcome:
      'Thousands of exams graded a year across 7 certification programs, matching manual grading 99% of the time and saving 1,000+ instructor hours.',
    stack: ['Python', 'Flask', 'SQLAlchemy', 'APScheduler', 'PostgreSQL', 'boto3', 'AWS Lambda', 'REST APIs'],
  },
  {
    id: 'cmc-course',
    kicker: 'Course + certification',
    title: 'Deploying Strategy on AWS & Kubernetes',
    summary:
      'A hands-on course that takes partners from an empty AWS account to a running Strategy deployment on EKS, followed by a live-environment exam.',
    visual: 'cloud',
    problem:
      'Partners deploying Strategy’s customer-managed cloud needed real AWS and Kubernetes skills, which slides and videos alone couldn’t give them.',
    built: [
      '10 modules and about 50 step-by-step labs covering networking, storage, databases, EKS clusters, identity and access, Helm and Day 2 operations.',
      'Every lab explains the why next to the how, so learners can reason about a deployment instead of copying commands.',
      'Custom interactive widgets (concept refreshers, a release-support calculator, architecture diagrams) written in HTML and JavaScript and embedded in Articulate Rise.',
      'A dedicated AWS account for every learner, created, budgeted and torn down automatically.',
      'A certification that breaks each candidate’s deployment on purpose, so passing means diagnosing and fixing a live system.',
    ],
    outcome:
      'Consulting, deployment and support teams can deploy and support customer-managed environments on their own.',
    stack: ['AWS', 'Amazon EKS', 'Kubernetes', 'Helm', 'IAM Identity Center', 'Articulate Rise', 'JavaScript'],
  },
  {
    id: 'semantic-layer-cert',
    kicker: 'Certification design',
    title: 'Semantic Layer Professional',
    summary:
      'A new certification for Strategy Mosaic’s semantic layer, designed from day one to be graded automatically.',
    visual: 'schema',
    status: 'In progress',
    problem:
      'A modeling certification has to test judgment, but it also has to be fair across industries and gradable without a human checking every model.',
    built: [
      'A 100-point rubric across model design, governance and publishing.',
      'A Streamlit data generator: one seeded star schema dressed in 5 industry vocabularies (retail, financial services, life sciences, public sector, SaaS), so a single answer key grades every track.',
      'Fact tables served from BigQuery, so candidates also prove they can connect to a real warehouse.',
      'Row- and object-level security tasks that mirror how enterprises govern shared data.',
      'A grader that checks everything through REST APIs, plugged into EDU Cloud Manager.',
    ],
    outcome: 'Launching on the same automated grading platform as the existing certifications.',
    stack: ['Strategy Mosaic', 'BigQuery', 'Python', 'Streamlit', 'REST APIs', 'Data modeling'],
  },
  {
    id: 'ai-feedback',
    kicker: 'Applied AI',
    title: 'AI Feedback Reports',
    summary: 'Turns every candidate’s grading log into a personal study plan.',
    visual: 'feedback',
    problem:
      'A score tells a candidate that they failed, not why. Writing individual feedback for hundreds of candidates wasn’t realistic for instructors.',
    built: [
      'Graders write every check in a strict PASS/FAIL format with points, so the logs are machine-readable.',
      'GPT-4o turns each log into a report: what was missed, why it matters and what to study next.',
      'Reports generated for hundreds of candidates without instructor time.',
    ],
    outcome: 'Pass rates on retakes doubled.',
    stack: ['OpenAI GPT-4o', 'Prompt engineering', 'Python'],
  },
];

export const moreWork = [
  {
    title: 'Strategy AI for Business Users',
    detail: 'Free introductory course on Strategy’s AI features.',
    href: 'https://www.microstrategy.com/education/ai-for-business-users-getting-started',
  },
  {
    title: 'Strategy video tutorials',
    detail: 'Product tutorials across the Strategy platform.',
    href: 'https://community.microstrategy.com/s/tutorials?language=en_US',
  },
  {
    title: 'Idleology',
    detail: 'A Discord bot that runs an idle RPG I designed. A side project in Python.',
    href: 'https://github.com/davidgao93/Idleology',
  },
];

export const testimonials = [
  {
    name: 'Lauren O’Connor',
    text: 'As a former member of the writing team, I can confirm our writers are often more comfortable behind the scenes, orchestrating the play while our instructors take center stage. So, imagine my delight when David Gao, our esteemed SDK writer, eagerly stepped up to lead hands-on exercises in our Departmental Analyst classes.',
  },
  {
    name: 'Joseph Timchenko',
    text: 'Working with David has been an absolute game-changer for our institution - their innovative approach and dedication to creating engaging learning experiences have significantly enhanced our students MicroStrategy knowledge.',
  },
  {
    name: 'Hugh Owens',
    text: 'This is a result of your hard work, commitment to excellence, and your handling of increased responsibilities in your role.',
  },
  {
    name: 'Ziyao Zhang',
    text: 'Very patient and detail oriented when teaching others how to use and modify his programs.',
  },
];

export const about = {
  paragraphs: [
    'My career started in support and software testing, then four years of freelance Python automation. Since 2020 I’ve worked in technical education at Strategy, where I get to do both things I enjoy: explain hard things clearly, and build the software that lets that teaching scale.',
    'I studied economics at the University of Waterloo and live in Fairfax, Virginia. I speak English, French and Mandarin. Away from the keyboard: golf, cooking and cooking shows, and YouTube DIY rabbit holes.',
  ],
};
