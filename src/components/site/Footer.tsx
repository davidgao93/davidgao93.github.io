import {FC, memo} from 'react';

import {resume} from '../../data/site';

const Footer: FC = memo(() => (
  <footer className="border-t border-night-line/70">
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-8 text-sm text-fog md:flex-row">
      <p>© 2026 {resume.basics.name}</p>
      <p className="font-mono text-xs">
        Built with Next.js and Tailwind ·{' '}
        <a className="text-teal hover:text-teal-soft" href="/resume.json" rel="noopener noreferrer" target="_blank">
          resume.json
        </a>{' '}
        ·{' '}
        <a className="text-teal hover:text-teal-soft" href="/llms.txt" rel="noopener noreferrer" target="_blank">
          llms.txt
        </a>
      </p>
    </div>
  </footer>
));

export default Footer;
