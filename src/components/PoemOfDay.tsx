import { useEffect, useState } from 'react';
import FeatureCard from './FeatureCard';

// A public-domain sonnet (any 14-line poem) from PoetryDB. Same poem all day; "Another" picks at random.

interface Poem {
  title: string;
  author: string;
  lines: string[];
}

const API = 'https://poetrydb.org';

async function fetchPoem(pick: (n: number) => number, signal: AbortSignal): Promise<Poem> {
  const list: Array<{ title: string; author: string }> = await fetch(`${API}/linecount/14/author,title`, { signal }).then(
    (r) => r.json(),
  );
  if (!Array.isArray(list) || list.length === 0) throw new Error('No poems');
  const { title, author } = list[pick(list.length)];
  const found: Poem[] = await fetch(
    `${API}/title,author/${encodeURIComponent(title)};${encodeURIComponent(author)}/title,author,lines`,
    { signal },
  ).then((r) => r.json());
  const poem = Array.isArray(found) ? found.find((p) => p.title === title && p.author === author) ?? found[0] : null;
  if (!poem) throw new Error('Poem not found');
  return poem;
}

const today = () => Math.floor(Date.now() / 86_400_000);

export default function PoemOfDay() {
  // seed < 0 means "today"; otherwise a random draw
  const [seed, setSeed] = useState(-1);
  const [poem, setPoem] = useState<Poem | null>(null);
  const [status, setStatus] = useState<'loading' | 'ok' | 'error'>('loading');

  useEffect(() => {
    const ctrl = new AbortController();
    const pick = (n: number) => (seed < 0 ? (today() * 131) % n : Math.floor(seed * n));
    fetchPoem(pick, ctrl.signal)
      .then((p) => {
        setPoem(p);
        setStatus('ok');
      })
      .catch((e) => {
        if (e.name !== 'AbortError') setStatus('error');
      });
    return () => ctrl.abort();
  }, [seed]);

  return (
    <FeatureCard
      label={seed < 0 ? 'Poem of the day' : 'Random poem'}
      onAnother={() => {
        setStatus('loading');
        setSeed(Math.random());
      }}
      status={status}
      errorText="Couldn’t reach PoetryDB right now."
    >
      {poem && (
        <div className="px-5 py-4">
          <p className="font-serif-display text-[19px] font-medium leading-snug text-ink">{poem.title}</p>
          <p className="mt-0.5 text-[13px] text-ink-soft">{poem.author}</p>
          <div className="mt-3 max-h-[300px] overflow-y-auto font-serif-display text-[14.5px] leading-[1.6] text-ink-soft">
            {poem.lines.map((l, i) => (
              <p key={i} className={l.trim() ? '' : 'h-3'}>
                {l}
              </p>
            ))}
          </div>
          <p className="mt-3 text-[11.5px] text-ink-faint">Public domain · via PoetryDB</p>
        </div>
      )}
    </FeatureCard>
  );
}
