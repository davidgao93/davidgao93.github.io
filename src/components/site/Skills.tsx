import {FC, memo} from 'react';

import {resume} from '../../data/site';

export interface ParsedSkill {
  label: string;
  accent?: boolean;
}

/**
 * Parse compact resume skill strings into crisp, scannable chips.
 * Expands dense parenthetical lists like "AWS (EKS, VPC, ...)" or "Python (Flask, ...)"
 * into a highlighted parent chip followed by individual keyword chips.
 */
export const parseSkills = (items: string): ParsedSkill[] => {
  const raw: string[] = [];
  let depth = 0;
  let current = '';
  for (const ch of items) {
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if ((ch === ',' || ch === ';') && depth === 0) {
      raw.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  raw.push(current.trim());

  const spoken = raw.findIndex(s => s.startsWith('spoken'));
  if (spoken >= 0) {
    const merged = raw.slice(spoken).join(', ');
    raw.splice(spoken, raw.length - spoken, merged.charAt(0).toUpperCase() + merged.slice(1));
  }

  const out: ParsedSkill[] = [];
  for (const token of raw.filter(Boolean)) {
    const match = token.match(/^([^(]+?)\s*\(([^)]+)\)$/);
    if (match && match[2].includes(',')) {
      out.push({label: match[1].trim(), accent: true});
      match[2]
        .split(',')
        .map(s => s.trim())
        .filter(Boolean)
        .forEach(sub => out.push({label: sub}));
    } else {
      out.push({label: token});
    }
  }
  return out;
};

const Skills: FC = memo(() => (
  <section className="border-b border-line bg-paper" id="skills">
    <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
      <div className="max-w-2xl">
        <p className="eyebrow">Skills</p>
        <h2 className="section-title mt-2">Skills &amp; Credentials</h2>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {resume.skills.map(group => (
          <div className="rounded-xl border border-line bg-white p-6" key={group.group}>
            <h3 className="font-headline text-base font-extrabold text-ink">{group.group}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {parseSkills(group.items).map(skill => (
                <li
                  className={
                    skill.accent
                      ? 'rounded-md border border-navy/25 bg-navy-soft px-2.5 py-1 font-headline text-xs font-bold text-navy'
                      : 'rounded-md border border-line bg-paper px-2.5 py-1 text-xs text-ink-2'
                  }
                  key={skill.label}>
                  {skill.label}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-line bg-white p-6">
          <h3 className="font-headline text-base font-extrabold text-ink">Certifications</h3>
          <ul className="mt-4 space-y-2 text-sm text-ink-2">
            {resume.certifications.map(c => (
              <li className="flex items-center gap-2.5" key={c}>
                <span aria-hidden className="font-bold text-accent">
                  ✓
                </span>
                {c}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-line bg-white p-6">
          <h3 className="font-headline text-base font-extrabold text-ink">Education</h3>
          {resume.education.map(e => (
            <div className="mt-4" key={e.school}>
              <p className="font-bold text-ink">{e.school}</p>
              <p className="text-sm text-ink-2">{e.degree}</p>
              <p className="mt-1 font-mono text-xs text-ink-muted">
                {e.location} · {e.date}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
));

export default Skills;
