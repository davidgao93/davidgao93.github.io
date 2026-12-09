import {Dialog, Transition} from '@headlessui/react';
import {FC, Fragment, memo, useCallback, useEffect, useState} from 'react';

import {moreWork, Project, projects} from '../../data/site';
import {onSpotlightMove} from '../../hooks/useSiteEffects';
import ProjectVisual from './ProjectVisual';

const ProjectCard: FC<{project: Project; index: number; onOpen: (id: string) => void}> = memo(
  ({project, index, onOpen}) => {
    const open = useCallback(() => onOpen(project.id), [onOpen, project.id]);
    return (
      <article
        className="spotlight group flex flex-col rounded-2xl bg-night-2/70 p-6 transition hover:bg-night-2"
        data-reveal
        onPointerMove={onSpotlightMove}
        style={{['--delay' as string]: `${(index % 2) * 90}ms`}}>
        <ProjectVisual visual={project.visual} />
        <div className="mt-6 flex items-center gap-3">
          <span className="eyebrow">{project.kicker}</span>
          {project.status && (
            <span className="rounded-full border border-[#febc2e]/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#febc2e]">
              {project.status}
            </span>
          )}
        </div>
        <h3 className="mt-2 font-headline text-2xl font-extrabold text-white">{project.title}</h3>
        <p className="mt-3 flex-1 leading-relaxed text-[#b9c8da]">{project.summary}</p>
        <p className="mt-4 border-l-2 border-teal pl-3 text-sm text-white">{project.outcome}</p>
        <button
          className="mt-6 inline-flex w-fit items-center gap-2 font-headline text-sm font-bold text-teal transition hover:text-teal-soft"
          onClick={open}
          type="button">
          Read the case study
          <span aria-hidden className="transition group-hover:translate-x-1">
            →
          </span>
        </button>
      </article>
    );
  },
);

const CaseStudy: FC<{project: Project | null; onClose: () => void}> = memo(({project, onClose}) => {
  // Keep the last project rendered while the dialog animates out.
  const [shown, setShown] = useState<Project | null>(project);
  useEffect(() => {
    if (project) setShown(project);
  }, [project]);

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
                    <div className="flex items-start justify-between gap-6">
                      <div>
                        <p className="eyebrow">{shown.kicker}</p>
                        <Dialog.Title className="mt-2 font-headline text-3xl font-extrabold text-white">
                          {shown.title}
                        </Dialog.Title>
                      </div>
                      <button
                        aria-label="Close"
                        className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-night-line text-fog transition hover:text-white"
                        onClick={onClose}
                        type="button">
                        ✕
                      </button>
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

                    <div className="mt-8 rounded-xl border border-teal/30 bg-teal/5 p-5">
                      <h4 className="font-headline text-sm font-bold uppercase tracking-widest text-teal">Outcome</h4>
                      <p className="mt-2 text-white">{shown.outcome}</p>
                    </div>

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

const Work: FC = memo(() => {
  const [openId, setOpenId] = useState<string | null>(null);
  const close = useCallback(() => {
    setOpenId(null);
    // Drop a #case/... deep link so the same case study can be reopened later.
    if (window.location.hash.startsWith('#case/')) {
      window.history.replaceState(null, '', `${window.location.pathname}#work`);
    }
  }, []);
  const open = useCallback((id: string) => setOpenId(id), []);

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
          <h3 className="font-headline text-sm font-bold uppercase tracking-widest text-fog">More work</h3>
          <ul className="mt-4 grid gap-4 md:grid-cols-3">
            {moreWork.map(item => (
              <li key={item.title}>
                <a
                  className="group block h-full rounded-xl border border-night-line p-5 transition hover:border-teal/50 hover:bg-night-2/60"
                  href={item.href}
                  rel="noreferrer"
                  target="_blank">
                  <span className="flex items-center justify-between font-headline font-bold text-white">
                    {item.title}
                    <span aria-hidden className="text-fog transition group-hover:text-teal">
                      ↗
                    </span>
                  </span>
                  <span className="mt-2 block text-sm text-fog">{item.detail}</span>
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
