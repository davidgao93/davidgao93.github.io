import classNames from 'classnames';
import {FC, memo, useCallback, useEffect, useState} from 'react';

import {engineLog, engineStages} from '../../data/site';
import {usePrefersReducedMotion} from '../../hooks/useSiteEffects';

const SIZE = 440;
const C = SIZE / 2;
const R = 150;
// Stage i sits at angle -90 + 90*i degrees (top, right, bottom, left), clockwise.
const stageAngle = (i: number) => i * 90;
const pos = (i: number) => {
  const a = ((stageAngle(i) - 90) * Math.PI) / 180;
  return {x: C + R * Math.cos(a), y: C + R * Math.sin(a)};
};

// Precompute cumulative clockwise rotation for one full cycle of engineLog (pure & Strict Mode safe).
const CYCLE_ROTATIONS: number[] = [];
let cycleTotal = 0;
{
  let acc = 0;
  let prev = engineLog[0].stage;
  for (let i = 0; i < engineLog.length; i++) {
    const next = engineLog[i].stage;
    if (i > 0 && next !== prev) {
      acc += (stageAngle(next) - stageAngle(prev) + 360) % 360;
      prev = next;
    }
    CYCLE_ROTATIONS.push(acc);
  }
  const wrapDelta = (stageAngle(engineLog[0].stage) - stageAngle(prev) + 360) % 360;
  cycleTotal = acc + wrapDelta;
}

const getRotation = (step: number) => {
  const cycles = Math.floor(step / engineLog.length);
  return cycles * cycleTotal + CYCLE_ROTATIONS[step % engineLog.length];
};

const stageSpecs = [
  {
    stack: 'AWS Organizations · IAM Identity Center · Lambda · Budgets',
    summary: 'Self-service lab & AWS account provisioning with cost alerts and scheduled teardown.',
  },
  {
    stack: 'Articulate Rise · Custom HTML/JS Blocks · ~50 EKS/AWS Labs',
    summary: 'Hands-on walkthroughs pairing step-by-step builds with "why it works" architecture panels.',
  },
  {
    stack: 'Flask · APScheduler · SQLAlchemy · Pluggable REST Graders',
    summary: 'Async state machine boots each env, inspects work via REST APIs, and writes PASS/FAIL logs.',
  },
  {
    stack: 'OpenAI GPT-4o · Structured Rubric Logs · Automated Study Guides',
    summary: 'Converts raw PASS/FAIL point logs into prioritized remediation plans that doubled retake passes.',
  },
] as const;

const STEP_MS = 1900;
const VISIBLE_LINES = 4;

/**
 * The hero's signature visual: the loop David's tooling runs for every certification candidate.
 * Auto-cycles clockwise, or click any stage to pause and inspect its stack and behavior.
 */
