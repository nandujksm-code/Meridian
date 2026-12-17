import type { ReactNode } from 'react';
import { Shuffle } from 'lucide-react';

/** Frame for the hero "of the day" widgets on the Arts, Books and Food & Travel tabs. */
export default function FeatureCard({
  label,
  onAnother,
  status,
  errorText,
  children,
}: {
  label: string;
  onAnother: () => void;
  status: 'loading' | 'ok' | 'error';
  errorText: string;
  children: ReactNode;
}) {
  return (
    <figure className="overflow-hidden rounded-xl border border-hairline bg-white/60">
      <div className="flex items-center justify-between border-b border-hairline px-4 py-2.5">
        <p className="font-mono-label text-[11.5px] uppercase tracking-[0.16em] text-brand-deep">{label}</p>
        <button
          onClick={onAnother}
          className="inline-flex items-center gap-1 text-[12.5px] font-medium text-ink-soft hover:text-brand-deep"
        >
          <Shuffle className="h-3.5 w-3.5" aria-hidden />
          Another
        </button>
      </div>
      {status === 'error' ? (
        <p className="px-4 py-10 text-center text-[14px] text-ink-soft">{errorText}</p>
      ) : status === 'loading' ? (
        <div className="aspect-[4/3] animate-pulse bg-cream-2" aria-label="Loading" />
      ) : (
        children
      )}
    </figure>
  );
}
