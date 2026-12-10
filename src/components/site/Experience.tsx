import classNames from 'classnames';
import {FC, memo} from 'react';

import {resume} from '../../data/site';

const Experience: FC = memo(() => (
  <section className="relative border-t border-night-line/70 bg-night-2/40" id="experience">
    <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:py-32 lg:grid-cols-[1fr_2fr]">
      <div className="lg:sticky lg:top-28 lg:self-start" data-reveal>
        <p className="eyebrow">Experience</p>
        <h2 className="section-title mt-3">From help desk to building the platform.</h2>
        <p className="mt-4 text-fog">
          Support, testing and freelance automation taught me how systems break and how people learn them.
        </p>
        <a
          className="mt-6 inline-flex items-center gap-2 font-headline text-sm font-bold text-teal hover:text-teal-soft"
          href="/David_Gao_Resume.pdf"
          rel="noopener noreferrer"
          target="_blank">
          Download the full resume <span aria-hidden>↓</span>
        </a>
      </div>

      <ol className="relative space-y-10 border-l border-night-line pl-8">
        {resume.experience.map((job, jobIndex) => (
          <li className="relative" data-reveal key={job.company}>
            <span
              aria-hidden
              className={classNames(
                'absolute -left-[39px] top-1.5 h-3.5 w-3.5 rounded-full border-2',
                jobIndex === 0
                  ? 'border-teal bg-teal shadow-[0_0_16px_rgba(60,221,199,0.7)]'
                  : 'border-night-line bg-night',
              )}
            />
            <h3 className="font-headline text-xl font-extrabold text-white">
              {job.company}
              <span className="ml-2 text-sm font-normal text-fog">{job.location}</span>
            </h3>
            <div className="mt-3 space-y-6">
              {job.roles.map(role => (
                <div key={role.title}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <p className="font-headline font-bold text-teal">{role.title}</p>
                    <p className="font-mono text-xs text-fog">
                      {role.start} – {role.end}
                    </p>
                  </div>
                  <ul className="mt-3 space-y-2.5">
                    {role.bullets.map(b => (
                      <li className="flex gap-3 leading-relaxed text-[#b9c8da]" key={b}>
                        <span aria-hidden className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-fog" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
));

export default Experience;
