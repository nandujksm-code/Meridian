import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import FeatureCard from './FeatureCard';

// A random dish from TheMealDB (free test key "1"), shown with where it comes from.

interface Meal {
  idMeal: string;
  strMeal: string;
  strCategory: string | null;
  strArea: string | null;
  strCountry?: string | null;
  strMealThumb: string;
  strSource: string | null;
  strYoutube: string | null;
}

export default function DishOfDay() {
  const [draw, setDraw] = useState(0);
  const [meal, setMeal] = useState<Meal | null>(null);
  const [status, setStatus] = useState<'loading' | 'ok' | 'error'>('loading');

  useEffect(() => {
    const ctrl = new AbortController();
    fetch('https://www.themealdb.com/api/json/v1/1/random.php', { signal: ctrl.signal })
      .then((r) => r.json())
      .then((j) => {
        const m = j.meals?.[0];
        if (!m) throw new Error('No meal');
        setMeal(m);
        setStatus('ok');
      })
      .catch((e) => {
        if (e.name !== 'AbortError') setStatus('error');
      });
    return () => ctrl.abort();
  }, [draw]);

  const place = meal?.strCountry || meal?.strArea;
  const href = meal ? meal.strSource || `https://www.themealdb.com/meal/${meal.idMeal}` : '#';

  return (
    <FeatureCard
      label="Taste the world"
      onAnother={() => {
        setStatus('loading');
        setDraw((d) => d + 1);
      }}
      status={status}
      errorText="Couldn’t reach TheMealDB right now."
    >
      {meal && (
        <>
          <a href={href} target="_blank" rel="noopener noreferrer" className="group block">
            <img
              src={`${meal.strMealThumb}/medium`}
              alt={meal.strMeal}
              className="aspect-[4/3] w-full object-cover"
              onError={(e) => {
                // older entries have no /medium variant
                const img = e.currentTarget;
                if (img.src.endsWith('/medium')) img.src = meal.strMealThumb;
              }}
            />
            <div className="px-4 pt-3">
              <p className="font-serif-display text-[17px] font-medium leading-snug text-ink group-hover:text-brand-deep">
                {meal.strMeal}
                <ArrowUpRight className="mb-0.5 ml-1 inline h-3.5 w-3.5 text-ink-faint" aria-hidden />
              </p>
              <p className="mt-1 text-[13px] text-ink-soft">
                {[place, meal.strCategory].filter(Boolean).join(' · ')}
              </p>
            </div>
          </a>
          <div className="flex items-center gap-3 px-4 pb-3 pt-1.5 text-[11.5px] text-ink-faint">
            <span>via TheMealDB</span>
            {meal.strYoutube && (
              <a
                href={meal.strYoutube}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-brand-deep underline underline-offset-2"
              >
                Watch it made
              </a>
            )}
          </div>
        </>
      )}
    </FeatureCard>
  );
}
