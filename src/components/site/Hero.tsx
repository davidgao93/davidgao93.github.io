import {FC, memo} from 'react';

import {hero, targetRoles} from '../../data/site';
import EngineDiagram from './EngineDiagram';

const Hero: FC = memo(() => (
  <section className="border-b border-line bg-paper pt-28 md:pt-32" id="top">
    <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-20 md:pb-24 lg:grid-cols-[1.15fr_1fr]">
      <div className="min-w-0">
        <p className="eyebrow">{hero.eyebrow}</p>
        <h1 className="mt-5 font-headline text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.5rem]">
          {hero.titleLead} <span className="text-navy">{hero.titleAccent}</span>
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-2">{hero.intro}</p>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="mr-1 font-mono text-[11px] uppercase tracking-wider text-ink-muted">Target roles</span>
          {targetRoles.map(role => (
            <span
              className="rounded-md border border-line bg-white px-2.5 py-1 font-mono text-xs text-ink-2"
              key={role}>
              {role}
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            className="inline-flex items-center gap-2 rounded-lg bg-navy px-5 py-3 font-headline text-sm font-bold text-white transition hover:bg-navy-dark"
            href="#work">
            Selected work
            <span aria-hidden>→</span>
          </a>
          <a
            className="inline-flex items-center gap-2 rounded-lg border border-line-strong bg-white px-5 py-3 font-headline text-sm font-bold text-ink transition hover:border-navy hover:text-navy"
            href="/David_Gao_Resume.pdf"
            rel="noopener noreferrer"
            target="_blank">
            View resume (PDF)
          </a>
          <a
            className="inline-flex items-center px-3 py-3 font-headline text-sm font-semibold text-ink-muted transition hover:text-ink"
            href="#contact">
            Contact
          </a>
        </div>

        <p className="mt-7 flex items-center gap-2.5 text-sm text-ink-muted">
          <span aria-hidden className="inline-block h-2 w-2 shrink-0 rounded-full bg-accent" />
          {hero.status}
        </p>
      </div>

      <div className="min-w-0">
        <EngineDiagram />
      </div>
    </div>
  </section>
));

export default Hero;
