import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import Masthead from '@/components/Masthead';
import { TABS } from '@/tabs';
import { setLastTab } from '@/lib/storage';

export default function Layout() {
  const { pathname } = useLocation();
  const matched = TABS.find((t) => pathname.startsWith(t.path));
  const tab = matched ?? TABS[0];

  // Accent colours come from [data-tab] on <html>, so the body background switches too.
  useEffect(() => {
    document.documentElement.dataset.tab = tab.id;
    if (matched) setLastTab(matched.id);
  }, [tab.id, matched]);

  return (
    <div className="min-h-screen bg-cream">
      <a
        href="#content"
        onClick={(e) => {
          e.preventDefault();
          const el = document.getElementById('content');
          el?.focus();
          el?.scrollIntoView();
        }}
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-ink focus:px-3 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Masthead />
      <div id="content" tabIndex={-1} className="outline-none">
        <Outlet />
      </div>
      <footer className="mt-16 border-t border-hairline">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-6 font-mono-label text-[11.5px] text-ink-faint">
          <span>
            Meri<span className="text-brand-deep">dian</span> · personal edition
          </span>
          <span>
            {TABS.map((t) => `${t.outlets.length} ${t.label.toLowerCase()}`).join(' · ')}
          </span>
        </div>
      </footer>
    </div>
  );
}
