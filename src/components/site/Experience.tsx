import classNames from 'classnames';
import {FC, memo} from 'react';

import {resume} from '../../data/site';

const Experience: FC = memo(() => (
  <section className="border-b border-line bg-white" id="experience">
    <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:py-24 lg:grid-cols-[1fr_2fr]">
      <div className="lg:sticky lg:top-24 lg:self-start">
        <p className="eyebrow">Experience</p>
        <h2 className="section-title mt-2">Work History</h2>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
          From early support and QA co-ops to freelance Python automation and six years building technical curriculum
          and certification platforms at Strategy.
        </p>
        <a
          className="mt-5 inline-flex items-center gap-1.5 font-headline text-sm font-bold text-navy transition hover:text-accent"
          href="/David_Gao_Resume.pdf"
          rel="noopener noreferrer"
          target="_blank">
          View full PDF resume <span aria-hidden>↗</span>
        </a>
      </div>

      <ol className="relative space-y-10 border-l border-line pl-8">
        {resume.experience.map((job, jobIndex) => (
          <li className="relative" key={job.company}>
            <span
              aria-hidden
              className={classNames(
                'absolute -left-[38px] top-1.5 h-3 w-3 rounded-full border-2',
                jobIndex === 0 ? 'border-navy bg-navy' : 'border-line-strong bg-white',
              )}
            />
            <h3 className="font-headline text-xl font-extrabold text-ink">
              {job.company}
              <span className="ml-2 text-sm font-normal text-ink-muted">{job.location}</span>
            </h3>
            <div className="mt-3 space-y-6">
              {job.roles.map(role => (
                <div key={role.title}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <p className="font-headline font-bold text-navy">{role.title}</p>
                    <p className="font-mono text-xs text-ink-muted">
                      {role.start} – {role.end}
                    </p>
                  </div>
                  <ul className="mt-2.5 space-y-2">
                    {role.bullets.map(b => (
                      <li className="flex gap-3 text-sm leading-relaxed text-ink-2" key={b}>
                        <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-line-strong" />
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
