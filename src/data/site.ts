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

export interface ResumeFile {
  label: string;
  href: string;
  note: string;
  download?: boolean;
}

export const resumeFiles: ResumeFile[] = [
  {label: 'PDF', href: '/David_Gao_Resume.pdf', note: 'For people'},
  {label: 'Word', href: '/David_Gao_Resume.docx', note: 'For application forms', download: true},
  {label: 'Markdown', href: '/David_Gao_Resume.md', note: 'For AI agents'},
  {label: 'JSON', href: '/resume.json', note: 'Structured data'},
];

export const socials = {
  github: 'https://github.com/davidgao93',
  linkedin: 'https://www.linkedin.com/in/david-gao1993/',
};

export const targetRoles = [
  'Education Engineering',
  'Developer Enablement',
  'Solutions Engineering',
  'Internal Tooling',
] as const;

export const hero = {
  eyebrow: 'Education Engineer & Senior Curriculum Developer · Strategy',
  titleLead: 'I build the training,',
  titleAccent: 'and the systems that run it.',
  intro:
    'Hands-on courses and certifications on AWS, Kubernetes, and the Strategy platform—plus the Python tooling that provisions labs, grades exams automatically, and coaches every candidate with AI.',
  status: 'Open to remote or Northern Virginia roles · US & Canadian citizen',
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
  display: string;
  label: string;
  detail: string;
}

export const stats: Stat[] = [
  {display: '1,000+', label: 'Instructor hours saved', detail: 'by grading certifications automatically'},
  {display: '99%', label: 'Manual grading agreement', detail: 'across 7 certification programs'},
  {display: '2×', label: 'Retake pass rate', detail: 'after AI-written study reports'},
  {display: '~50', label: 'Hands-on labs', detail: 'in the AWS and Kubernetes course'},
  {display: '20+', label: 'AI training modules', detail: 'on LLMs, prompting, and Mosaic'},
  {display: '30+', label: 'Training videos', detail: 'internal, customer, and keynote'},
];

export interface FeedbackReportSample {
  subject: string;
  score: string;
  inputLog: string[];
  intro: string;
  overall: string;
  sections: {
    phase: string;
    items: {
      title: string;
      paragraphs: string[];
      bullets?: string[];
      closing?: string;
    }[];
  }[];
  nextStepsIntro: string;
  nextSteps: string[];
  nextStepsClosing: string;
}

export interface Project {
  id: string;
  kicker: string;
  metric: string;
  metricLabel: string;
  title: string;
  summary: string;
  problem: string;
  built: string[];
  outcome: string;
  stack: string[];
  status?: string;
  badge?: string;
  repo?: {label: string; href: string};
  sampleReport?: FeedbackReportSample;
}

