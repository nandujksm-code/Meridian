import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import FeatureCard from './FeatureCard';

// A public-domain painting from the Cleveland Museum of Art's Open Access API (CC0).
// Same painting all day; "Another" picks a random one.
// (The Art Institute of Chicago API works too, but its image server is behind bot protection.)

interface Artwork {
  title: string;
  artist: string;
  date: string;
  culture: string;
  url: string;
  image: string;
}

// ~3,900 CC0 paintings with images; stay a little under so the offset is always valid.
const POOL = 3800;

async function fetchArtwork(skip: number, signal: AbortSignal): Promise<Artwork> {
  const params = new URLSearchParams({
    cc0: '1',
    has_image: '1',
    type: 'Painting',
    limit: '1',
    skip: String(skip),
    fields: 'title,creators,creation_date,culture,images,url',
  });
  const res = await fetch(`https://openaccess-api.clevelandart.org/api/artworks/?${params}`, { signal });
  if (!res.ok) throw new Error(`CMA ${res.status}`);
  const a = (await res.json()).data?.[0];
  const image = a?.images?.web?.url;
  if (!image) throw new Error('No artwork');
  return {
    title: a.title,
    artist: a.creators?.[0]?.description ?? '',
    date: a.creation_date ?? '',
    culture: a.culture?.[0] ?? '',
    url: a.url,
    image,
  };
}

const todaySkip = () => {
  const day = Math.floor(Date.now() / 86_400_000);
  return (day * 397) % POOL; // stride so consecutive days aren't neighbours
};

export default function ArtworkOfDay() {
  const [skip, setSkip] = useState(todaySkip);
  const [art, setArt] = useState<Artwork | null>(null);
  const [status, setStatus] = useState<'loading' | 'ok' | 'error'>('loading');
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    const ctrl = new AbortController();
    fetchArtwork(skip, ctrl.signal)
      .then((a) => {
        setArt(a);
        setStatus('ok');
      })
      .catch((e) => {
        if (e.name !== 'AbortError') setStatus('error');
      });
    return () => ctrl.abort();
  }, [skip]);

  const isToday = skip === todaySkip();
  const byline = [art?.artist || art?.culture, art?.date].filter(Boolean).join(' · ');

  return (
    <FeatureCard
      label={isToday ? 'Artwork of the day' : 'Random artwork'}
      onAnother={() => {
        setStatus('loading');
        setImgFailed(false);
        setSkip(Math.floor(Math.random() * POOL));
      }}
      status={status}
      errorText="Couldn’t reach the Cleveland Museum of Art right now."
    >
      {art && (
        <a href={art.url} target="_blank" rel="noopener noreferrer" className="group block">
          {imgFailed ? (
            <div className="flex aspect-[4/3] items-center justify-center bg-cream-2 px-6 text-center text-[13.5px] text-ink-soft">
              Image unavailable — open on clevelandart.org
            </div>
          ) : (
            <div className="flex h-[300px] items-center justify-center bg-[#1c1917]">
              <img
                src={art.image}
                alt={art.title}
                onError={() => setImgFailed(true)}
                className="max-h-[300px] w-auto object-contain"
              />
            </div>
          )}
          <figcaption className="px-4 py-3">
            <p className="font-serif-display text-[17px] font-medium leading-snug text-ink group-hover:text-brand-deep">
              {art.title}
              <ArrowUpRight className="mb-0.5 ml-1 inline h-3.5 w-3.5 text-ink-faint" aria-hidden />
            </p>
            {byline && <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-ink-soft">{byline}</p>}
            <p className="mt-1.5 text-[11.5px] text-ink-faint">Cleveland Museum of Art · CC0</p>
          </figcaption>
        </a>
      )}
    </FeatureCard>
  );
}
