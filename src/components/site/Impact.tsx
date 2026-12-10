import {FC, memo} from 'react';

import {stats} from '../../data/site';

const Impact: FC = memo(() => (
  <section className="border-b border-line bg-paper-2" id="impact">
    <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="eyebrow">Impact</p>
          <h2 className="section-title mt-2">By the Numbers</h2>
        </div>
        <p className="max-w-md text-sm text-ink-muted">
          Outcomes from automating certification infrastructure, grading, and candidate coaching at Strategy.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-3">
        {stats.map(stat => (
          <div className="bg-white px-6 py-7 md:px-8 md:py-8" key={stat.label}>
            <div className="font-headline text-3xl font-extrabold tabular-nums text-navy md:text-5xl">
              {stat.display}
            </div>
            <div className="mt-2 font-headline text-sm font-bold text-ink md:text-base">{stat.label}</div>
            <div className="mt-1 text-sm text-ink-muted">{stat.detail}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
));

export default Impact;
