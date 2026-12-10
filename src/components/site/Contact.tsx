import {FC, memo, useCallback, useState} from 'react';

import {hero, resume, resumeFiles, socials} from '../../data/site';
import GithubIcon from '../Icon/GithubIcon';
import LinkedInIcon from '../Icon/LinkedInIcon';

const Contact: FC = memo(() => {
  const {email} = resume.basics;
  const [copied, setCopied] = useState(false);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }, [email]);

  return (
    <section className="relative overflow-hidden" id="contact">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-teal/10 blur-[140px]"
      />

      <div className="relative mx-auto max-w-4xl px-6 py-28 text-center md:py-36">
        <div data-reveal>
          <p className="eyebrow">Contact</p>
          <h2 className="mt-4 font-headline text-5xl font-extrabold tracking-tight text-white md:text-7xl">
            Let’s build something <span className="text-gradient">people learn from.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-fog">
            {hero.status}. Education engineering, developer enablement, solutions engineering, and internal tooling
            roles are all a great fit.
          </p>
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row" data-reveal>
          <a
            className="rounded-xl bg-teal px-7 py-4 font-headline font-bold text-night shadow-[0_0_40px_-8px_rgba(60,221,199,0.6)] transition hover:bg-teal-soft"
            href={`mailto:${email}`}>
            {email}
          </a>
          <button
            className="rounded-xl border border-night-line px-5 py-4 font-mono text-sm text-white transition hover:border-teal/60"
            onClick={copyEmail}
            type="button">
            <span aria-live="polite">{copied ? 'Copied ✓' : 'Copy email'}</span>
          </button>
        </div>

        <div className="mt-6 flex justify-center gap-3" data-reveal>
          <a
            aria-label="LinkedIn"
            className="grid h-12 w-12 place-items-center rounded-xl border border-night-line text-fog transition hover:border-teal/60 hover:text-white"
            href={socials.linkedin}
            rel="noopener noreferrer"
            target="_blank">
            <LinkedInIcon className="h-5 w-5" />
          </a>
          <a
            aria-label="GitHub"
            className="grid h-12 w-12 place-items-center rounded-xl border border-night-line text-fog transition hover:border-teal/60 hover:text-white"
            href={socials.github}
            rel="noopener noreferrer"
            target="_blank">
            <GithubIcon className="h-5 w-5" />
          </a>
        </div>

        <div className="mx-auto mt-16 max-w-3xl" data-reveal>
          <h3 className="font-headline text-sm font-bold uppercase tracking-widest text-fog">Resume, in any format</h3>
          <ul className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
            {resumeFiles.map(file => (
              <li key={file.href}>
                <a
                  className="group block rounded-xl border border-night-line bg-night-2/60 p-4 text-left transition hover:border-teal/60"
                  download={file.download ? true : undefined}
                  href={file.href}
                  rel={file.download ? undefined : 'noopener noreferrer'}
                  target={file.download ? undefined : '_blank'}>
                  <span className="flex items-center justify-between font-headline font-bold text-white">
                    {file.label}
                    <span aria-hidden className="text-fog transition group-hover:translate-y-0.5 group-hover:text-teal">
                      {file.download ? '↓' : '↗'}
                    </span>
                  </span>
                  <span className="mt-1 block text-xs text-fog">{file.note}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
});

export default Contact;
