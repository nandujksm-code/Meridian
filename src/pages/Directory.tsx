import { useEffect, useMemo, useRef } from 'react';
import { useSearchParams } from 'react-router';
import { ImageDown, Search, Star, X } from 'lucide-react';
import OutletCard, { AccessBadge } from '@/components/OutletCard';
import {
  ACCESS_LABEL,
  ACCESS_ORDER,
  LANGUAGE_LABEL,
  REGION_ORDER,
  countryName,
  regionOf,
  type Access,
  type Outlet,
} from '@/data/common';
import { tabById, type TabId } from '@/tabs';
import { useStarred } from '@/lib/storage';

const FILTER_KEYS = ['q', 'access', 'region', 'country', 'type', 'lang', 'focus', 'oa', 'starred'] as const;

const byPlace = (a: Outlet, b: Outlet) =>
  REGION_ORDER.indexOf(regionOf(a.country)) - REGION_ORDER.indexOf(regionOf(b.country)) ||
  countryName(a.country).localeCompare(countryName(b.country)) ||
  a.name.localeCompare(b.name);

export default function Directory({ tabId }: { tabId: TabId }) {
  const tab = tabById(tabId);
  const outlets = tab.outlets;
  const [params, setParams] = useSearchParams();
  const { starred, toggle } = useStarred();
  const searchRef = useRef<HTMLInputElement>(null);

  const get = (k: string) => params.get(k) ?? '';
  const query = get('q');
  const access = get('access');
  const region = get('region');
  const country = get('country');
  const type = get('type');
  const lang = get('lang');
  const focus = get('focus');
  const oa = get('oa') === '1';
  const onlyStarred = get('starred') === '1';
  const group = (get('group') || tab.defaultGroup) as 'region' | 'type';

  const set = (patch: Record<string, string>) =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        for (const [k, v] of Object.entries(patch)) {
          if (v) next.set(k, v);
          else next.delete(k);
        }
        return next;
      },
      { replace: true },
    );

  useEffect(() => {
    document.title = `${tab.label} — Meridian`;
  }, [tab.label]);

  // "/" focuses search
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (e.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName)) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const key = (o: Outlet) => `${tab.id}:${o.id}`;
  const starredCount = outlets.filter((o) => starred.has(key(o))).length;
  const hasOpenAccess = outlets.some((o) => o.openAccess);
  const countryCount = new Set(outlets.map((o) => o.country).filter((c) => c !== 'INT')).size;

  const countryOptions = useMemo(
    () =>
      Array.from(new Set(outlets.map((o) => o.country)))
        .filter((c) => !region || regionOf(c) === region)
        .sort((a, b) => countryName(a).localeCompare(countryName(b))),
    [outlets, region],
  );

  const languages = useMemo(
    () =>
      Array.from(new Set(outlets.map((o) => o.lang))).sort((a, b) =>
        (LANGUAGE_LABEL[a] ?? a).localeCompare(LANGUAGE_LABEL[b] ?? b),
      ),
    [outlets],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return outlets.filter(
      (o) =>
        (!access || o.access === access) &&
        (!region || regionOf(o.country) === region) &&
        (!country || o.country === country) &&
        (!type || o.type === type) &&
        (!lang || o.lang === lang) &&
        (!focus || o.focus?.includes(focus)) &&
        (!oa || o.openAccess) &&
        (!onlyStarred || starred.has(`${tab.id}:${o.id}`)) &&
        (!q ||
          [o.name, countryName(o.country), tab.typeLabel[o.type], o.note ?? '', ...(o.focus ?? []).map((f) => tab.focusLabel?.[f] ?? f)]
            .join(' ')
            .toLowerCase()
            .includes(q)),
    );
  }, [outlets, tab, query, access, region, country, type, lang, focus, oa, onlyStarred, starred]);

  const groups = useMemo(() => {
    if (group === 'type') {
      return Object.keys(tab.typeLabel)
        .map((t) => ({ id: t, title: tab.typeLabel[t], items: filtered.filter((o) => o.type === t).sort(byPlace) }))
        .filter((g) => g.items.length > 0);
    }
    return REGION_ORDER.map((r) => ({
      id: r,
      title: r,
      items: filtered.filter((o) => regionOf(o.country) === r).sort(byPlace),
    })).filter((g) => g.items.length > 0);
  }, [filtered, group, tab]);

  const filtersActive = FILTER_KEYS.some((k) => params.has(k));
  const clear = () => set(Object.fromEntries(FILTER_KEYS.map((k) => [k, ''])));
  const [noun1, nounN] = tab.noun;

  return (
    <>
      <div className="border-b border-hairline">
        <div
          className={`mx-auto max-w-6xl px-4 pb-10 pt-12 sm:pt-14 ${
            tab.feature ? 'grid items-start gap-10 lg:grid-cols-[1fr_380px]' : ''
          }`}
        >
          <div>
            <p className="font-mono-label text-[12px] uppercase tracking-[0.2em] text-brand-deep">
              {outlets.length} {nounN} · {countryCount} countries
            </p>
            <h1 className="font-serif-display mt-5 max-w-3xl text-[clamp(2.4rem,6vw,4.2rem)] font-medium leading-[1.02] tracking-[-0.025em] text-ink">
              {tab.heroTop}
              <br />
              <em className="text-brand-deep">{tab.heroEm}</em>
            </h1>
            <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-ink-soft">{tab.blurb}</p>
            <dl className="mt-8 grid max-w-3xl gap-3 sm:grid-cols-3">
              {ACCESS_ORDER.map((a) => (
                <div key={a} className="rounded-lg border border-hairline bg-white/50 p-3.5">
                  <dt>
                    <AccessBadge access={a} />
                  </dt>
                  <dd className="mt-2 text-[13.5px] leading-relaxed text-ink-soft">{tab.accessHelp[a]}</dd>
                </div>
              ))}
            </dl>
          </div>
          {tab.feature && <tab.feature />}
        </div>
      </div>

      <div className="z-20 border-b border-hairline bg-cream/95 backdrop-blur-sm lg:sticky lg:top-0">
        <div className="mx-auto max-w-6xl space-y-3 px-4 py-3">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="relative lg:w-72">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint"
                aria-hidden
              />
              <input
                ref={searchRef}
                type="search"
                value={query}
                onChange={(e) => set({ q: e.target.value })}
                placeholder={`Search ${nounN}, countries, topics…  ( / )`}
                aria-label={`Search ${nounN}`}
                className="w-full rounded-full border border-hairline bg-white/70 py-2 pl-9 pr-9 text-[14px] text-ink placeholder:text-ink-faint focus:border-brand-deep focus:outline-none"
              />
              {query && (
                <button
                  onClick={() => set({ q: '' })}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-faint hover:text-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div
              role="group"
              aria-label="Quick filters"
              className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:overflow-visible lg:px-0 lg:pb-0"
            >
              <Chip label="All" active={!access} onClick={() => set({ access: '' })} />
              {ACCESS_ORDER.map((a: Access) => (
                <Chip
                  key={a}
                  label={ACCESS_LABEL[a]}
                  active={access === a}
                  onClick={() => set({ access: access === a ? '' : a })}
                />
              ))}
              <Chip
                label={`Starred${starredCount ? ` (${starredCount})` : ''}`}
                icon={<Star className={`h-3.5 w-3.5 ${onlyStarred ? 'fill-current' : ''}`} aria-hidden />}
                active={onlyStarred}
                onClick={() => set({ starred: onlyStarred ? '' : '1' })}
              />
              {hasOpenAccess && (
                <Chip
                  label="Open Access"
                  icon={<ImageDown className="h-3.5 w-3.5" aria-hidden />}
                  active={oa}
                  onClick={() => set({ oa: oa ? '' : '1' })}
                />
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:flex lg:flex-wrap lg:items-center">
            <Select
              label="Region"
              value={region}
              onChange={(v) => set({ region: v, country: '' })}
              options={[['', 'All regions'], ...REGION_ORDER.map((r) => [r, r] as [string, string])]}
            />
            <Select
              label="Country"
              value={country}
              onChange={(v) => set({ country: v })}
              options={[['', 'All countries'], ...countryOptions.map((c) => [c, countryName(c)] as [string, string])]}
            />
            <Select
              label="Type"
              value={type}
              onChange={(v) => set({ type: v })}
              options={[['', 'All types'], ...Object.entries(tab.typeLabel)]}
            />
            {tab.focusLabel && (
              <Select
                label="Focus"
                value={focus}
                onChange={(v) => set({ focus: v })}
                options={[['', 'All focuses'], ...Object.entries(tab.focusLabel)]}
              />
            )}
            <Select
              label="Language"
              value={lang}
              onChange={(v) => set({ lang: v })}
              options={[['', 'All languages'], ...languages.map((l) => [l, LANGUAGE_LABEL[l] ?? l] as [string, string])]}
            />
            <div className="col-span-2 flex items-center gap-3 sm:col-span-4 lg:col-span-1 lg:ml-auto">
              <div role="group" aria-label="Group by" className="flex rounded-full border border-hairline p-0.5 text-[12.5px]">
                {(['region', 'type'] as const).map((g) => (
                  <button
                    key={g}
                    onClick={() => set({ group: g === tab.defaultGroup ? '' : g })}
                    aria-pressed={group === g}
                    className={`rounded-full px-3 py-1 font-medium capitalize ${
                      group === g ? 'bg-ink text-white' : 'text-ink-soft hover:text-ink'
                    }`}
                  >
                    By {g}
                  </button>
                ))}
              </div>
              <span aria-live="polite" className="font-mono-label text-[12px] text-ink-faint">
                {filtered.length} {filtered.length === 1 ? noun1 : nounN}
              </span>
              {filtersActive && (
                <button onClick={clear} className="text-[13px] font-medium text-brand-deep underline underline-offset-2">
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-6xl px-4 pb-8 pt-8">
        {groups.length === 0 ? (
          <div className="border-y border-hairline py-16 text-center">
            <p className="font-serif-display text-xl text-ink">
              {onlyStarred && starredCount === 0 ? 'Nothing starred yet — tap ☆ on any card.' : `No ${nounN} match those filters.`}
            </p>
            <button onClick={clear} className="mt-3 text-[14px] font-medium text-brand-deep underline underline-offset-2">
              Clear filters
            </button>
          </div>
        ) : (
          <div className="space-y-12">
            {groups.map((g) => (
              <section key={g.id} aria-labelledby={`g-${g.id}`}>
                <h2 id={`g-${g.id}`} className="mb-4 flex items-baseline gap-3 border-b border-hairline pb-2">
                  <span className="font-serif-display text-2xl font-medium tracking-[-0.01em] text-ink">{g.title}</span>
                  <span className="font-mono-label text-[12px] text-ink-faint">{g.items.length}</span>
                </h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {g.items.map((o) => (
                    <OutletCard
                      key={o.id}
                      outlet={o}
                      typeLabel={tab.typeLabel[o.type] ?? o.type}
                      accessHelp={tab.accessHelp[o.access]}
                      starred={starred.has(key(o))}
                      onToggleStar={() => toggle(key(o))}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </main>
    </>
  );
}

function Chip({
  label,
  active,
  onClick,
  icon,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
  icon?: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-4 py-2 text-[13px] font-medium transition-colors ${
        active
          ? 'border-ink bg-ink text-white'
          : 'border-hairline bg-transparent text-ink-soft hover:border-ink-faint hover:text-ink'
      }`}
    >
      {icon}
      {label}
    </button>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: Array<[string, string]>;
}) {
  return (
    <label className="block">
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-full border border-hairline bg-white/70 px-3.5 py-2 text-[13.5px] text-ink focus:border-brand-deep focus:outline-none lg:w-auto"
      >
        {options.map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </select>
    </label>
  );
}
