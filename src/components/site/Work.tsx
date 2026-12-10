import {Dialog, Transition} from '@headlessui/react';
import classNames from 'classnames';
import {FC, Fragment, memo, useCallback, useEffect, useState} from 'react';

import {FeedbackReportSample, moreWork, Project, projects, PublicWorkItem, SITE_URL} from '../../data/site';
import CaseStudyArchitecture from './CaseStudyArchitecture';

const ProjectCard: FC<{project: Project; onOpen: (id: string) => void}> = memo(({project, onOpen}) => {
  const open = useCallback(() => onOpen(project.id), [onOpen, project.id]);
  return (
    <article className="group relative flex cursor-pointer flex-col rounded-xl border border-line bg-paper p-6 transition hover:border-navy/40 hover:bg-white hover:shadow-sm">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-4">
        <div>
          <div className="font-headline text-2xl font-extrabold tracking-tight text-navy">{project.metric}</div>
          <div className="mt-0.5 font-mono text-[11px] text-ink-muted">{project.metricLabel}</div>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {project.status && (
            <span className="rounded border border-amber-300 bg-amber-50 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-amber-800">
              {project.status}
            </span>
          )}
          {project.badge && (
            <span className="rounded border border-accent-border bg-accent-soft px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-accent">
              {project.badge}
            </span>
          )}
        </div>
      </div>

      <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-ink-muted">{project.kicker}</p>
      <h3 className="mt-1.5 font-headline text-xl font-extrabold text-ink">
        <button className="text-left focus:outline-none" onClick={open} type="button">
          <span aria-hidden className="absolute inset-0 rounded-xl" />
          {project.title}
        </button>
      </h3>
      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-2">{project.summary}</p>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.stack.slice(0, 5).map(tool => (
          <span
            className="rounded border border-line bg-white px-2 py-0.5 font-mono text-[11px] text-ink-muted"
            key={tool}>
            {tool}
          </span>
        ))}
        {project.stack.length > 5 && (
          <span className="rounded px-1.5 py-0.5 font-mono text-[11px] text-ink-muted">
            +{project.stack.length - 5}
          </span>
        )}
      </div>

      <span
        aria-hidden
        className="mt-5 inline-flex w-fit items-center gap-1.5 font-headline text-sm font-bold text-navy transition group-hover:text-accent">
        Architecture &amp; case study
        <span className="transition group-hover:translate-x-0.5">→</span>
      </span>
    </article>
  );
});

