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
    <section className="bg-paper-2" id="contact">
      <div className="mx-auto max-w-4xl px-6 py-20 text-center md:py-24">
        <p className="eyebrow">Contact</p>
        <h2 className="mt-2 font-headline text-3xl font-extrabold tracking-tight text-ink md:text-5xl">Get in touch</h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-ink-2">
          {hero.status}. Education engineering, developer enablement, solutions engineering, and internal tooling roles
          are all a great fit.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            className="rounded-lg bg-navy px-6 py-3.5 font-headline text-sm font-bold text-white transition hover:bg-navy-dark"
            href={`mailto:${email}`}>
            {email}
          </a>
          <button
            className="rounded-lg border border-line-strong bg-white px-5 py-3.5 font-mono text-xs font-medium text-ink transition hover:border-navy hover:text-navy"
            onClick={copyEmail}
            type="button">
            <span aria-live="polite">{copied ? 'Copied ✓' : 'Copy email'}</span>
          </button>
          <a
            aria-label="LinkedIn"
            className="grid h-11 w-11 place-items-center rounded-lg border border-line-strong bg-white text-ink-muted transition hover:border-navy hover:text-navy"
            href={socials.linkedin}
            rel="noopener noreferrer"
            target="_blank">
            <LinkedInIcon className="h-5 w-5" />
          </a>
          <a
            aria-label="GitHub"
            className="grid h-11 w-11 place-items-center rounded-lg border border-line-strong bg-white text-ink-muted transition hover:border-navy hover:text-navy"
            href={socials.github}
            rel="noopener noreferrer"
            target="_blank">
            <GithubIcon className="h-5 w-5" />
          </a>
        </div>

        <div className="mx-auto mt-14 max-w-3xl border-t border-line pt-10">
          <h3 className="font-headline text-xs font-bold uppercase tracking-wider text-ink-muted">Resume formats</h3>
          <ul className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
            {resumeFiles.map(file => (
              <li key={file.href}>
                <a
                  className="group block rounded-lg border border-line bg-white p-3.5 text-left transition hover:border-navy"
                  download={file.download ? true : undefined}
                  href={file.href}
                  rel={file.download ? undefined : 'noopener noreferrer'}
                  target={file.download ? undefined : '_blank'}>
                  <span className="flex items-center justify-between font-headline text-sm font-bold text-ink group-hover:text-navy">
                    {file.label}
                    <span aria-hidden className="text-ink-muted transition group-hover:text-navy">
                      {file.download ? '↓' : '↗'}
                    </span>
                  </span>
                  <span className="mt-0.5 block text-xs text-ink-muted">{file.note}</span>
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
