import classNames from 'classnames';
import {FC, memo, useEffect, useState} from 'react';

import {Visual} from '../../data/site';
import {usePrefersReducedMotion} from '../../hooks/useSiteEffects';

const Frame: FC<{children: React.ReactNode; label: string}> = memo(({children, label}) => (
  <div
    aria-hidden
    className="relative h-48 overflow-hidden rounded-xl border border-night-line bg-night/80 p-4 font-mono text-[10px] leading-relaxed text-fog">
    <div className="mb-3 flex items-center justify-between text-[9px] uppercase tracking-[0.2em] text-fog/70">
      <span>{label}</span>
      <span className="flex gap-1">
        <span className="h-1.5 w-1.5 rounded-full bg-night-line" />
        <span className="h-1.5 w-1.5 rounded-full bg-night-line" />
        <span className="h-1.5 w-1.5 rounded-full bg-teal/60" />
      </span>
    </div>
    {children}
  </div>
));

/* ---------- EDU Cloud Manager: the grading queue, with real status names ---------- */
const queue = [
  {cert: 'Administrator', status: 'Passed'},
  {cert: 'Enterprise Analyst', status: 'In Progress'},
  {cert: 'Developer', status: 'Waiting for Boot'},
  {cert: 'Project Architect', status: 'Pending'},
];
const statusStyle: Record<string, string> = {
  Passed: 'bg-teal/15 text-teal',
  'In Progress': 'bg-mist/15 text-mist',
  'Waiting for Boot': 'bg-[#febc2e]/15 text-[#febc2e]',
  Pending: 'bg-night-3 text-fog',
};

const Platform: FC = memo(() => (
  <Frame label="grading queue">
    <ul className="space-y-1.5">
      {queue.map(({cert, status}) => (
        <li className="flex items-center justify-between rounded-md bg-night-2 px-2.5 py-1.5" key={cert}>
          <span className="text-[#c7d6e8]">{cert}</span>
          <span className={classNames('rounded px-1.5 py-0.5', statusStyle[status])}>
            {status === 'In Progress' && <span className="mr-1 inline-block animate-pulse">●</span>}
            {status}
          </span>
        </li>
      ))}
    </ul>
  </Frame>
));

/* ---------- CMC course: the stack learners build, layer by layer ---------- */
const Cloud: FC = memo(() => (
  <Frame label="what learners build">
    <div className="rounded-lg border border-dashed border-[#febc2e]/40 p-2">
      <div className="mb-1 text-[#febc2e]">AWS account</div>
      <div className="rounded-md border border-dashed border-mist/40 p-2">
        <div className="mb-1 text-mist">VPC · subnets · security groups</div>
        <div className="flex gap-2">
          <div className="flex-1 rounded border border-teal/40 bg-teal/5 p-1.5">
            <div className="mb-1 text-teal">EKS cluster</div>
            <div className="flex gap-1">
              {['mgmt', 'library', 'env'].map(pod => (
                <span className="rounded bg-teal/15 px-1 text-teal" key={pod}>
                  {pod}
                </span>
              ))}
            </div>
          </div>
          <div className="flex w-16 flex-col gap-1">
            {['RDS', 'EFS', 'S3'].map(s => (
              <span className="rounded bg-night-3 px-1.5 text-center text-[#c7d6e8]" key={s}>
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  </Frame>
));

/* ---------- Semantic layer cert: one star schema, five industry vocabularies ---------- */
const skins = [
  {name: 'Retail', place: 'Store', person: 'Customer', staff: 'Employee', measure: 'Revenue'},
  {name: 'Financial services', place: 'Branch', person: 'Client', staff: 'Advisor', measure: 'Assets'},
  {name: 'Life sciences', place: 'Clinic', person: 'Patient', staff: 'Provider', measure: 'Billed'},
  {name: 'Public sector', place: 'Office', person: 'Citizen', staff: 'Officer', measure: 'Funds'},
  {name: 'SaaS', place: 'Hub', person: 'Account', staff: 'Rep', measure: 'ARR'},
];

const Schema: FC = memo(() => {
  const reduced = usePrefersReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced) return;
    const t = window.setInterval(() => setI(n => (n + 1) % skins.length), 2200);
    return () => window.clearInterval(t);
  }, [reduced]);
  const skin = skins[i];
  const dims = [
    {label: skin.place, x: 18, y: 22},
    {label: skin.person, x: 82, y: 22},
    {label: skin.staff, x: 90, y: 72},
    {label: 'Product', x: 10, y: 72},
    {label: 'Date (linked)', x: 50, y: 92},
  ];
  return (
    <Frame label={`star schema · ${skin.name}`}>
      <div className="relative h-[124px]">
        <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100">
          {dims.map(d => (
            <line
              key={d.x + '-' + d.y}
              stroke="#2a4a70"
              strokeDasharray="2 2"
              strokeWidth="0.6"
              vectorEffect="non-scaling-stroke"
              x1="50"
              x2={d.x}
              y1="50"
              y2={d.y}
            />
          ))}
        </svg>
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-md border border-teal/60 bg-teal/10 px-2 py-1 text-center text-teal">
          Transactions
          <div className="animate-fade-up text-[9px] text-teal/80" key={skin.measure}>
            Σ {skin.measure}
          </div>
        </div>
        {dims.map(d => (
          <span
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded bg-night-3 px-1.5 py-0.5 text-[#c7d6e8]"
            key={d.x + '-' + d.y}
            style={{left: `${d.x}%`, top: `${d.y}%`}}>
            <span className="inline-block animate-fade-up" key={d.label}>
              {d.label}
            </span>
          </span>
        ))}
      </div>
    </Frame>
  );
});

/* ---------- AI feedback: grading log in, study plan out ---------- */
const Feedback: FC = memo(() => (
  <Frame label="log → report">
    <div className="flex h-[124px] items-stretch gap-2">
      <div className="flex-1 space-y-1 rounded-md bg-night-2 p-2">
        <div className="text-teal">PASS model published (+10)</div>
        <div className="text-teal">PASS metrics renamed (+8)</div>
        <div className="text-[#ff8a7a]">FAIL security filter (0/6)</div>
        <div className="text-[#ff8a7a]">FAIL link alias (0/8)</div>
      </div>
      <div className="flex flex-col items-center justify-center gap-1 text-teal">
        <span className="rounded bg-teal/15 px-1">GPT-4o</span>
        <span className="text-base">→</span>
      </div>
      <div className="flex-1 rounded-md border border-mist/30 bg-mist/5 p-2 text-[#c7d6e8]">
        <div className="mb-1 font-bold text-white">Your study plan</div>
        <div>1. Assigning security filters</div>
        <div>2. Linking shared models</div>
        <div className="mt-1 text-fog">Why it matters, where to practice…</div>
      </div>
    </div>
  </Frame>
));

const ProjectVisual: FC<{visual: Visual}> = memo(({visual}) => {
  switch (visual) {
    case 'platform':
      return <Platform />;
    case 'cloud':
      return <Cloud />;
    case 'schema':
      return <Schema />;
    case 'feedback':
      return <Feedback />;
  }
});

export default ProjectVisual;
