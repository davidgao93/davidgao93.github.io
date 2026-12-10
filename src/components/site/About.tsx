import Image from 'next/image';
import {FC, memo} from 'react';

import {about, testimonials} from '../../data/site';
import profilePic from '../../images/profilepic.jpg';

const facts = [
  {label: 'Based in', value: 'Fairfax, Virginia (Remote or NoVA)'},
  {label: 'Work authorization', value: 'US & Canadian citizen'},
  {label: 'Strength', value: 'Builder-first (labs, grading & cloud tooling)'},
  {label: 'Languages', value: 'English, French, Mandarin'},
];

const About: FC = memo(() => (
  <section className="border-b border-line bg-white" id="about">
    <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
      <div className="grid items-start gap-12 lg:grid-cols-[280px_1fr]">
        <div className="mx-auto w-56 lg:w-full">
          <Image
            alt="Portrait of David Gao"
            className="aspect-square w-full rounded-2xl border border-line object-cover shadow-sm"
            placeholder="blur"
            priority={false}
            sizes="(min-width: 1024px) 280px, 224px"
            src={profilePic}
          />
        </div>

        <div>
          <p className="eyebrow">About</p>
          <h2 className="section-title mt-2">Background</h2>
          {about.paragraphs.map(p => (
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-2" key={p}>
              {p}
            </p>
          ))}
          <dl className="mt-8 grid max-w-2xl gap-x-8 gap-y-4 sm:grid-cols-2">
            {facts.map(f => (
              <div className="border-t border-line pt-3" key={f.label}>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">{f.label}</dt>
                <dd className="mt-1 text-sm font-medium text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="mt-16 border-t border-line pt-12">
        <h3 className="font-headline text-sm font-bold uppercase tracking-wider text-ink-muted">What colleagues say</h3>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {testimonials.map(t => (
            <figure className="flex flex-col rounded-xl border border-line bg-paper p-6" key={t.name}>
              <blockquote className="flex-1 text-sm leading-relaxed text-ink-2">“{t.text}”</blockquote>
              <figcaption className="mt-5 border-t border-line pt-3">
                <div className="font-headline text-sm font-bold text-ink">{t.name}</div>
                <div className="mt-0.5 font-mono text-xs text-ink-muted">{t.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  </section>
));

export default About;