export const aiFeedbackSample: FeedbackReportSample = {
  subject: 'Departmental Analyst Certification — Performance Summary & Study Guide',
  score: '29 / 100',
  inputLog: [
    'EXAM: Departmental Analyst Certification | SCORE: 29/100',
    'PASS [Dashboard 1] Data imported; bar & bubble charts + region filter configured (+9/12)',
    'FAIL [Dashboard 1] Bar chart not configured as selector (0/3)',
    'PASS [Dashboard 2] Required attributes/metrics & 4 chart types configured (+15/15)',
    'FAIL [Dashboard 3] Object not found in target folder structure (0/20)',
    'PASS [Report 1] Prompts answered; numeric formatting applied (+3/15)',
    'FAIL [Report 1] Attribute/metric prompt defaults, totals/averages, and Page-By missing (0/12)',
    'FAIL [Report 2] Row order, item forms order, and filter panel selections incorrect (+1/18)',
    'FAIL [Report 3] Row order, item forms order, and brand filter misconfigured (+1/20)',
  ],
  intro:
    'Below is a summary of your performance on the Departmental Analyst certification, along with targeted feedback to help you prepare for a retake or further practice.',
  overall:
    'You achieved an overall score of 29 out of 100. You showed good understanding of basic dashboard construction and visualization setup, but there were significant gaps in report configuration and in completing all required deliverables.',
  sections: [
    {
      phase: 'Phase: Dashboards',
      items: [
        {
          title: 'Dashboard 1',
          paragraphs: [
            'You successfully imported the correct data and configured both bar and bubble charts with the proper parameters, including an appropriate region filter setup.',
            'However, the bar chart was not configured as a selector, which is an important interactivity requirement for this dashboard.',
          ],
        },
        {
          title: 'Dashboard 2',
          paragraphs: [
            'You correctly included all required attributes and metrics and built all requested visualizations (gauge, combo chart, histogram, and box plot) with appropriate parameters.',
            'This dashboard was largely well executed and shows strong familiarity with creating and formatting multiple chart types together.',
          ],
        },
        {
          title: 'Dashboard 3',
          paragraphs: [
            'The Dashboard 3 object could not be found in the folder structure.',
            'This means the entire third dashboard was missing from your submission, which significantly impacted your overall score. In a retake, please ensure that all required dashboard objects are created, saved in the correct location, and named as specified in the instructions.',
          ],
        },
      ],
    },
    {
      phase: 'Phase: Reports',
      items: [
        {
          title: 'Report 1',
          paragraphs: [
            'You answered the prompts and applied correct numeric formatting. However, several key design requirements were not met:',
          ],
          bullets: [
            'Attribute prompt defaults were incorrect.',
            'Metric prompt defaults were incorrect.',
            'Totals/averages were not added to the report.',
            'The Page-By feature was incorrect or missing.',
          ],
          closing:
            'On a retake, pay special attention to the exact default selections required for prompts, and verify that all layout elements (totals and Page-By) match the specification.',
        },
        {
          title: 'Report 2',
          paragraphs: [
            'Some metric/threshold-related elements were identified correctly in the report definition. Key issues were:',
          ],
          bullets: [
            'Row order did not match the required specification.',
            'The order of item forms was incorrect.',
            'Filter panel selections were incorrect.',
          ],
          closing:
            'For improvement, review how to control row ordering and item form ordering, and practice setting up filters in the filter panel exactly as described in the certification steps.',
        },
        {
          title: 'Report 3',
          paragraphs: [
            'You included at least one of the required keywords in the report definition. However, major configuration elements were incorrect:',
          ],
          bullets: [
            'Row order did not follow the required sequence.',
            'Item forms order was incorrect.',
            'The brand filter was not configured as specified.',
          ],
          closing:
            'Make sure to carefully follow the instructions governing sorting, which attributes/metrics are displayed and in what form, and how filters (especially brand-related ones) should be defined.',
        },
      ],
    },
  ],
  nextStepsIntro:
    'You have a solid foundation in building dashboards with multiple visualizations and basic formatting. To improve your performance:',
  nextSteps: [
    'Rebuild each report step-by-step, closely following the instructions for prompts, ordering, and filters.',
    'Double-check that all required objects (especially dashboards) are created, named, and saved in the correct folders.',
    'Use the platform documentation or training materials to reinforce your understanding of selectors, Page-By, and filter panel configuration.',
  ],
  nextStepsClosing:
    'With focused practice on these areas, you should be well positioned to significantly improve your score on a retake.',
};

export const projects: Project[] = [
  {
    id: 'edu-cloud-manager',
    kicker: 'Internal platform',
    metric: '1,000+ hrs',
    metricLabel: 'instructor time saved · 99% accuracy',
    title: 'EDU Cloud Manager',
    summary:
      'The education team’s control panel for certification: it starts lab environments, grades exams over REST, and tracks every result.',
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
    repo: {
      label: 'rubric-grader-coach (clean-room reference implementation)',
      href: 'https://github.com/davidgao93/rubric-grader-coach',
    },
  },
  {
    id: 'cmc-course',
    kicker: 'Course + certification',
    metric: '~50 labs',
    metricLabel: '10 modules · live troubleshooting exam',
    title: 'Deploying Strategy on AWS & Kubernetes',
    summary:
      'A hands-on course that takes partners from an empty AWS account to a running Strategy deployment on EKS, followed by a live-environment exam.',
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
    metric: '5 tracks · 1 key',
    metricLabel: 'BigQuery + 100-pt REST rubric',
    title: 'Semantic Layer Professional',
    summary:
      'A new certification for Strategy Mosaic’s semantic layer, designed from day one to be graded automatically.',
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
    outcome: 'Rubric, 5-industry BigQuery generator, and automated REST grader built on EDU Cloud Manager.',
    stack: ['Strategy Mosaic', 'BigQuery', 'Python', 'Streamlit', 'REST APIs', 'Data modeling'],
    repo: {
      label: 'isomorphic-star-gen (clean-room reference implementation)',
      href: 'https://github.com/davidgao93/isomorphic-star-gen',
    },
  },
  {
    id: 'ai-feedback',
    kicker: 'Applied AI',
    metric: '2× pass rate',
    metricLabel: 'on candidate retakes',
    title: 'AI Feedback Reports',
    summary: 'Turns every candidate’s structured grading log into a personal study plan.',
    badge: 'Real output inside',
    problem:
      'A score tells a candidate that they failed, not why. Writing individual feedback for hundreds of candidates wasn’t realistic for instructors.',
    built: [
      'Graders write every check in a strict PASS/FAIL format with points, so the logs are machine-readable.',
      'GPT-4o turns each log into a structured study report: what was missed, why it matters and what to practice next.',
      'Reports generated automatically for hundreds of candidates without instructor time.',
    ],
    outcome: 'Pass rates on retakes doubled.',
    stack: ['OpenAI GPT-4o', 'Prompt engineering', 'Python'],
    repo: {
      label: 'rubric-grader-coach (clean-room reference implementation)',
      href: 'https://github.com/davidgao93/rubric-grader-coach',
    },
    sampleReport: aiFeedbackSample,
  },
];

