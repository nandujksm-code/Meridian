import type { Access, Outlet } from './common.ts';
import { slug } from './common.ts';

export interface SiteOpts<F extends string> {
  /** Deep links shown as chips, e.g. { Collection: 'https://…' } */
  links?: Record<string, string>;
  focus?: F[];
  /** Arts: public-domain images free to download */
  oa?: boolean;
  note?: string;
}

/** Builds a typed `site(...)` row helper for a tab's type and focus keys. */
export const makeSite =
  <T extends string, F extends string = never>() =>
  (name: string, country: string, lang: string, access: Access, type: T, url: string, o: SiteOpts<F> = {}): Outlet => ({
    id: slug(name),
    name,
    country,
    lang,
    access,
    type,
    url,
    links: o.links ? Object.entries(o.links).map(([label, u]) => ({ label, url: u })) : undefined,
    focus: o.focus,
    openAccess: o.oa,
    note: o.note,
  });
