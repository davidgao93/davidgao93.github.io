import {FC, memo} from 'react';

import {resume} from '../../data/site';

const Footer: FC = memo(() => (
  <footer className="border-t border-line bg-white">
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-7 text-xs text-ink-muted md:flex-row">
      <p>© 2026 {resume.basics.name}</p>
      <p className="font-mono">
        <a className="text-navy hover:text-accent" href="/resume.json" rel="noopener noreferrer" target="_blank">
          resume.json
        </a>{' '}
        ·{' '}
        <a className="text-navy hover:text-accent" href="/llms.txt" rel="noopener noreferrer" target="_blank">
          llms.txt
        </a>
      </p>
    </div>
  </footer>
));

export default Footer;
