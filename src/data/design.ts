import type { Access, Outlet } from './common.ts';
import { makeSite } from './site.ts';

export type DesignType = 'journal' | 'design' | 'interiors' | 'style' | 'objects' | 'cities' | 'media';

export const TYPE_LABEL: Record<DesignType, string> = {
  journal: 'Slow & quality journalism',
  design: 'Design & architecture',
  interiors: 'Interiors & homes',
  style: 'Style & people',
  objects: 'Objects, watches & craft',
  cities: 'Cities & hotels',
  media: 'Video & audio',
};

export type Focus =
  | 'design'
  | 'architecture'
  | 'interiors'
  | 'fashion'
  | 'craft'
  | 'watches'
  | 'cities'
  | 'print-first';

export const FOCUS_LABEL: Record<Focus, string> = {
  design: 'Design',
  architecture: 'Architecture',
  interiors: 'Interiors',
  fashion: 'Fashion & style',
  craft: 'Craft & makers',
  watches: 'Watches & objects',
  cities: 'Cities & travel',
  'print-first': 'Print-first',
};

const F: Access = 'free';
const L: Access = 'limited';
const S: Access = 'subscription';

const site = makeSite<DesignType, Focus>();

/** Note for magazines whose real home is paper. */
const PRINT = 'Print-first: the website is mostly an archive and shop — the magazine is the thing.';
const print = (extra?: string) => (extra ? `${extra} ${PRINT}` : PRINT);

