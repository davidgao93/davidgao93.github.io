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
  <section className="relative border-t border-night-line/70 bg-night-2/40" id="about">
    <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <div className="grid items-start gap-12 lg:grid-cols-[320px_1fr]">
        <div className="relative mx-auto w-64 lg:w-full" data-reveal>
          <div
            aria-hidden
            className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-teal/40 to-mist/10 blur-2xl"
          />
          <Image
            alt="Portrait of David Gao"
            className="relative aspect-square w-full rounded-3xl object-cover ring-1 ring-night-line"
            placeholder="blur"
            priority={false}
            sizes="(min-width: 1024px) 320px, 256px"
            src={profilePic}
          />
        </div>

        <div data-reveal>
          <p className="eyebrow">About</p>
          <h2 className="section-title mt-3">Teacher by trade, engineer by habit.</h2>
          {about.paragraphs.map(p => (
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#b9c8da]" key={p}>
              {p}
            </p>
          ))}
          <dl className="mt-8 grid max-w-2xl gap-x-8 gap-y-4 sm:grid-cols-2">
            {facts.map(f => (
              <div className="border-t border-night-line pt-3" key={f.label}>
                <dt className="font-mono text-[11px] uppercase tracking-widest text-fog">{f.label}</dt>
                <dd className="mt-1 text-white">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="mt-24" data-reveal>
        <h3 className="font-headline text-sm font-bold uppercase tracking-widest text-fog">What colleagues say</h3>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <figure
              className="flex flex-col rounded-2xl border border-night-line bg-night/60 p-6"
              data-reveal
              key={t.name}
              style={{['--delay' as string]: `${(i % 2) * 90}ms`}}>
              <span aria-hidden className="font-headline text-5xl leading-none text-teal/60">
                “
              </span>
              <blockquote className="-mt-3 flex-1 leading-relaxed text-[#c7d6e8]">{t.text}</blockquote>
              <figcaption className="mt-5 border-t border-night-line/60 pt-3">
                <div className="font-headline text-sm font-bold text-white">{t.name}</div>
                <div className="mt-0.5 font-mono text-xs text-fog">{t.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  </section>
));

export default About;