const FeedbackSampleViewer: FC<{sample: FeedbackReportSample}> = memo(({sample}) => {
  const [tab, setTab] = useState<'email' | 'log'>('email');
  const showEmail = useCallback(() => setTab('email'), []);
  const showLog = useCallback(() => setTab('log'), []);

  return (
    <div className="mt-7 rounded-xl border border-line bg-paper p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
        <div>
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-accent">
            Real output sample
          </p>
          <p className="mt-1 font-headline text-sm font-bold text-ink">{sample.subject}</p>
        </div>
        <div className="flex rounded-lg border border-line bg-white p-0.5 font-mono text-xs" role="tablist">
          <button
            aria-selected={tab === 'email'}
            className={classNames(
              'rounded-md px-3 py-1.5 transition',
              tab === 'email' ? 'bg-navy font-semibold text-white' : 'text-ink-muted hover:text-ink',
            )}
            onClick={showEmail}
            role="tab"
            type="button">
            Generated email
          </button>
          <button
            aria-selected={tab === 'log'}
            className={classNames(
              'rounded-md px-3 py-1.5 transition',
              tab === 'log' ? 'bg-navy font-semibold text-white' : 'text-ink-muted hover:text-ink',
            )}
            onClick={showLog}
            role="tab"
            type="button">
            Grader input
          </button>
        </div>
      </div>

      {tab === 'email' ? (
        <div className="mt-4 max-h-96 space-y-5 overflow-y-auto pr-2 text-sm leading-relaxed text-ink-2">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line bg-white px-3.5 py-2 font-mono text-xs text-ink-muted">
            <span>Automated GPT-4o coaching report (anonymized)</span>
            <span className="rounded bg-navy-soft px-2 py-0.5 font-semibold text-navy">Score: {sample.score}</span>
          </div>

          <p>{sample.intro}</p>

          <div>
            <h5 className="font-headline text-xs font-bold uppercase tracking-wider text-navy">Overall Result</h5>
            <p className="mt-1.5">{sample.overall}</p>
          </div>

          {sample.sections.map(section => (
            <div className="space-y-3 border-t border-line pt-4" key={section.phase}>
              <h5 className="font-headline text-xs font-bold uppercase tracking-wider text-navy">{section.phase}</h5>
              {section.items.map(item => (
                <div className="rounded-lg border border-line bg-white p-3.5" key={item.title}>
                  <p className="font-headline font-bold text-ink">{item.title}</p>
                  {item.paragraphs.map(p => (
                    <p className="mt-1.5" key={p}>
                      {p}
                    </p>
                  ))}
                  {item.bullets && (
                    <ul className="mt-2 space-y-1 pl-4 text-ink-2">
                      {item.bullets.map(b => (
                        <li className="list-disc" key={b}>
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                  {item.closing && <p className="mt-2 text-ink">{item.closing}</p>}
                </div>
              ))}
            </div>
          ))}

          <div className="space-y-2 border-t border-line pt-4">
            <h5 className="font-headline text-xs font-bold uppercase tracking-wider text-navy">Next Steps</h5>
            <p>{sample.nextStepsIntro}</p>
            <ul className="space-y-1 pl-4 text-ink-2">
              {sample.nextSteps.map(step => (
                <li className="list-disc" key={step}>
                  {step}
                </li>
              ))}
            </ul>
            <p className="font-medium text-ink">{sample.nextStepsClosing}</p>
          </div>
        </div>
      ) : (
        <div className="mt-4 space-y-1.5 overflow-x-auto rounded-lg bg-[#0f172a] p-4 font-mono text-xs leading-6">
          <p className="mb-2 text-[10px] uppercase tracking-widest text-[#94a3b8]">
            Structured check summary passed to GPT-4o
          </p>
          {sample.inputLog.map(line => (
            <div
              className={classNames(
                line.startsWith('PASS') && 'text-[#34d399]',
                line.startsWith('FAIL') && 'text-[#f87171]',
                !/^(PASS|FAIL)/.test(line) && 'font-semibold text-white',
              )}
              key={line}>
              {line}
            </div>
          ))}
        </div>
      )}
    </div>
  );
});

const CaseStudy: FC<{project: Project | null; onClose: () => void}> = memo(({project, onClose}) => {
  const [shown, setShown] = useState<Project | null>(project);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (project) {
      setShown(project);
      setCopied(false);
    }
  }, [project]);

  const copyLink = useCallback(async () => {
    if (!shown) return;
    const url = `${SITE_URL}/#case/${shown.id}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures in restricted contexts.
    }
  }, [shown]);

  return (
    <Transition appear as={Fragment} show={!!project}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="duration-200 ease-out"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="duration-150 ease-in"
          leaveFrom="opacity-100"
          leaveTo="opacity-0">
          <div className="fixed inset-0 bg-ink/40 backdrop-blur-xs" />
        </Transition.Child>
        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-start justify-center p-4 md:items-center md:p-8">
            <Transition.Child
              as={Fragment}
              enter="duration-200 ease-out"
              enterFrom="opacity-0 translate-y-3"
              enterTo="opacity-100 translate-y-0"
              leave="duration-150 ease-in"
              leaveFrom="opacity-100"
              leaveTo="opacity-0 translate-y-2">
              <Dialog.Panel className="w-full max-w-3xl rounded-2xl border border-line bg-white p-6 shadow-xl md:p-10">
                {shown && (
                  <>
                    <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
                      <div>
                        <p className="eyebrow">
                          {shown.kicker} · {shown.metric}
                        </p>
                        <Dialog.Title className="mt-1.5 font-headline text-2xl font-extrabold text-ink md:text-3xl">
                          {shown.title}
                        </Dialog.Title>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          className="rounded-lg border border-line bg-paper px-3 py-1.5 font-mono text-xs text-ink-muted transition hover:border-navy hover:text-ink"
                          onClick={copyLink}
                          type="button">
                          <span aria-live="polite">{copied ? 'Copied ✓' : 'Copy link'}</span>
                        </button>
                        <button
                          aria-label="Close"
                          className="grid h-8 w-8 place-items-center rounded-lg border border-line text-ink-muted transition hover:border-navy hover:text-ink"
                          onClick={onClose}
                          type="button">
                          ✕
                        </button>
                      </div>
                    </div>

                    <h4 className="mt-6 font-headline text-xs font-bold uppercase tracking-wider text-ink-muted">
                      The problem
                    </h4>
                    <p className="mt-2 leading-relaxed text-ink-2">{shown.problem}</p>

                    <h4 className="mt-7 font-headline text-xs font-bold uppercase tracking-wider text-ink-muted">
                      What I built
                    </h4>
                    <ul className="mt-3 space-y-2.5">
                      {shown.built.map(item => (
                        <li className="flex gap-3 leading-relaxed text-ink-2" key={item}>
                          <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          {item}
                        </li>
                      ))}
                    </ul>

                    <CaseStudyArchitecture projectId={shown.id} />

                    {shown.sampleReport && <FeedbackSampleViewer sample={shown.sampleReport} />}

                    <div className="mt-7 rounded-xl border border-accent-border bg-accent-soft p-5">
                      <h4 className="font-headline text-xs font-bold uppercase tracking-wider text-accent">Outcome</h4>
                      <p className="mt-1.5 font-medium text-ink">{shown.outcome}</p>
                    </div>

                    {shown.repo && (
                      <a
                        className="group mt-5 flex items-center justify-between gap-4 rounded-xl border border-line bg-paper px-4 py-3.5 transition hover:border-navy hover:bg-white"
                        href={shown.repo.href}
                        rel="noopener noreferrer"
                        target="_blank">
                        <div>
                          <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-accent">
                            Open-source companion repo
                          </div>
                          <div className="mt-0.5 font-headline text-sm font-bold text-ink group-hover:text-navy">
                            {shown.repo.label}
                          </div>
                        </div>
                        <span aria-hidden className="font-mono text-xs font-semibold text-navy">
                          GitHub ↗
                        </span>
                      </a>
                    )}

                    <ul aria-label="Tools and technologies" className="mt-6 flex flex-wrap gap-2">
                      {shown.stack.map(tool => (
                        <li
                          className="rounded-md border border-line bg-paper px-2.5 py-1 font-mono text-xs text-ink-2"
                          key={tool}>
                          {tool}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
});

const kindBadge: Record<'Video' | 'Course' | 'GitHub', string> = {
  Video: 'border-accent-border bg-accent-soft text-accent',
  Course: 'border-navy/20 bg-navy-soft text-navy',
  GitHub: 'border-line bg-paper-2 text-ink-2',
};

const VideoCard: FC<{item: PublicWorkItem}> = memo(({item}) => {
  const [playing, setPlaying] = useState(false);
  const start = useCallback(() => setPlaying(true), []);
  const id = item.youtubeId;

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-line bg-paper">
      <div className="relative aspect-video w-full bg-[#0f172a]">
        {playing && id ? (
          <iframe
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={item.title}
          />
        ) : (
          <button
            aria-label={`Play video: ${item.title}`}
            className="group relative block h-full w-full overflow-hidden text-left focus:outline-none"
            onClick={start}
            type="button">
            {id && (
              <img
                alt={`Thumbnail for ${item.title}`}
                className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                loading="lazy"
                src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
              />
            )}
            <div className="absolute inset-0 bg-ink/25 transition group-hover:bg-ink/15" />
            <span className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-base text-navy shadow-md transition group-hover:scale-105 group-hover:bg-navy group-hover:text-white">
              <span aria-hidden className="translate-x-0.5">
                ▶
              </span>
            </span>
            <span className="absolute bottom-3 left-3 rounded bg-ink/80 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white">
              Play inline
            </span>
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-3">
          <span
            className={classNames(
              'inline-flex items-center gap-1 rounded border px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider',
              kindBadge[item.kind],
            )}>
            {item.kind}
          </span>
          <a
            className="font-mono text-xs text-ink-muted transition hover:text-navy"
            href={item.href}
            rel="noopener noreferrer"
            target="_blank">
            Watch on YouTube ↗
          </a>
        </div>
        <h4 className="mt-3 font-headline text-base font-bold text-ink">{item.title}</h4>
        <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{item.detail}</p>
      </div>
    </div>
  );
});

const videoItems = moreWork.filter(item => item.youtubeId);
const otherWorkItems = moreWork.filter(item => !item.youtubeId);

const Work: FC = memo(() => {
  const [openId, setOpenId] = useState<string | null>(null);
  const close = useCallback(() => {
    setOpenId(null);
    if (window.location.hash.startsWith('#case/')) {
      window.history.replaceState(null, '', `${window.location.pathname}#work`);
    }
  }, []);
  const open = useCallback((id: string) => {
    setOpenId(id);
    window.history.replaceState(null, '', `${window.location.pathname}#case/${id}`);
  }, []);

  useEffect(() => {
    const fromHash = () => {
      const match = window.location.hash.match(/^#case\/(.+)$/);
      if (match && projects.some(p => p.id === match[1])) {
        document.getElementById('work')?.scrollIntoView();
        setOpenId(match[1]);
      }
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);

  const current = projects.find(p => p.id === openId) ?? null;

  return (
    <section className="border-b border-line bg-white" id="work">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <div className="max-w-2xl">
          <p className="eyebrow">Selected Work</p>
          <h2 className="section-title mt-2">Case Studies</h2>
          <p className="mt-3 text-base text-ink-muted">
            Four projects from Strategy pairing hands-on technical training with the cloud and Python systems behind it.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {projects.map(project => (
            <ProjectCard key={project.id} onOpen={open} project={project} />
          ))}
        </div>

        <div className="mt-14 border-t border-line pt-12">
          <h3 className="font-headline text-sm font-bold uppercase tracking-wider text-ink-muted">
            Videos &amp; Open-Source Work
          </h3>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {videoItems.map(item => (
              <VideoCard item={item} key={item.title} />
            ))}
          </div>
          <ul className="mt-5 grid gap-4 md:grid-cols-2">
            {otherWorkItems.map(item => (
              <li key={item.title}>
                <a
                  className="group flex h-full flex-col rounded-xl border border-line bg-paper p-5 transition hover:border-navy/40 hover:bg-white"
                  href={item.href}
                  rel="noopener noreferrer"
                  target="_blank">
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={classNames(
                        'inline-flex items-center rounded border px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider',
                        kindBadge[item.kind],
                      )}>
                      {item.kind}
                    </span>
                    <span aria-hidden className="text-ink-muted transition group-hover:text-navy">
                      ↗
                    </span>
                  </div>
                  <span className="mt-3 font-headline text-base font-bold text-ink transition group-hover:text-navy">
                    {item.title}
                  </span>
                  <span className="mt-1.5 block text-sm leading-relaxed text-ink-muted">{item.detail}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <CaseStudy onClose={close} project={current} />
    </section>
  );
});

export default Work;
