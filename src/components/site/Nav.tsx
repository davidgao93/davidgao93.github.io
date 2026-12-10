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
    const onScroll = () => setScrolled(window.scrollY > 16);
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
        'fixed inset-x-0 top-0 z-40 transition-colors duration-200',
        scrolled || menuOpen
          ? 'border-b border-line bg-paper/95 backdrop-blur'
          : 'border-b border-transparent bg-paper/80 backdrop-blur',
      )}>
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a className="group flex items-center gap-3" href="#top" onClick={closeMenu}>
          <span className="grid h-8 w-8 place-items-center rounded-md bg-navy font-headline text-xs font-extrabold tracking-wide text-white transition group-hover:bg-navy-dark">
            DG
          </span>
          <span className="hidden font-headline text-sm font-bold text-ink sm:block">David Gao</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {sections.map(({id, label}) => (
            <li key={id}>
              <a
                className={classNames(
                  'rounded-md px-3 py-2 text-sm font-medium transition-colors',
                  active === id ? 'text-navy' : 'text-ink-muted hover:text-ink',
                )}
                href={`#${id}`}>
                {label}
                <span
                  className={classNames(
                    'mx-auto mt-0.5 block h-0.5 rounded-full bg-accent transition-all duration-200',
                    active === id ? 'w-full' : 'w-0',
                  )}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            aria-label="Search resume"
            className="hidden items-center gap-2 rounded-lg border border-line bg-white px-2.5 py-1.5 font-mono text-xs text-ink-muted transition hover:border-line-strong hover:text-ink sm:flex"
            onClick={openCommandPalette}
            type="button">
            <span>Search</span>
            <kbd className="rounded bg-paper-2 px-1.5 py-0.5 text-[10px] text-ink-muted">{isMac ? '⌘' : 'Ctrl'} K</kbd>
          </button>
          <a
            className="rounded-lg bg-navy px-4 py-2 font-headline text-sm font-bold text-white transition hover:bg-navy-dark"
            href="/David_Gao_Resume.pdf"
            rel="noopener noreferrer"
            target="_blank">
            Resume
          </a>
          <button
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
            className="grid h-9 w-9 place-items-center rounded-lg text-ink md:hidden"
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
        <ul className="border-t border-line bg-white px-6 pb-6 pt-2 md:hidden">
          {sections.map(({id, label}) => (
            <li key={id}>
              <a className="block py-3 font-headline text-base font-bold text-ink" href={`#${id}`} onClick={closeMenu}>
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
