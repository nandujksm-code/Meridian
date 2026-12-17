import type { ComponentType } from 'react';
import { Armchair, BookOpen, Compass, Palette, Stethoscope, TrendingUp, type LucideIcon } from 'lucide-react';
import ArtworkOfDay from '@/components/ArtworkOfDay';
import PoemOfDay from '@/components/PoemOfDay';
import DishOfDay from '@/components/DishOfDay';
import type { Access, Outlet } from '@/data/common';
import * as business from '@/data/business';
import * as health from '@/data/health';
import * as arts from '@/data/arts';
import * as books from '@/data/books';
import * as foodTravel from '@/data/food-travel';
import * as design from '@/data/design';

export type TabId = 'business' | 'health' | 'arts' | 'books' | 'food-travel' | 'design';

export interface TabConfig {
  id: TabId;
  label: string;
  path: string;
  icon: LucideIcon;
  heroTop: string;
  heroEm: string;
  blurb: string;
  outlets: Outlet[];
  typeLabel: Record<string, string>;
  focusLabel?: Record<string, string>;
  accessHelp: Record<Access, string>;
  /** singular / plural noun for counts */
  noun: [string, string];
  defaultGroup: 'region' | 'type';
  /** Optional hero widget ("… of the day") */
  feature?: ComponentType;
}

const NEWS_ACCESS = (topic: string): Record<Access, string> => ({
  free: `Most ${topic} stories can be read without paying.`,
  limited: 'Some stories are free, or you need a free account or must stay under a monthly limit.',
  subscription: 'Most stories need a paid subscription.',
});

export const TABS: TabConfig[] = [
  {
    id: 'business',
    label: 'Business',
    path: '/business',
    icon: TrendingUp,
    heroTop: 'Business news,',
    heroEm: 'around the world.',
    blurb: 'Business, markets and economics desks in many countries — go straight to each business section.',
    outlets: business.OUTLETS,
    typeLabel: business.TYPE_LABEL,
    accessHelp: NEWS_ACCESS('business'),
    noun: ['outlet', 'outlets'],
    defaultGroup: 'region',
  },
  {
    id: 'health',
    label: 'Health',
    path: '/health',
    icon: Stethoscope,
    heroTop: 'Health news,',
    heroEm: 'around the world.',
    blurb: 'Health, science and fitness desks in many countries — go straight to each health section.',
    outlets: health.OUTLETS,
    typeLabel: health.TYPE_LABEL,
    accessHelp: NEWS_ACCESS('health'),
    noun: ['outlet', 'outlets'],
    defaultGroup: 'region',
  },
  {
    id: 'arts',
    label: 'Arts',
    path: '/arts',
    icon: Palette,
    heroTop: 'The world’s art,',
    heroEm: 'one page away.',
    blurb:
      'Museums and their online collections, open-access archives, courses, magazines, biennials and films — with deep links straight to what’s worth exploring.',
    outlets: arts.OUTLETS,
    typeLabel: arts.TYPE_LABEL,
    focusLabel: arts.FOCUS_LABEL,
    accessHelp: {
      free: 'Free to browse online.',
      limited: 'Some free content; full articles or courses are paid.',
      subscription: 'Mostly paid (subscription or course fees).',
    },
    noun: ['site', 'sites'],
    defaultGroup: 'type',
    feature: ArtworkOfDay,
  },
  {
    id: 'books',
    label: 'Books & Ideas',
    path: '/books',
    icon: BookOpen,
    heroTop: 'Books and ideas,',
    heroEm: 'worth your time.',
    blurb:
      'Literary reviews, essay magazines, free libraries of the classics, lectures and podcasts, plus the prizes and recommendation sites that help you choose what to read next.',
    outlets: books.OUTLETS,
    typeLabel: books.TYPE_LABEL,
    focusLabel: books.FOCUS_LABEL,
    accessHelp: {
      free: 'Free to read or listen.',
      limited: 'Some free pieces; a free account or monthly limit, or the full archive is paid.',
      subscription: 'Mostly paid (subscription or course fees).',
    },
    noun: ['site', 'sites'],
    defaultGroup: 'type',
    feature: PoemOfDay,
  },
  {
    id: 'food-travel',
    label: 'Food & Travel',
    path: '/food-travel',
    icon: Compass,
    heroTop: 'Eat well,',
    heroEm: 'travel far.',
    blurb:
      'Trusted recipes from every cuisine, food and drink writing, restaurant guides, travel guides and magazines, official tourism boards, national parks, and the practical stuff (visas, vaccines, safety).',
    outlets: foodTravel.OUTLETS,
    typeLabel: foodTravel.TYPE_LABEL,
    focusLabel: foodTravel.FOCUS_LABEL,
    accessHelp: {
      free: 'Free to use.',
      limited: 'Mostly free; some recipes, guides or features need an account or subscription.',
      subscription: 'Mostly paid.',
    },
    noun: ['site', 'sites'],
    defaultGroup: 'type',
    feature: DishOfDay,
  },
  {
    id: 'design',
    label: 'Design & Living',
    path: '/design',
    icon: Armchair,
    heroTop: 'Design and living,',
    heroEm: 'with good taste.',
    blurb:
      'Slow journalism, design and architecture, interiors, style, watches and craft, plus the hotels and city guides that care about all of it. Print-first magazines are marked, since their real home is paper.',
    outlets: design.OUTLETS,
    typeLabel: design.TYPE_LABEL,
    focusLabel: design.FOCUS_LABEL,
    accessHelp: {
      free: 'Free to read online.',
      limited: 'Some free online; the full magazine is paid (print or digital).',
      subscription: 'Mostly paid.',
    },
    noun: ['title', 'titles'],
    defaultGroup: 'type',
  },
];

export const tabById = (id: TabId) => TABS.find((t) => t.id === id)!;
