import {Dialog, Transition} from '@headlessui/react';
import classNames from 'classnames';
import {FC, Fragment, memo, useCallback, useEffect, useState} from 'react';

import {FeedbackReportSample, moreWork, Project, projects, PublicWorkItem, SITE_URL} from '../../data/site';
import {onSpotlightMove} from '../../hooks/useSiteEffects';
import CaseStudyArchitecture from './CaseStudyArchitecture';
import ProjectVisual from './ProjectVisual';

const ProjectCard: FC<{project: Project; index: number; onOpen: (id: string) => void}> = memo(
  ({project, index, onOpen}) => {
    const open = useCallback(() => onOpen(project.id), [onOpen, project.id]);
    return (
      <article
        className="spotlight group relative flex cursor-pointer flex-col rounded-2xl bg-night-2/70 p-6 transition hover:bg-night-2"
        data-reveal
        onPointerMove={onSpotlightMove}
        style={{['--delay' as string]: `${(index % 2) * 90}ms`}}>
        <ProjectVisual visual={project.visual} />
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="eyebrow">{project.kicker}</span>
          {project.status && (
            <span className="rounded-full border border-[#febc2e]/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#febc2e]">
              {project.status}
            </span>
          )}
          {project.badge && (
            <span className="rounded-full border border-teal/40 bg-teal/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-teal">
              {project.badge}
            </span>
          )}
        </div>
        <h3 className="mt-2 font-headline text-2xl font-extrabold text-white">
          <button className="text-left focus:outline-none" onClick={open} type="button">
            <span aria-hidden className="absolute inset-0 rounded-2xl" />
            {project.title}
          </button>
        </h3>
        <p className="mt-3 flex-1 leading-relaxed text-[#b9c8da]">{project.summary}</p>
        <p className="mt-4 border-l-2 border-teal pl-3 text-sm text-white">{project.outcome}</p>
        <span
          aria-hidden
          className="mt-6 inline-flex w-fit items-center gap-2 font-headline text-sm font-bold text-teal transition group-hover:text-teal-soft">
          Read the case study
          <span className="transition group-hover:translate-x-1">→</span>
        </span>
      </article>
    );
  },
);

