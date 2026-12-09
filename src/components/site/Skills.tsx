import {FC, memo} from 'react';

import {resume} from '../../data/site';
import {onSpotlightMove} from '../../hooks/useSiteEffects';

/** Split "AWS (EKS, VPC), Kubernetes; spoken English" on top-level commas/semicolons only. */
const splitSkills = (items: string): string[] => {
  const out: string[] = [];
  let depth = 0;
  let current = '';
  for (const ch of items) {
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if ((ch === ',' || ch === ';') && depth === 0) {
      out.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  out.push(current.trim());
  // Keep "spoken English, French and Mandarin" together as one chip.
  const spoken = out.findIndex(s => s.startsWith('spoken'));
  if (spoken >= 0) {
    const merged = out.slice(spoken).join(', ');
    out.splice(spoken, out.length - spoken, merged.charAt(0).toUpperCase() + merged.slice(1));
  }
  return out.filter(Boolean);
};

const Skills: FC = memo(() => (
  <section className="relative" id="skills">
    <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <div className="max-w-2xl" data-reveal>
        <p className="eyebrow">Skills</p>
        <h2 className="section-title mt-3">The toolkit.</h2>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {resume.skills.map((group, i) => (
          <div
            className="spotlight rounded-2xl bg-night-2/60 p-6"
            data-reveal
            key={group.group}
            onPointerMove={onSpotlightMove}
            style={{['--delay' as string]: `${(i % 2) * 80}ms`}}>
            <h3 className="font-headline text-lg font-extrabold text-white">{group.group}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {splitSkills(group.items).map(skill => (
                <li
                  className="rounded-lg border border-night-line bg-night px-3 py-1.5 text-sm text-[#c7d6e8] transition hover:border-teal/50 hover:text-white"
                  key={skill}>
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-night-line p-6" data-reveal>
          <h3 className="font-headline text-lg font-extrabold text-white">Certifications</h3>
          <ul className="mt-4 space-y-2">
            {resume.certifications.map(c => (
              <li className="flex items-center gap-3 text-[#c7d6e8]" key={c}>
                <span aria-hidden className="text-teal">
                  ✓
                </span>
                {c}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-night-line p-6" data-reveal>
          <h3 className="font-headline text-lg font-extrabold text-white">Education</h3>
          {resume.education.map(e => (
            <div className="mt-4" key={e.school}>
              <p className="font-bold text-white">{e.school}</p>
              <p className="text-[#c7d6e8]">{e.degree}</p>
              <p className="mt-1 font-mono text-xs text-fog">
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