const EngineDiagram: FC = memo(() => {
  const reduced = usePrefersReducedMotion();
  const [step, setStep] = useState(0);
  const [pinnedStage, setPinnedStage] = useState<number | null>(null);

  useEffect(() => {
    if (reduced || pinnedStage !== null) return;
    const timer = window.setInterval(() => setStep(s => s + 1), STEP_MS);
    return () => window.clearInterval(timer);
  }, [reduced, pinnedStage]);

  const selectStage = useCallback((idx: number) => {
    setPinnedStage(prev => (prev === idx ? null : idx));
  }, []);

  const resume = useCallback(() => setPinnedStage(null), []);

  const autoEntry = engineLog[step % engineLog.length];
  const stage = pinnedStage ?? autoEntry.stage;
  const rotation = pinnedStage !== null ? stageAngle(pinnedStage) : getRotation(step);

  const lines =
    pinnedStage !== null
      ? engineLog.map((item, idx) => ({n: idx, ...item})).filter(item => item.stage === pinnedStage)
      : Array.from({length: Math.min(step + 1, VISIBLE_LINES)}, (_, k) => {
          const n = step - (Math.min(step + 1, VISIBLE_LINES) - 1) + k;
          return {n, ...engineLog[n % engineLog.length]};
        });

  const activeSpec = stageSpecs[stage];

  return (
    <figure aria-label="How the certification pipeline works: provision, teach, grade, coach" className="relative">
      <svg className="mx-auto w-full max-w-[440px]" role="img" viewBox={`0 0 ${SIZE} ${SIZE}`}>
        <title>Provision, teach, grade, coach: the loop behind every certification</title>
        <defs>
          <radialGradient id="core" r="50%">
            <stop offset="0%" stopColor="#3cddc7" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#3cddc7" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ring" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#3cddc7" />
            <stop offset="100%" stopColor="#abc8f5" />
          </linearGradient>
        </defs>

        <circle cx={C} cy={C} fill="url(#core)" r={R + 60} />
        <circle cx={C} cy={C} fill="none" r={R + 34} stroke="#1c3350" strokeDasharray="2 6" />
        <circle cx={C} cy={C} fill="none" r={R} stroke="#1c3350" strokeWidth="2" />
        <circle
          className={reduced || pinnedStage !== null ? '' : 'motion-safe:animate-[spin_24s_linear_infinite]'}
          cx={C}
          cy={C}
          fill="none"
          r={R}
          stroke="url(#ring)"
          strokeDasharray="40 900"
          strokeLinecap="round"
          strokeOpacity="0.5"
          strokeWidth="2"
          style={{transformOrigin: 'center'}}
        />

        {/* Travelling packet */}
        <g
          style={{
            transform: `rotate(${rotation}deg)`,
            transformOrigin: `${C}px ${C}px`,
            transition: 'transform 1.1s cubic-bezier(0.65, 0, 0.35, 1)',
          }}>
          <circle cx={C} cy={C - R} fill="#62fae3" r="6" />
          <circle cx={C} cy={C - R} fill="#62fae3" opacity="0.25" r="14" />
        </g>

        {engineStages.map((s, i) => {
          const {x, y} = pos(i);
          const isActive = i === stage;
          const lx = x;
          const ly = i === 0 ? y - 38 : y + 40;
          return (
            <g className="cursor-pointer" key={s.id} onClick={() => selectStage(i)}>
              {isActive && !reduced && (
                <circle
                  className="animate-pulse-ring"
                  cx={x}
                  cy={y}
                  fill="none"
                  r="18"
                  stroke="#3cddc7"
                  style={{transformBox: 'fill-box', transformOrigin: 'center'}}
                />
              )}
              <circle cx={x} cy={y} fill="transparent" r="30" />
              <circle
                cx={x}
                cy={y}
                fill={isActive ? '#3cddc7' : '#0a1726'}
                r="18"
                stroke={isActive ? '#62fae3' : '#2a4a70'}
                strokeWidth="2"
                style={{transition: 'fill 0.4s, stroke 0.4s'}}
              />
              <text
                className="font-mono"
                fill={isActive ? '#050d18' : '#8ea3bd'}
                fontSize="11"
                fontWeight="700"
                textAnchor="middle"
                x={x}
                y={y + 4}>
                {`0${i + 1}`}
              </text>
              <text
                className="font-headline"
                fill={isActive ? '#ffffff' : '#c7d6e8'}
                fontSize="16"
                fontWeight="800"
                textAnchor="middle"
                x={lx}
                y={ly}>
                {s.label}
              </text>
              <text fill="#8ea3bd" fontSize="11" textAnchor="middle" x={lx} y={ly + 16}>
                {s.detail}
              </text>
            </g>
          );
        })}

        <text className="font-mono" fill="#3cddc7" fontSize="10" letterSpacing="3" textAnchor="middle" x={C} y={C - 10}>
          EDUCATION ENGINE
        </text>
        <text
          className="font-headline"
          fill="#ffffff"
          fontSize="22"
          fontWeight="800"
          textAnchor="middle"
          x={C}
          y={C + 18}>
          {engineStages[stage].label}
        </text>
      </svg>

      <figcaption className="mx-auto mt-2 max-w-[440px] rounded-xl border border-night-line bg-night-2/85 p-4 font-mono text-[11px] leading-6 shadow-2xl shadow-black/40 backdrop-blur">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-night-line/70 pb-2.5">
          <div className="flex flex-wrap gap-1" role="tablist">
            {engineStages.map((s, i) => (
              <button
                aria-selected={stage === i}
                className={classNames(
                  'rounded-md px-2 py-0.5 text-[10px] transition',
                  stage === i
                    ? 'bg-teal/20 font-bold text-teal ring-1 ring-teal/40'
                    : 'text-fog hover:bg-night-3 hover:text-white',
                )}
                key={s.id}
                onClick={() => selectStage(i)}
                role="tab"
                type="button">
                0{i + 1} {s.label}
              </button>
            ))}
          </div>
          {pinnedStage !== null ? (
            <button className="text-[10px] text-teal transition hover:text-teal-soft" onClick={resume} type="button">
              Resume ▶
            </button>
          ) : (
            <span className="text-[10px] text-fog/80">Click stage to inspect</span>
          )}
        </div>

        <div className="mb-2.5 rounded-lg bg-night/70 px-3 py-2 font-sans text-xs leading-relaxed text-[#c7d6e8]">
          <div className="font-mono text-[10px] text-teal">{activeSpec.stack}</div>
          <div className="mt-0.5">{activeSpec.summary}</div>
        </div>

        <ol aria-live="off" className="min-h-[72px]">
          {lines.map(line => (
            <li
              className={classNames(
                'truncate',
                line.text.startsWith('PASS') && 'text-teal',
                line.text.startsWith('FAIL') && 'text-[#ff8a7a]',
                !/^(PASS|FAIL)/.test(line.text) && 'text-[#c7d6e8]',
                pinnedStage === null && line.n === step && 'animate-fade-up',
              )}
              key={`${pinnedStage ?? 'auto'}-${line.n}`}>
              <span className="whitespace-pre text-fog">{engineStages[line.stage].id.padEnd(10, ' ')}</span> {line.text}
            </li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
});

export default EngineDiagram;
