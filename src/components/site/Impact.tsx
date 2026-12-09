import {FC, memo, useEffect, useRef, useState} from 'react';

import {Stat, stats} from '../../data/site';
import {useInView, usePrefersReducedMotion} from '../../hooks/useSiteEffects';

const CountUp: FC<{stat: Stat; start: boolean}> = memo(({stat, start}) => {
  const reduced = usePrefersReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;
    if (reduced) {
      setValue(stat.value);
      return;
    }
    let frame = 0;
    const began = performance.now();
    const duration = 1600;
    const tick = (now: number) => {
      const t = Math.min(1, (now - began) / duration);
      const eased = 1 - Math.pow(1 - t, 4);
      setValue(Math.round(stat.value * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [start, reduced, stat.value]);

  return (
    <span className="tabular-nums">
      {stat.prefix}
      {value.toLocaleString('en-US')}
      {stat.suffix}
    </span>
  );
});

const Impact: FC = memo(() => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);

  return (
    <section className="relative border-y border-night-line/70 bg-night-2/60" id="impact">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end" data-reveal>
          <div>
            <p className="eyebrow">Impact</p>
            <h2 className="section-title mt-3">Measured in hours given back.</h2>
          </div>
          <p className="max-w-md text-fog">
            Automating the repetitive parts of teaching frees instructors for the parts that need a person.
          </p>
        </div>

        <div
          className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-night-line/70 lg:grid-cols-3"
          ref={ref}>
          {stats.map((stat, i) => (
            <div
              className="bg-night px-6 py-8 md:px-8 md:py-10"
              data-reveal
              key={stat.label}
              style={{['--delay' as string]: `${i * 70}ms`}}>
              <div className="font-headline text-4xl font-extrabold text-white md:text-6xl">
                <CountUp start={inView} stat={stat} />
              </div>
              <div className="mt-3 font-headline text-sm font-bold text-teal md:text-base">{stat.label}</div>
              <div className="mt-1 text-sm text-fog">{stat.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

export default Impact;
