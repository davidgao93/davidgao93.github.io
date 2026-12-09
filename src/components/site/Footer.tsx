import {FC, memo} from 'react';

import {resume} from '../../data/site';

const Footer: FC = memo(() => (
  <footer className="border-t border-night-line/70">
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-8 text-sm text-fog md:flex-row">
      <p>
        © {new Date().getFullYear()} {resume.basics.name}
      </p>
      <p className="font-mono text-xs">
        Built with Next.js and Tailwind · content generated from{' '}
        <a className="text-teal hover:text-teal-soft" href="/resume.json">
          resume.json
        </a>
      </p>
    </div>
  </footer>
));

export default Footer;
