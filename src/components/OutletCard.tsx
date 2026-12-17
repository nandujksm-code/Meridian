import { ArrowUpRight, ImageDown, Lock, Star } from 'lucide-react';
import { ACCESS_LABEL, LANGUAGE_LABEL, countryName, type Access, type Outlet } from '@/data/common';

const ACCESS_STYLE: Record<Access, string> = {
  free: 'bg-[#e3efe8] text-[#24503c]',
  limited: 'bg-[#f6ecd0] text-[#6b4d0a]',
  subscription: 'bg-[#ece7df] text-[#4a4239]',
};

export function AccessBadge({ access, help }: { access: Access; help?: string }) {
  return (
    <span
      title={help}
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[12px] font-semibold ${ACCESS_STYLE[access]}`}
    >
      {access === 'subscription' && <Lock className="h-3 w-3" aria-hidden />}
      {ACCESS_LABEL[access]}
    </span>
  );
}

export function OpenAccessBadge() {
  return (
    <span
      title="Public-domain images can be downloaded free (CC0 or equivalent)"
      className="inline-flex items-center gap-1 rounded-full bg-brand-tint px-2.5 py-1 text-[12px] font-semibold text-brand-deep"
    >
      <ImageDown className="h-3 w-3" aria-hidden />
      Open Access
    </span>
  );
}

interface Props {
  outlet: Outlet;
  typeLabel: string;
  accessHelp: string;
  starred: boolean;
  onToggleStar: () => void;
}

export default function OutletCard({ outlet, typeLabel, accessHelp, starred, onToggleStar }: Props) {
  const lang = LANGUAGE_LABEL[outlet.lang] ?? outlet.lang;

  return (
    <article className="relative flex flex-col rounded-xl border border-hairline bg-white/60 p-5 transition-shadow hover:shadow-md">
      <div className="mb-2 flex items-start justify-between gap-3">
        <p className="font-mono-label text-[12px] uppercase tracking-[0.12em] text-brand-deep">
          {countryName(outlet.country)}
        </p>
        <button
          onClick={onToggleStar}
          aria-pressed={starred}
          aria-label={starred ? `Unstar ${outlet.name}` : `Star ${outlet.name}`}
          title={starred ? 'Starred' : 'Star'}
          className="relative z-10 -m-1.5 rounded-full p-1.5 text-ink-faint transition-colors hover:text-brand-deep"
        >
          <Star className={`h-4 w-4 ${starred ? 'fill-current text-brand' : ''}`} />
        </button>
      </div>
      <h3 className="mb-2">
        <a
          href={outlet.url}
          target="_blank"
          rel="noopener noreferrer"
          className="font-serif-display text-[20px] font-medium leading-snug tracking-[-0.01em] text-ink after:absolute after:inset-0 after:content-[''] hover:text-brand-deep"
        >
          {outlet.name}
          <ArrowUpRight className="mb-0.5 ml-1 inline h-4 w-4 text-ink-faint" aria-hidden />
          <span className="sr-only"> — opens in a new tab</span>
        </a>
      </h3>
      {outlet.note && <p className="mb-3 text-[13.5px] leading-relaxed text-ink-soft">{outlet.note}</p>}
      {outlet.links && outlet.links.length > 0 && (
        <ul className="relative z-10 mb-3 flex flex-wrap gap-1.5" aria-label={`More from ${outlet.name}`}>
          {outlet.links.map((l) => (
            <li key={l.url}>
              <a
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 rounded-md border border-hairline bg-cream px-2 py-1 text-[12.5px] font-medium text-ink-soft transition-colors hover:border-brand-deep hover:text-brand-deep"
              >
                {l.label}
                <ArrowUpRight className="h-3 w-3" aria-hidden />
              </a>
            </li>
          ))}
        </ul>
      )}
      <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2 pt-1">
        <AccessBadge access={outlet.access} help={accessHelp} />
        {outlet.openAccess && <OpenAccessBadge />}
        <span className="text-[13px] text-ink-soft">{typeLabel}</span>
        {outlet.lang !== 'en' && (
          <span className="rounded-full border border-hairline px-2 py-0.5 text-[12px] text-ink-soft">{lang}</span>
        )}
      </div>
    </article>
  );
}