export const OUTLETS: Outlet[] = [
  // ================= SLOW & QUALITY JOURNALISM =================
  site('Monocle', 'GB', 'en', S, 'journal', 'https://monocle.com/', {
    links: { Radio: 'https://monocle.com/radio/' },
    focus: ['cities', 'design'],
    note: 'Global affairs, business, culture and design — the original “high-taste” magazine.',
  }),
  site('Kinfolk', 'DK', 'en', L, 'journal', 'https://www.kinfolk.com/', {
    focus: ['interiors', 'design', 'print-first'],
    note: print('Slow living, people and places, out of Copenhagen.'),
  }),
  site('Cereal', 'GB', 'en', L, 'journal', 'https://readcereal.com/', {
    focus: ['cities', 'design', 'print-first'],
    note: print('Travel and style, calm and minimal; good city guides.'),
  }),
  site('Delayed Gratification', 'GB', 'en', S, 'journal', 'https://www.slow-journalism.com/', {
    focus: ['print-first'],
    note: print('“Slow journalism”: revisits the news months later, with great infographics.'),
  }),
  site('Drift', 'US', 'en', L, 'journal', 'https://www.driftmag.com/', {
    focus: ['cities', 'print-first'],
    note: print('Each issue is one city, told through its coffee culture.'),
  }),
  site('Air Mail', 'US', 'en', L, 'journal', 'https://airmail.news/', {
    focus: ['cities', 'fashion'],
    note: 'Weekly culture, arts and travel digest from Graydon Carter.',
  }),

  // ================= DESIGN & ARCHITECTURE =================
  site('Dezeen', 'GB', 'en', F, 'design', 'https://www.dezeen.com/', { focus: ['design', 'architecture', 'interiors'] }),
  site('Wallpaper*', 'GB', 'en', F, 'design', 'https://www.wallpaper.com/', {
    focus: ['design', 'architecture', 'interiors', 'cities'],
  }),
  site('Disegno', 'GB', 'en', L, 'design', 'https://www.disegnojournal.com/', {
    focus: ['design', 'print-first'],
    note: 'Long-form, critical design journalism.',
  }),
  site('It’s Nice That', 'GB', 'en', F, 'design', 'https://www.itsnicethat.com/', { focus: ['design'] }),
  site('The Architectural Review', 'GB', 'en', S, 'design', 'https://www.architectural-review.com/', {
    focus: ['architecture'],
  }),
  site('AIGA Eye on Design', 'US', 'en', F, 'design', 'https://eyeondesign.aiga.org/', { focus: ['design'] }),
  site('Core77', 'US', 'en', F, 'design', 'https://www.core77.com/', { focus: ['design'], note: 'Industrial design.' }),
  site('PIN–UP', 'US', 'en', L, 'design', 'https://pinupmagazine.org/', {
    focus: ['architecture', 'interiors', 'print-first'],
    note: print('“Magazine for architectural entertainment.”'),
  }),
  site('Frame', 'NL', 'en', L, 'design', 'https://frameweb.com/', { focus: ['interiors', 'design'] }),
  site('Domus', 'IT', 'en', L, 'design', 'https://www.domusweb.it/en.html', { focus: ['architecture', 'design'] }),
  site('Designboom', 'IT', 'en', F, 'design', 'https://www.designboom.com/', { focus: ['design', 'architecture'] }),
  site('ArchDaily', 'CL', 'en', F, 'design', 'https://www.archdaily.com/', { focus: ['architecture'] }),
  site('STIR', 'IN', 'en', F, 'design', 'https://www.stirworld.com/', { focus: ['design', 'architecture'] }),
  site('Casa BRUTUS', 'JP', 'ja', L, 'design', 'https://casabrutus.com/', { focus: ['design', 'architecture', 'interiors'] }),
  site('Gestalten', 'DE', 'en', L, 'design', 'https://gestalten.com/', {
    focus: ['design', 'interiors', 'print-first'],
    note: 'Publisher of beautiful books on design, architecture and travel.',
  }),

  // ================= INTERIORS & HOMES =================
  site('The World of Interiors', 'GB', 'en', S, 'interiors', 'https://www.worldofinteriors.com/', {
    focus: ['interiors', 'craft'],
    note: 'The grande dame of interiors magazines: eclectic, historic, unexpected.',
  }),
  site('Apartamento', 'ES', 'en', L, 'interiors', 'https://www.apartamentomagazine.com/', {
    focus: ['interiors', 'print-first'],
    note: print('“An everyday life interiors magazine”: real, lived-in homes.'),
  }),
  site('Openhouse', 'ES', 'en', F, 'interiors', 'https://openhouse-magazine.com/', {
    focus: ['interiors', 'architecture', 'print-first'],
    note: 'Homes of creative people who open their doors.',
  }),
  site('Cabana', 'IT', 'en', S, 'interiors', 'https://cabanamagazine.com/', {
    focus: ['interiors', 'craft', 'print-first'],
    note: print('Maximalist, decorative interiors.'),
  }),
  site('Architectural Digest', 'US', 'en', F, 'interiors', 'https://www.architecturaldigest.com/', {
    focus: ['interiors', 'architecture'],
  }),
  site('Dwell', 'US', 'en', L, 'interiors', 'https://www.dwell.com/', { focus: ['interiors', 'architecture'] }),
  site('Remodelista', 'US', 'en', F, 'interiors', 'https://www.remodelista.com/', {
    links: { Gardenista: 'https://www.gardenista.com/' },
    focus: ['interiors'],
  }),
  site('Sight Unseen', 'US', 'en', F, 'interiors', 'https://www.sightunseen.com/', { focus: ['design', 'interiors'] }),
  site('House & Garden', 'GB', 'en', F, 'interiors', 'https://www.houseandgarden.co.uk/', { focus: ['interiors'] }),
  site('Livingetc', 'GB', 'en', F, 'interiors', 'https://www.livingetc.com/', { focus: ['interiors'] }),
  site('The Modern House', 'GB', 'en', F, 'interiors', 'https://www.themodernhouse.com/', {
    focus: ['architecture', 'interiors'],
    note: 'Estate agent for architecturally significant homes, with a good journal.',
  }),
  site('Habitus Living', 'AU', 'en', F, 'interiors', 'https://www.habitusliving.com/', {
    focus: ['interiors', 'architecture'],
    note: 'Design from Australia and the Indo-Pacific.',
  }),
  site('Yellowtrace', 'AU', 'en', F, 'interiors', 'https://www.yellowtrace.com.au/', { focus: ['interiors', 'design'] }),

  // ================= STYLE & PEOPLE =================
  site('The Gentlewoman', 'GB', 'en', L, 'style', 'https://thegentlewoman.co.uk/', {
    focus: ['fashion', 'print-first'],
    note: print('Portraits of “modern women of style and purpose”.'),
  }),
  site('Fantastic Man', 'NL', 'en', L, 'style', 'https://www.fantasticman.com/', {
    focus: ['fashion', 'print-first'],
    note: print('“The gentlemen’s style journal.”'),
  }),
  site('PORT', 'GB', 'en', L, 'style', 'https://www.port-magazine.com/', { focus: ['fashion', 'design'] }),
  site('AnOther', 'GB', 'en', F, 'style', 'https://www.anothermag.com/', { focus: ['fashion'] }),
  site('Dazed', 'GB', 'en', F, 'style', 'https://www.dazeddigital.com/', { focus: ['fashion'] }),
  site('032c', 'DE', 'en', L, 'style', 'https://032c.com/', { focus: ['fashion', 'design'] }),
  site('The Rake', 'GB', 'en', L, 'style', 'https://therake.com/', { focus: ['fashion', 'watches'] }),
  site('Permanent Style', 'GB', 'en', F, 'style', 'https://www.permanentstyle.com/', {
    focus: ['fashion', 'craft'],
    note: 'Tailoring and well-made clothing.',
  }),
  site('The Business of Fashion', 'GB', 'en', L, 'style', 'https://www.businessoffashion.com/', { focus: ['fashion'] }),
  site('POPEYE', 'JP', 'ja', L, 'style', 'https://popeyemagazine.jp/', {
    focus: ['fashion', 'cities', 'print-first'],
    note: 'Tokyo “city boy” style and culture.',
  }),

  // ================= OBJECTS, WATCHES & CRAFT =================
  site('Hodinkee', 'US', 'en', F, 'objects', 'https://www.hodinkee.com/', { focus: ['watches'] }),
  site('Fratello', 'NL', 'en', F, 'objects', 'https://www.fratellowatches.com/', { focus: ['watches'] }),
  site('Monochrome Watches', 'INT', 'en', F, 'objects', 'https://monochrome-watches.com/', { focus: ['watches'] }),
  site('Hole & Corner', 'GB', 'en', L, 'objects', 'https://holeandcorner.com/', {
    focus: ['craft', 'print-first'],
    note: print('Craft, makers and the beauty of process.'),
  }),
  site('Crafts Council', 'GB', 'en', F, 'objects', 'https://www.craftscouncil.org.uk/', { focus: ['craft'] }),
  site('Spoon & Tamago', 'JP', 'en', F, 'objects', 'https://www.spoon-tamago.com/', {
    focus: ['craft', 'design'],
    note: 'Japanese art, design and craft.',
  }),
  site('Cool Hunting', 'US', 'en', F, 'objects', 'https://coolhunting.com/', { focus: ['design', 'craft'] }),
  site('Gear Patrol', 'US', 'en', F, 'objects', 'https://www.gearpatrol.com/', { focus: ['watches', 'design'] }),

  // ================= CITIES & HOTELS =================
  site('Spotted by Locals', 'NL', 'en', F, 'cities', 'https://www.spottedbylocals.com/', {
    focus: ['cities'],
    note: 'City tips from people who live there.',
  }),
  site('Herb Lester', 'GB', 'en', L, 'cities', 'https://herblester.com/', {
    focus: ['cities', 'print-first'],
    note: print('Illustrated fold-out city guides.'),
  }),
  site('Design Hotels', 'DE', 'en', F, 'cities', 'https://www.designhotels.com/', { focus: ['cities', 'design'] }),
  site('Mr & Mrs Smith', 'GB', 'en', F, 'cities', 'https://www.mrandmrssmith.com/', { focus: ['cities', 'interiors'] }),
  site('MICHELIN Keys (hotels)', 'FR', 'en', F, 'cities', 'https://guide.michelin.com/en/hotels', { focus: ['cities'] }),

  // ================= VIDEO & AUDIO =================
  site('NOWNESS', 'GB', 'en', F, 'media', 'https://www.nowness.com/', {
    focus: ['design', 'fashion'],
    note: 'Short films on art, design, fashion and culture.',
  }),
  site('Monocle Radio', 'GB', 'en', F, 'media', 'https://monocle.com/radio/', { focus: ['cities', 'design'] }),
  site('99% Invisible', 'US', 'en', F, 'media', 'https://99percentinvisible.org/', {
    focus: ['design', 'architecture'],
    note: 'Podcast about the hidden design of everyday things.',
  }),
  site('Design Matters with Debbie Millman', 'US', 'en', F, 'media', 'https://designmattersmedia.com/', { focus: ['design'] }),
  site('Never Too Small', 'AU', 'en', F, 'media', 'https://www.youtube.com/@NeverTooSmall', {
    focus: ['interiors', 'architecture'],
    note: 'Beautifully designed small homes, on video.',
  }),
  site('Louisiana Channel', 'DK', 'en', F, 'media', 'https://channel.louisiana.dk/', { focus: ['design', 'architecture'] }),
];
