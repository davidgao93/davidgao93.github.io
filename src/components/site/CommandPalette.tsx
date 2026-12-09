import {Dialog} from '@headlessui/react';
import classNames from 'classnames';
import {FC, memo, useCallback, useEffect, useMemo, useRef, useState} from 'react';

import {projects, resume, resumeFiles, sections, socials} from '../../data/site';
import {OPEN_PALETTE_EVENT} from '../../hooks/useSiteEffects';

interface Command {
  id: string;
  group: string;
  label: string;
  hint?: string;
  run: () => void;
}

const go = (href: string) => {
  window.location.href = href;
};

const CommandPalette: FC = memo(() => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const commands = useMemo<Command[]>(
    () => [
      ...sections.map(s => ({id: `go-${s.id}`, group: 'Go to', label: s.label, run: () => go(`#${s.id}`)})),
      ...projects.map(p => ({
        id: `case-${p.id}`,
        group: 'Case studies',
        label: p.title,
        hint: p.kicker,
        run: () => go(`#case/${p.id}`),
      })),
      ...resumeFiles.map(f => ({
        id: `file-${f.label}`,
        group: 'Resume',
        label: `Download resume (${f.label})`,
        hint: f.note,
        run: () => go(f.href),
      })),
      {
        id: 'copy-email',
        group: 'Contact',
        label: 'Copy email address',
        hint: resume.basics.email,
        run: () => void navigator.clipboard?.writeText(resume.basics.email),
      },
      {id: 'email', group: 'Contact', label: 'Send an email', run: () => go(`mailto:${resume.basics.email}`)},
      {id: 'linkedin', group: 'Contact', label: 'Open LinkedIn', run: () => window.open(socials.linkedin, '_blank')},
      {id: 'github', group: 'Contact', label: 'Open GitHub', run: () => window.open(socials.github, '_blank')},
    ],
    [],
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(c => `${c.group} ${c.label} ${c.hint ?? ''}`.toLowerCase().includes(q));
  }, [commands, query]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen(o => !o);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener('keydown', onKey);
    window.addEventListener(OPEN_PALETTE_EVENT, onOpen);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener(OPEN_PALETTE_EVENT, onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelected(0);
    }
  }, [open]);

  useEffect(() => setSelected(0), [query]);

  useEffect(() => {
    listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({block: 'nearest'});
  }, [selected]);

  const close = useCallback(() => setOpen(false), []);

  const runCommand = useCallback((command?: Command) => {
    if (!command) return;
    setOpen(false);
    // Let the dialog close before navigating so focus and scroll restore cleanly.
    window.setTimeout(command.run, 50);
  }, []);

  const onInputKey = useCallback(
    (event: React.KeyboardEvent<HTMLInputElement>) => {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        setSelected(s => Math.min(s + 1, results.length - 1));
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setSelected(s => Math.max(s - 1, 0));
      } else if (event.key === 'Enter') {
        event.preventDefault();
        runCommand(results[selected]);
      }
    },
    [results, selected, runCommand],
  );

  const onQueryChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => setQuery(event.target.value), []);

  let lastGroup = '';

  return (
    <Dialog className="relative z-50" initialFocus={inputRef} onClose={close} open={open}>
      <div aria-hidden className="fixed inset-0 bg-black/60 backdrop-blur-sm" />
      <div className="fixed inset-0 flex items-start justify-center p-4 pt-[12vh]">
        <Dialog.Panel className="w-full max-w-xl overflow-hidden rounded-2xl border border-night-line bg-night-2 shadow-2xl shadow-black/60">
          <Dialog.Title className="sr-only">Command menu</Dialog.Title>
          <div className="flex items-center gap-3 border-b border-night-line px-4">
            <span aria-hidden className="text-fog">
              ⌕
            </span>
            <input
              aria-activedescendant={results[selected] ? `cmd-${results[selected].id}` : undefined}
              aria-controls="command-list"
              aria-expanded
              className="h-14 w-full border-0 bg-transparent text-white placeholder:text-fog focus:outline-none focus:ring-0"
              onChange={onQueryChange}
              onKeyDown={onInputKey}
              placeholder="Jump to a section, open a case study, download the resume…"
              ref={inputRef}
              role="combobox"
              value={query}
            />
            <kbd className="rounded bg-night-3 px-1.5 py-0.5 font-mono text-[10px] text-fog">Esc</kbd>
          </div>
          <ul className="max-h-[50vh] overflow-y-auto p-2" id="command-list" ref={listRef} role="listbox">
            {results.length === 0 && <li className="px-3 py-6 text-center text-sm text-fog">No matches</li>}
            {results.map((command, i) => {
              const header = command.group !== lastGroup ? command.group : null;
              lastGroup = command.group;
              return (
                <li aria-selected={i === selected} id={`cmd-${command.id}`} key={command.id} role="option">
                  {header && (
                    <div className="px-3 pb-1 pt-3 font-mono text-[10px] uppercase tracking-widest text-fog">
                      {header}
                    </div>
                  )}
                  <button
                    className={classNames(
                      'flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm',
                      i === selected ? 'bg-teal/15 text-white' : 'text-[#c7d6e8]',
                    )}
                    onClick={() => runCommand(command)}
                    onMouseMove={() => setSelected(i)}
                    tabIndex={-1}
                    type="button">
                    <span>{command.label}</span>
                    {command.hint && <span className="ml-4 truncate text-xs text-fog">{command.hint}</span>}
                  </button>
                </li>
              );
            })}
          </ul>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
});

export default CommandPalette;