export interface PublicWorkItem {
  title: string;
  detail: string;
  href: string;
  kind: 'Video' | 'Course' | 'GitHub';
  youtubeId?: string;
}

export const moreWork: PublicWorkItem[] = [
  {
    title: 'Demo of Strategy Mosaic',
    detail: 'Product walkthrough of Mosaic Studio’s semantic layer, natural-language metrics, and BI integrations.',
    href: 'https://www.youtube.com/watch?v=HZwCoGOvpsU',
    kind: 'Video',
    youtubeId: 'HZwCoGOvpsU',
  },
  {
    title: 'Mosaic Studio: Complicated Relationship Handling',
    detail: 'Technical tutorial walking through complex multi-table relationship modeling in Strategy Mosaic.',
    href: 'https://www.youtube.com/watch?v=cBGFs7Eo-pg',
    kind: 'Video',
    youtubeId: 'cBGFs7Eo-pg',
  },
  {
    title: 'rubric-grader-coach',
    detail:
      'Clean-room Python reference architecture for an async lab-grading state machine and LLM coaching pipeline.',
    href: 'https://github.com/davidgao93/rubric-grader-coach',
    kind: 'GitHub',
  },
  {
    title: 'isomorphic-star-gen',
    detail: 'Deterministic multi-industry star-schema generator (seed=42) where one answer key validates five tracks.',
    href: 'https://github.com/davidgao93/isomorphic-star-gen',
    kind: 'GitHub',
  },
  {
    title: 'Strategy AI for Business Users',
    detail: 'Free introductory course on Strategy’s AI features.',
    href: 'https://www.microstrategy.com/education/ai-for-business-users-getting-started',
    kind: 'Course',
  },
  {
    title: 'Idleology',
    detail: 'A Discord bot running an idle RPG I designed and built in Python.',
    href: 'https://github.com/davidgao93/Idleology',
    kind: 'GitHub',
  },
];

export interface Testimonial {
  name: string;
  role: string;
  text: string;
}

export const testimonials: Testimonial[] = [
  {
    name: 'Lauren O’Connor',
    role: 'VP of Product Marketing, Strategy',
    text: 'As a former member of the writing team, I can confirm our writers are often more comfortable behind the scenes, orchestrating the play while our instructors take center stage. So, imagine my delight when David Gao, our esteemed SDK writer, eagerly stepped up to lead hands-on exercises in our Departmental Analyst classes.',
  },
  {
    name: 'Joseph Timchenko',
    role: 'Former Director of Education, Strategy',
    text: 'Working with David has been an absolute game-changer for our institution — his innovative approach and dedication to creating engaging learning experiences have significantly enhanced our students’ MicroStrategy knowledge.',
  },
  {
    name: 'Hugh Owens',
    role: 'Former CMO, Strategy',
    text: 'This is a result of your hard work, commitment to excellence, and your handling of increased responsibilities in your role.',
  },
  {
    name: 'Ziyao Zhang',
    role: 'Senior Software Developer',
    text: 'Very patient and detail oriented when teaching others how to use and modify his programs.',
  },
];

export const about = {
  paragraphs: [
    'My career started in support and software testing, then four years of freelance Python automation in healthcare. Since 2020 I’ve worked in technical education at Strategy, where I focus on the builder side: designing hands-on technical courses and engineering the cloud and Python systems that let them scale.',
    'I studied economics at the University of Waterloo and live in Fairfax, Virginia. I speak English, French and Mandarin. Away from the keyboard: golf, cooking and cooking shows, and YouTube DIY rabbit holes.',
  ],
};
