import classNames from 'classnames';
import {FC, memo, useCallback, useEffect, useState} from 'react';

import {sections} from '../../data/site';
import {openCommandPalette} from '../../hooks/useSiteEffects';

const Nav: FC = memo(() => {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMac, setIsMac] = useState(false);

  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad/.test(navigator.platform));
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      {rootMargin: '-45% 0px -50% 0px'},
    );
    sections.forEach(({id}) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  const toggleMenu = useCallback(() => setMenuOpen(open => !open), []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <header
      className={classNames(
        'fixed inset-x-0 top-0 z-40 transition-all duration-300',
        scrolled || menuOpen ? 'glass border-b border-night-line/60' : 'border-b border-transparent',
      )}>
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a className="group flex items-center gap-3" href="#top" onClick={closeMenu}>
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-teal/10 font-headline text-sm font-extrabold text-teal ring-1 ring-teal/30 transition group-hover:bg-teal group-hover:text-night">
            DG
          </span>
          <span className="hidden font-headline text-sm font-bold text-white sm:block">David Gao</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {sections.map(({id, label}) => (
            <li key={id}>
              <a
                className={classNames(
                  'rounded-md px-3 py-2 text-sm transition-colors',
                  active === id ? 'text-white' : 'text-fog hover:text-white',
                )}
                href={`#${id}`}>
                {label}
                <span
                  className={classNames(
                    'mx-auto mt-0.5 block h-px bg-teal transition-all duration-300',
                    active === id ? 'w-full' : 'w-0',
                  )}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            aria-label="Open command menu"
            className="hidden items-center gap-2 rounded-lg border border-night-line px-3 py-1.5 font-mono text-xs text-fog transition hover:border-teal/50 hover:text-white sm:flex"
            onClick={openCommandPalette}
            type="button">
            <span>Search</span>
            <kbd className="rounded bg-night-3 px-1.5 py-0.5 text-[10px]">{isMac ? '⌘' : 'Ctrl'} K</kbd>
          </button>
          <a
            className="rounded-lg bg-teal px-4 py-2 font-headline text-sm font-bold text-night transition hover:bg-teal-soft"
            href="/David_Gao_Resume.pdf"
            rel="noopener noreferrer"
            target="_blank">
            Resume
          </a>
          <button
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
            className="grid h-9 w-9 place-items-center rounded-lg text-white md:hidden"
            onClick={toggleMenu}
            type="button">
            <span className="relative block h-3 w-5">
              <span
                className={classNames(
                  'absolute left-0 block h-0.5 w-5 bg-current transition',
                  menuOpen ? 'top-1.5 rotate-45' : 'top-0',
                )}
              />
              <span
                className={classNames(
                  'absolute left-0 block h-0.5 w-5 bg-current transition',
                  menuOpen ? 'top-1.5 -rotate-45' : 'top-3',
                )}
              />
            </span>
          </button>
        </div>
      </nav>

      {menuOpen && (
        <ul className="border-t border-night-line/60 px-6 pb-6 pt-2 md:hidden">
          {sections.map(({id, label}) => (
            <li key={id}>
              <a className="block py-3 font-headline text-lg font-bold text-white" href={`#${id}`} onClick={closeMenu}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
});

export default Nav;
