import { useEffect, useRef } from 'react';
import { NavLink, useLocation } from 'react-router';
import { TABS } from '@/tabs';

export default function Masthead() {
  const nav = useRef<HTMLElement>(null);
  const { pathname } = useLocation();

  // On narrow screens the tab bar scrolls; keep the active tab visible.
  useEffect(() => {
    nav.current?.querySelector('[aria-current="page"]')?.scrollIntoView({ inline: 'center', block: 'nearest' });
  }, [pathname]);

  return (
    <header className="border-b border-hairline">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3">
        <NavLink to="/" className="font-mono-label text-[12px] uppercase tracking-[0.2em] text-ink">
          Meri<span className="text-brand-deep">dian</span>
        </NavLink>
        <nav ref={nav} aria-label="Sections" className="-mx-4 flex items-center gap-1 overflow-x-auto px-4 text-[13.5px] font-medium sm:mx-0 sm:px-0">
          {TABS.map((t) => (
            <NavLink
              key={t.id}
              to={t.path}
              className={({ isActive }) =>
                `inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 transition-colors ${
                  isActive ? 'bg-ink text-white' : 'text-ink-soft hover:bg-cream-2 hover:text-ink'
                }`
              }
            >
              <t.icon className="h-3.5 w-3.5" aria-hidden />
              {t.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