const FeedbackSampleViewer: FC<{sample: FeedbackReportSample}> = memo(({sample}) => {
  const [tab, setTab] = useState<'email' | 'log'>('email');
  const showEmail = useCallback(() => setTab('email'), []);
  const showLog = useCallback(() => setTab('log'), []);

  return (
    <div className="mt-8 rounded-xl border border-night-line bg-night/90 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-night-line pb-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-teal">Real output sample</p>
          <p className="mt-1 font-headline text-sm font-bold text-white">{sample.subject}</p>
        </div>
        <div className="flex rounded-lg border border-night-line bg-night-2 p-0.5 font-mono text-xs" role="tablist">
          <button
            aria-selected={tab === 'email'}
            className={classNames(
              'rounded-md px-3 py-1.5 transition',
              tab === 'email' ? 'bg-teal font-bold text-night' : 'text-fog hover:text-white',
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
              tab === 'log' ? 'bg-teal font-bold text-night' : 'text-fog hover:text-white',
            )}
            onClick={showLog}
            role="tab"
            type="button">
            Grader input
          </button>
        </div>
      </div>

      {tab === 'email' ? (
        <div className="mt-4 max-h-96 space-y-5 overflow-y-auto pr-2 text-sm leading-relaxed text-[#c7d6e8]">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-night-2 px-3.5 py-2.5 font-mono text-xs text-fog">
            <span>Automated GPT-4o coaching report (anonymized)</span>
            <span className="rounded bg-night-3 px-2 py-0.5 text-white">Score: {sample.score}</span>
          </div>

          <p>{sample.intro}</p>

          <div>
            <h5 className="font-headline text-xs font-bold uppercase tracking-widest text-teal">Overall Result</h5>
            <p className="mt-1.5">{sample.overall}</p>
          </div>

          {sample.sections.map(section => (
            <div className="space-y-4 border-t border-night-line/60 pt-4" key={section.phase}>
              <h5 className="font-headline text-xs font-bold uppercase tracking-widest text-teal">{section.phase}</h5>
              {section.items.map(item => (
                <div className="rounded-lg border border-night-line/60 bg-night-2/50 p-3.5" key={item.title}>
                  <p className="font-headline font-bold text-white">{item.title}</p>
                  {item.paragraphs.map(p => (
                    <p className="mt-1.5" key={p}>
                      {p}
                    </p>
                  ))}
                  {item.bullets && (
                    <ul className="mt-2 space-y-1 pl-4 text-[#b9c8da]">
                      {item.bullets.map(b => (
                        <li className="list-disc" key={b}>
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                  {item.closing && <p className="mt-2 text-[#dbe6f3]">{item.closing}</p>}
                </div>
              ))}
            </div>
          ))}

          <div className="space-y-2 border-t border-night-line/60 pt-4">
            <h5 className="font-headline text-xs font-bold uppercase tracking-widest text-teal">Next Steps</h5>
            <p>{sample.nextStepsIntro}</p>
            <ul className="space-y-1 pl-4 text-[#b9c8da]">
              {sample.nextSteps.map(step => (
                <li className="list-disc" key={step}>
                  {step}
                </li>
              ))}
            </ul>
            <p className="text-white">{sample.nextStepsClosing}</p>
          </div>
        </div>
      ) : (
        <div className="mt-4 space-y-1.5 overflow-x-auto rounded-lg bg-night-2 p-4 font-mono text-xs leading-6">
          <p className="mb-2 text-[10px] uppercase tracking-widest text-fog">
            Structured check summary passed to GPT-4o
          </p>
          {sample.inputLog.map(line => (
            <div
              className={classNames(
                line.startsWith('PASS') && 'text-teal',
                line.startsWith('FAIL') && 'text-[#ff8a7a]',
                !/^(PASS|FAIL)/.test(line) && 'font-bold text-white',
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
  // Keep the last project rendered while the dialog animates out.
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
          enter="duration-300 ease-out"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="duration-200 ease-in"
          leaveFrom="opacity-100"
          leaveTo="opacity-0">
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" />
        </Transition.Child>
        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-start justify-center p-4 md:items-center md:p-8">
            <Transition.Child
              as={Fragment}
              enter="duration-300 ease-out"
              enterFrom="opacity-0 translate-y-6 scale-[0.98]"
              enterTo="opacity-100 translate-y-0 scale-100"
              leave="duration-200 ease-in"
              leaveFrom="opacity-100"
              leaveTo="opacity-0 translate-y-4">
              <Dialog.Panel className="w-full max-w-3xl rounded-2xl border border-night-line bg-night-2 p-6 shadow-2xl shadow-black/60 md:p-10">
                {shown && (
                  <>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="eyebrow">{shown.kicker}</p>
                        <Dialog.Title className="mt-2 font-headline text-3xl font-extrabold text-white">
                          {shown.title}
                        </Dialog.Title>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          className="rounded-lg border border-night-line px-3 py-2 font-mono text-xs text-fog transition hover:border-teal/50 hover:text-white"
                          onClick={copyLink}
                          type="button">
                          <span aria-live="polite">{copied ? 'Link copied ✓' : 'Copy link'}</span>
                        </button>
                        <button
                          aria-label="Close"
                          className="grid h-9 w-9 place-items-center rounded-lg border border-night-line text-fog transition hover:text-white"
                          onClick={onClose}
                          type="button">
                          ✕
                        </button>
                      </div>
                    </div>

                    <div className="mt-6">
                      <ProjectVisual visual={shown.visual} />
                    </div>

                    <h4 className="mt-8 font-headline text-sm font-bold uppercase tracking-widest text-fog">
                      The problem
                    </h4>
                    <p className="mt-2 leading-relaxed text-[#c7d6e8]">{shown.problem}</p>

                    <h4 className="mt-8 font-headline text-sm font-bold uppercase tracking-widest text-fog">
                      What I built
                    </h4>
                    <ul className="mt-3 space-y-3">
                      {shown.built.map(item => (
                        <li className="flex gap-3 leading-relaxed text-[#c7d6e8]" key={item}>
                          <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                          {item}
                        </li>
                      ))}
                    </ul>

                    <CaseStudyArchitecture projectId={shown.id} />

                    {shown.sampleReport && <FeedbackSampleViewer sample={shown.sampleReport} />}

                    <div className="mt-8 rounded-xl border border-teal/30 bg-teal/5 p-5">
                      <h4 className="font-headline text-sm font-bold uppercase tracking-widest text-teal">Outcome</h4>
                      <p className="mt-2 text-white">{shown.outcome}</p>
                    </div>

                    {shown.repo && (
                      <a
                        className="group mt-5 flex items-center justify-between gap-4 rounded-xl border border-night-line bg-night/80 px-4 py-3.5 transition hover:border-teal/60 hover:bg-night"
                        href={shown.repo.href}
                        rel="noopener noreferrer"
                        target="_blank">
                        <div>
                          <div className="font-mono text-[10px] uppercase tracking-widest text-teal">
                            Open-source companion repo
                          </div>
                          <div className="mt-0.5 font-headline text-sm font-bold text-white group-hover:text-teal-soft">
                            {shown.repo.label}
                          </div>
                        </div>
                        <span aria-hidden className="font-mono text-sm text-fog transition group-hover:text-teal">
                          GitHub ↗
                        </span>
                      </a>
                    )}

                    <ul aria-label="Tools and technologies" className="mt-6 flex flex-wrap gap-2">
                      {shown.stack.map(tool => (
                        <li
                          className="rounded-full border border-night-line px-3 py-1 font-mono text-xs text-[#c7d6e8]"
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
  Video: 'border-teal/40 bg-teal/10 text-teal',
  Course: 'border-mist/40 bg-mist/10 text-mist',
  GitHub: 'border-night-line bg-night-3 text-[#c7d6e8]',
};

const VideoCard: FC<{item: PublicWorkItem}> = memo(({item}) => {
  const [playing, setPlaying] = useState(false);
  const start = useCallback(() => setPlaying(true), []);
  const id = item.youtubeId;

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-night-line bg-night-2/50">
      <div className="relative aspect-video w-full bg-night">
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
                className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                loading="lazy"
                src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/30 to-night/10 transition group-hover:via-night/20" />
            <span className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-teal/60 bg-night/80 text-lg text-teal shadow-[0_0_32px_rgba(60,221,199,0.45)] backdrop-blur transition group-hover:scale-110 group-hover:bg-teal group-hover:text-night">
              <span aria-hidden className="translate-x-0.5">
                ▶
              </span>
            </span>
            <span className="absolute bottom-3 left-3 rounded-full border border-teal/40 bg-night/80 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-teal backdrop-blur">
              Click to play inline
            </span>
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-3">
          <span
            className={classNames(
              'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider',
              kindBadge[item.kind],
            )}>
            <span aria-hidden>▶</span>
            {item.kind}
          </span>
          <a
            className="font-mono text-xs text-fog transition hover:text-teal"
            href={item.href}
            rel="noopener noreferrer"
            target="_blank">
            Watch on YouTube ↗
          </a>
        </div>
        <h4 className="mt-3 font-headline text-base font-bold text-white">{item.title}</h4>
        <p className="mt-1.5 text-sm leading-relaxed text-fog">{item.detail}</p>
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

  // Allow deep links such as /#case/cmc-course (also used by the command palette).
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
    <section className="relative" id="work">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div className="max-w-2xl" data-reveal>
          <p className="eyebrow">Selected work</p>
          <h2 className="section-title mt-3">Courses that teach. Systems that scale them.</h2>
          <p className="mt-4 text-lg text-fog">
            Four projects from Strategy, each pairing a learning problem with the software that solved it.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard index={i} key={project.id} onOpen={open} project={project} />
          ))}
        </div>

        <div className="mt-16" data-reveal>
          <h3 className="font-headline text-sm font-bold uppercase tracking-widest text-fog">
            Videos &amp; public work
          </h3>
          <div className="mt-4 grid gap-5 md:grid-cols-2">
            {videoItems.map(item => (
              <VideoCard item={item} key={item.title} />
            ))}
          </div>
          <ul className="mt-4 grid gap-4 md:grid-cols-2">
            {otherWorkItems.map(item => (
              <li key={item.title}>
                <a
                  className="group flex h-full flex-col rounded-xl border border-night-line bg-night-2/40 p-5 transition hover:border-teal/50 hover:bg-night-2/80"
                  href={item.href}
                  rel="noopener noreferrer"
                  target="_blank">
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={classNames(
                        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider',
                        kindBadge[item.kind],
                      )}>
                      {item.kind}
                    </span>
                    <span aria-hidden className="text-fog transition group-hover:text-teal">
                      ↗
                    </span>
                  </div>
                  <span className="mt-3 font-headline text-base font-bold text-white transition group-hover:text-teal-soft">
                    {item.title}
                  </span>
                  <span className="mt-1.5 block text-sm leading-relaxed text-fog">{item.detail}</span>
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
