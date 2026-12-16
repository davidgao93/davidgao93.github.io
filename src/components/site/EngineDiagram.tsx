import classNames from 'classnames';
import {FC, memo, useCallback, useEffect, useState} from 'react';

import {engineLog, engineStages} from '../../data/site';
import {usePrefersReducedMotion} from '../../hooks/useSiteEffects';

const SIZE = 420;
const C = SIZE / 2;
const R = 140;
const stageAngle = (i: number) => i * 90;
const pos = (i: number) => {
  const a = ((stageAngle(i) - 90) * Math.PI) / 180;
  return {x: C + R * Math.cos(a), y: C + R * Math.sin(a)};
};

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
    stack: 'OpenAI · LLM Feedback · Structured Rubric Logs · Automated Study Guides',
    summary: 'Converts raw PASS/FAIL point logs into prioritized remediation plans that doubled retake passes.',
  },
] as const;

const STEP_MS = 2200;
const VISIBLE_LINES = 4;

/**
 * Architectural schematic of the automated certification lifecycle.
 * Cycles smoothly or lets visitors click any stage to pause and inspect its stack.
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
    <figure
      aria-label="How the certification pipeline works: provision, teach, grade, coach"
      className="rounded-xl border border-line bg-white p-5 shadow-sm">
      <div className="mb-2 flex items-center justify-between border-b border-line pb-2.5 font-mono text-[11px] text-ink-muted">
        <span className="uppercase tracking-wider">Certification Pipeline</span>
        {pinnedStage !== null ? (
          <button className="font-semibold text-accent hover:text-navy" onClick={resume} type="button">
            Resume auto-cycle ▶
          </button>
        ) : (
          <span>Click any stage to inspect</span>
        )}
      </div>

      <svg className="mx-auto w-full max-w-[380px]" role="img" viewBox={`0 0 ${SIZE} ${SIZE}`}>
        <title>Provision, teach, grade, coach: the loop behind every certification</title>

        <circle cx={C} cy={C} fill="none" r={R + 28} stroke="#e2e8f0" strokeDasharray="3 5" />
        <circle cx={C} cy={C} fill="none" r={R} stroke="#cbd5e1" strokeWidth="1.5" />

        {/* Travelling marker */}
        <g
          style={{
            transform: `rotate(${rotation}deg)`,
            transformOrigin: `${C}px ${C}px`,
            transition: 'transform 0.9s cubic-bezier(0.65, 0, 0.35, 1)',
          }}>
          <circle cx={C} cy={C - R} fill="#0f766e" r="5" />
        </g>

        {engineStages.map((s, i) => {
          const {x, y} = pos(i);
          const isActive = i === stage;
          const lx = x;
          const ly = i === 0 ? y - 34 : y + 36;
          return (
            <g className="cursor-pointer" key={s.id} onClick={() => selectStage(i)}>
              <circle cx={x} cy={y} fill="transparent" r="28" />
              <circle
                cx={x}
                cy={y}
                fill={isActive ? '#1a3a5f' : '#ffffff'}
                r="17"
                stroke={isActive ? '#1a3a5f' : '#94a3b8'}
                strokeWidth="1.5"
                style={{transition: 'fill 0.25s, stroke 0.25s'}}
              />
              <text
                className="font-mono"
                fill={isActive ? '#ffffff' : '#475569'}
                fontSize="10.5"
                fontWeight="600"
                textAnchor="middle"
                x={x}
                y={y + 3.5}>
                {`0${i + 1}`}
              </text>
              <text
                className="font-headline"
                fill={isActive ? '#0f172a' : '#334155'}
                fontSize="15"
                fontWeight="700"
                textAnchor="middle"
                x={lx}
                y={ly}>
                {s.label}
              </text>
              <text fill="#64748b" fontSize="11" textAnchor="middle" x={lx} y={ly + 15}>
                {s.detail}
              </text>
            </g>
          );
        })}

        <text className="font-mono" fill="#0f766e" fontSize="10" letterSpacing="2" textAnchor="middle" x={C} y={C - 8}>
          ACTIVE STAGE
        </text>
        <text
          className="font-headline"
          fill="#0f172a"
          fontSize="20"
          fontWeight="800"
          textAnchor="middle"
          x={C}
          y={C + 16}>
          {engineStages[stage].label}
        </text>
      </svg>

      <figcaption className="mt-2 space-y-3 border-t border-line pt-3">
        <div className="flex flex-wrap gap-1.5" role="tablist">
          {engineStages.map((s, i) => (
            <button
              aria-selected={stage === i}
              className={classNames(
                'rounded-md px-2.5 py-1 font-mono text-[11px] transition',
                stage === i
                  ? 'bg-navy font-semibold text-white'
                  : 'bg-paper-2 text-ink-muted hover:bg-line hover:text-ink',
              )}
              key={s.id}
              onClick={() => selectStage(i)}
              role="tab"
              type="button">
              0{i + 1} {s.label}
            </button>
          ))}
        </div>

        <div className="rounded-lg bg-paper px-3 py-2 text-xs leading-relaxed text-ink-2">
          <div className="font-mono text-[10px] font-medium text-accent">{activeSpec.stack}</div>
          <div className="mt-0.5">{activeSpec.summary}</div>
        </div>

        {/* Dark slate strip reserved strictly for actual log lines */}
        <ol
          aria-live="off"
          className="min-h-[82px] rounded-lg bg-[#0f172a] px-3.5 py-2.5 font-mono text-[11px] leading-5">
          {lines.map(line => (
            <li
              className={classNames(
                'truncate',
                line.text.startsWith('PASS') && 'text-[#34d399]',
                line.text.startsWith('FAIL') && 'text-[#f87171]',
                !/^(PASS|FAIL)/.test(line.text) && 'text-[#cbd5e1]',
              )}
              key={`${pinnedStage ?? 'auto'}-${line.n}`}>
              <span className="whitespace-pre text-[#64748b]">{engineStages[line.stage].id.padEnd(10, ' ')}</span>{' '}
              {line.text}
            </li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
});

export default EngineDiagram;
