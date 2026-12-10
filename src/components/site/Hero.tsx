import {FC, memo} from 'react';

import {hero, targetRoles} from '../../data/site';
import EngineDiagram from './EngineDiagram';

const Hero: FC = memo(() => (
  <section className="relative overflow-hidden pt-28 md:pt-32" id="top">
    <div aria-hidden className="bg-grid pointer-events-none absolute inset-0" />
    <div aria-hidden className="bg-glow pointer-events-none fixed inset-0 z-0" />
    <div
      aria-hidden
      className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-teal/10 blur-[120px]"
    />
    <div
      aria-hidden
      className="pointer-events-none absolute -left-40 top-80 h-[420px] w-[420px] rounded-full bg-mist/10 blur-[120px]"
    />

    <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 pb-20 md:pb-28 lg:grid-cols-[1.1fr_1fr]">
      <div className="min-w-0">
        <p className="eyebrow animate-fade-up">{hero.eyebrow}</p>
        <h1 className="mt-6 animate-fade-up font-headline text-5xl font-extrabold leading-[1.02] tracking-tight text-white [animation-delay:120ms] sm:text-6xl lg:text-7xl">
          {hero.titleLead} <span className="text-gradient">{hero.titleAccent}</span>
        </h1>
        <p className="mt-6 max-w-xl animate-fade-up text-lg leading-relaxed text-[#b9c8da] [animation-delay:240ms]">
          {hero.intro}
        </p>

        <div className="mt-6 flex animate-fade-up flex-wrap items-center gap-2 [animation-delay:300ms]">
          <span className="mr-1 font-mono text-[11px] uppercase tracking-widest text-fog">Target roles</span>
          {targetRoles.map(role => (
            <span
              className="rounded-full border border-night-line bg-night-2/80 px-3 py-1 font-mono text-[11px] text-[#c7d6e8]"
              key={role}>
              {role}
            </span>
          ))}
        </div>

        <div className="mt-8 flex animate-fade-up flex-wrap gap-3 [animation-delay:380ms]">
          <a
            className="group inline-flex items-center gap-2 rounded-xl bg-teal px-6 py-3.5 font-headline text-sm font-bold text-night shadow-[0_0_40px_-8px_rgba(60,221,199,0.6)] transition hover:bg-teal-soft"
            href="#work">
            See the work
            <span aria-hidden className="transition group-hover:translate-x-1">
              →
            </span>
          </a>
          <a
            className="inline-flex items-center gap-2 rounded-xl border border-night-line px-6 py-3.5 font-headline text-sm font-bold text-white transition hover:border-teal/60 hover:bg-white/5"
            href="/David_Gao_Resume.pdf"
            rel="noopener noreferrer"
            target="_blank">
            View resume (PDF)
          </a>
          <a
            className="inline-flex items-center gap-2 rounded-xl border border-transparent px-4 py-3.5 font-headline text-sm font-bold text-fog transition hover:text-white"
            href="#contact">
            Get in touch
          </a>
        </div>

        <p className="mt-8 flex animate-fade-up items-center gap-3 text-sm text-fog [animation-delay:480ms]">
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-teal" />
          </span>
          {hero.status}
        </p>
      </div>

      <div className="min-w-0 animate-fade-up [animation-delay:300ms]">
        <EngineDiagram />
      </div>
    </div>
  </section>
));

export default Hero;
