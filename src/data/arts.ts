import type { Access, Outlet } from './common.ts';
import { makeSite } from './site.ts';

export type ArtsType = 'museum' | 'platform' | 'learn' | 'magazine' | 'press' | 'events' | 'media';

export const TYPE_LABEL: Record<ArtsType, string> = {
  museum: 'Museum & gallery',
  platform: 'Online collection & platform',
  learn: 'Courses & teaching',
  magazine: 'Magazine & criticism',
  press: 'Newspaper arts desk',
  events: 'Biennial & art fair',
  media: 'Video & podcast',
};

export type Focus =
  | 'encyclopedic'
  | 'old-masters'
  | 'modern'
  | 'asian'
  | 'islamic'
  | 'african'
  | 'indigenous'
  | 'antiquities'
  | 'photography'
  | 'design'
  | 'making';

export const FOCUS_LABEL: Record<Focus, string> = {
  encyclopedic: 'Encyclopedic',
  'old-masters': 'Old Masters & European',
  modern: 'Modern & contemporary',
  asian: 'Asian art',
  islamic: 'Islamic art',
  african: 'African art',
  indigenous: 'Indigenous & pre-Columbian',
  antiquities: 'Antiquities & archaeology',
  photography: 'Photography',
  design: 'Design & architecture',
  making: 'Learn to make art',
};

// Access here means the ONLINE content: free = free to browse,
// limited = some free / free account / courses paid, subscription = mostly paid.
// openAccess = public-domain images downloadable free (CC0 or equivalent).

const F: Access = 'free';
const L: Access = 'limited';
const S: Access = 'subscription';

const site = makeSite<ArtsType, Focus>();

export const OUTLETS: Outlet[] = [
  // ======================= MUSEUMS & GALLERIES =======================
  // ---- United States ----
  site('The Metropolitan Museum of Art', 'US', 'en', F, 'museum', 'https://www.metmuseum.org/', {
    links: {
      Collection: 'https://www.metmuseum.org/art/collection/search',
      Timeline: 'https://www.metmuseum.org/toah/',
      Stories: 'https://www.metmuseum.org/perspectives',
    },
    focus: ['encyclopedic'],
    oa: true,
    note: 'Heilbrunn Timeline of Art History is a free art-history textbook.',
  }),
  site('MoMA — Museum of Modern Art', 'US', 'en', F, 'museum', 'https://www.moma.org/', {
    links: { Collection: 'https://www.moma.org/collection/', Stories: 'https://www.moma.org/magazine/' },
    focus: ['modern', 'design', 'photography'],
  }),
  site('Art Institute of Chicago', 'US', 'en', F, 'museum', 'https://www.artic.edu/', {
    links: { Collection: 'https://www.artic.edu/collection', Stories: 'https://www.artic.edu/articles' },
    focus: ['encyclopedic'],
    oa: true,
  }),
  site('National Gallery of Art', 'US', 'en', F, 'museum', 'https://www.nga.gov/', {
    links: { Collection: 'https://www.nga.gov/collection' },
    focus: ['old-masters', 'modern'],
    oa: true,
  }),
  site('Smithsonian American Art Museum', 'US', 'en', F, 'museum', 'https://americanart.si.edu/', {
    links: { Collection: 'https://americanart.si.edu/art' },
    focus: ['modern'],
    oa: true,
  }),
  site('National Museum of Asian Art (Smithsonian)', 'US', 'en', F, 'museum', 'https://asia.si.edu/', {
    focus: ['asian', 'islamic'],
    oa: true,
  }),
  site('National Museum of African Art (Smithsonian)', 'US', 'en', F, 'museum', 'https://africa.si.edu/', {
    focus: ['african'],
    oa: true,
  }),
  site('Cooper Hewitt, Smithsonian Design Museum', 'US', 'en', F, 'museum', 'https://www.cooperhewitt.org/', {
    links: { Collection: 'https://www.si.edu/collections/cooper-hewitt' },
    focus: ['design'],
    oa: true,
  }),
  site('The Getty', 'US', 'en', F, 'museum', 'https://www.getty.edu/', {
    links: { Collection: 'https://www.getty.edu/art/collection/', Stories: 'https://www.getty.edu/news/' },
    focus: ['old-masters', 'antiquities', 'photography'],
    oa: true,
  }),
  site('LACMA', 'US', 'en', F, 'museum', 'https://www.lacma.org/', {
    links: { Collection: 'https://collections.lacma.org/', Stories: 'https://unframed.lacma.org/' },
    focus: ['encyclopedic'],
  }),
  site('Cleveland Museum of Art', 'US', 'en', F, 'museum', 'https://www.clevelandart.org/', {
    links: { Collection: 'https://www.clevelandart.org/art/collection/search' },
    focus: ['encyclopedic'],
    oa: true,
  }),
  site('Solomon R. Guggenheim Museum', 'US', 'en', F, 'museum', 'https://www.guggenheim.org/', {
    links: { Collection: 'https://www.guggenheim.org/collection-online' },
    focus: ['modern'],
  }),
  site('Whitney Museum of American Art', 'US', 'en', F, 'museum', 'https://whitney.org/', {
    links: { Collection: 'https://whitney.org/collection/works' },
    focus: ['modern'],
  }),
  site('Philadelphia Museum of Art', 'US', 'en', F, 'museum', 'https://philamuseum.org/', {
    links: { Collection: 'https://philamuseum.org/collection' },
    focus: ['encyclopedic'],
  }),
  site('Museum of Fine Arts, Boston', 'US', 'en', F, 'museum', 'https://www.mfa.org/', {
    links: { Collection: 'https://collections.mfa.org/' },
    focus: ['encyclopedic', 'asian'],
  }),
  site('Brooklyn Museum', 'US', 'en', F, 'museum', 'https://www.brooklynmuseum.org/', {
    focus: ['encyclopedic', 'african'],
  }),
  site('Yale University Art Gallery', 'US', 'en', F, 'museum', 'https://artgallery.yale.edu/', {
    focus: ['encyclopedic'],
    oa: true,
  }),
  site('Harvard Art Museums', 'US', 'en', F, 'museum', 'https://harvardartmuseums.org/', {
    links: { Collection: 'https://harvardartmuseums.org/collections' },
    focus: ['encyclopedic'],
  }),
  site('The Frick Collection', 'US', 'en', F, 'museum', 'https://www.frick.org/', { focus: ['old-masters'] }),
  site('The Morgan Library & Museum', 'US', 'en', F, 'museum', 'https://www.themorgan.org/', {
    focus: ['old-masters'],
    note: 'Drawings, manuscripts and rare books.',
  }),
  site('SFMOMA', 'US', 'en', F, 'museum', 'https://www.sfmoma.org/', { focus: ['modern', 'photography'] }),

  // ---- Canada ----
  site('National Gallery of Canada', 'CA', 'en', F, 'museum', 'https://www.gallery.ca/', {
    links: { Collection: 'https://www.gallery.ca/collection' },
    focus: ['modern', 'indigenous'],
  }),
  site('Art Gallery of Ontario', 'CA', 'en', F, 'museum', 'https://ago.ca/', { focus: ['modern', 'indigenous'] }),
  site('Montreal Museum of Fine Arts', 'CA', 'en', F, 'museum', 'https://www.mbam.qc.ca/en/', { focus: ['encyclopedic'] }),

  // ---- Latin America ----
  site('Museo Nacional de Antropología', 'MX', 'es', F, 'museum', 'https://www.mna.inah.gob.mx/', {
    focus: ['indigenous', 'antiquities'],
  }),
  site('Museo Frida Kahlo', 'MX', 'es', F, 'museum', 'https://www.museofridakahlo.org.mx/', { focus: ['modern'] }),
  site('MUAC — Museo Universitario Arte Contemporáneo', 'MX', 'es', F, 'museum', 'https://muac.unam.mx/', {
    focus: ['modern'],
  }),
  site('MASP — Museu de Arte de São Paulo', 'BR', 'pt', F, 'museum', 'https://masp.org.br/', {
    links: { Collection: 'https://masp.org.br/acervo' },
    focus: ['encyclopedic', 'modern'],
  }),
  site('Pinacoteca de São Paulo', 'BR', 'pt', F, 'museum', 'https://pinacoteca.org.br/', { focus: ['modern'] }),
  site('Instituto Inhotim', 'BR', 'pt', F, 'museum', 'https://www.inhotim.org.br/', {
    focus: ['modern'],
    note: 'Contemporary art in a botanical garden.',
  }),
  site('MALBA', 'AR', 'es', F, 'museum', 'https://www.malba.org.ar/', { focus: ['modern'] }),
  site('Museo Nacional de Bellas Artes (Argentina)', 'AR', 'es', F, 'museum', 'https://www.bellasartes.gob.ar/', {
    links: { Collection: 'https://www.bellasartes.gob.ar/coleccion/' },
    focus: ['encyclopedic'],
  }),
  site('Museo Chileno de Arte Precolombino', 'CL', 'es', F, 'museum', 'https://museo.precolombino.cl/', {
    focus: ['indigenous', 'antiquities'],
  }),
  site('Museo del Oro', 'CO', 'es', F, 'museum', 'https://www.banrepcultural.org/bogota/museo-del-oro', {
    focus: ['indigenous', 'antiquities'],
  }),

  // ---- United Kingdom & Ireland ----
  site('The British Museum', 'GB', 'en', F, 'museum', 'https://www.britishmuseum.org/', {
    links: { Collection: 'https://www.britishmuseum.org/collection', Stories: 'https://www.britishmuseum.org/blog' },
    focus: ['encyclopedic', 'antiquities'],
  }),
  site('The National Gallery', 'GB', 'en', F, 'museum', 'https://www.nationalgallery.org.uk/', {
    links: { Collection: 'https://www.nationalgallery.org.uk/paintings' },
    focus: ['old-masters'],
  }),
  site('Tate', 'GB', 'en', F, 'museum', 'https://www.tate.org.uk/', {
    links: {
      Collection: 'https://www.tate.org.uk/art',
      'Art Terms': 'https://www.tate.org.uk/art/art-terms',
      Video: 'https://www.youtube.com/@tate',
    },
    focus: ['modern'],
  }),
  site('V&A — Victoria and Albert Museum', 'GB', 'en', F, 'museum', 'https://www.vam.ac.uk/', {
    links: { Collection: 'https://www.vam.ac.uk/collections' },
    focus: ['design', 'asian', 'islamic'],
  }),
  site('National Portrait Gallery', 'GB', 'en', F, 'museum', 'https://www.npg.org.uk/', {
    links: { Collection: 'https://www.npg.org.uk/collections' },
    focus: ['old-masters', 'photography'],
  }),
  site('Royal Academy of Arts', 'GB', 'en', F, 'museum', 'https://www.royalacademy.org.uk/', {
    links: { Stories: 'https://www.royalacademy.org.uk/articles' },
    focus: ['old-masters', 'modern'],
  }),
  site('The Courtauld Gallery', 'GB', 'en', F, 'museum', 'https://courtauld.ac.uk/', { focus: ['old-masters', 'modern'] }),
  site('The Wallace Collection', 'GB', 'en', F, 'museum', 'https://www.wallacecollection.org/', { focus: ['old-masters'] }),
  site('Ashmolean Museum', 'GB', 'en', F, 'museum', 'https://www.ashmolean.org/', {
    links: { Collection: 'https://www.ashmolean.org/collections-online' },
    focus: ['encyclopedic', 'antiquities'],
  }),
  site('The Fitzwilliam Museum', 'GB', 'en', F, 'museum', 'https://fitzmuseum.cam.ac.uk/', { focus: ['encyclopedic'] }),
  site('National Galleries of Scotland', 'GB', 'en', F, 'museum', 'https://www.nationalgalleries.org/', {
    links: { Collection: 'https://www.nationalgalleries.org/art-and-artists' },
    focus: ['old-masters', 'modern'],
  }),
  site('National Gallery of Ireland', 'IE', 'en', F, 'museum', 'https://www.nationalgallery.ie/', { focus: ['old-masters'] }),

  // ---- France ----
  site('Musée du Louvre', 'FR', 'en', F, 'museum', 'https://www.louvre.fr/en', {
    links: { Collection: 'https://collections.louvre.fr/en/' },
    focus: ['encyclopedic', 'antiquities', 'old-masters'],
  }),
  site('Musée d’Orsay', 'FR', 'en', F, 'museum', 'https://www.musee-orsay.fr/en', { focus: ['modern'] }),
  site('Centre Pompidou', 'FR', 'en', F, 'museum', 'https://www.centrepompidou.fr/en/', { focus: ['modern', 'design'] }),
  site('Musée du quai Branly – Jacques Chirac', 'FR', 'en', F, 'museum', 'https://www.quaibranly.fr/en/', {
    focus: ['african', 'indigenous'],
  }),
  site('Musée Guimet', 'FR', 'fr', F, 'museum', 'https://www.guimet.fr/', { focus: ['asian'] }),
  site('Fondation Louis Vuitton', 'FR', 'en', F, 'museum', 'https://www.fondationlouisvuitton.fr/en', { focus: ['modern'] }),

  // ---- Benelux ----
  site('Rijksmuseum', 'NL', 'en', F, 'museum', 'https://www.rijksmuseum.nl/en', {
    links: { Collection: 'https://www.rijksmuseum.nl/en/collection' },
    focus: ['old-masters'],
    oa: true,
  }),
  site('Van Gogh Museum', 'NL', 'en', F, 'museum', 'https://www.vangoghmuseum.nl/en', {
    links: { Collection: 'https://www.vangoghmuseum.nl/en/collection', Letters: 'https://vangoghletters.org/' },
    focus: ['modern'],
  }),
  site('Mauritshuis', 'NL', 'en', F, 'museum', 'https://www.mauritshuis.nl/en/', { focus: ['old-masters'] }),
  site('Stedelijk Museum Amsterdam', 'NL', 'en', F, 'museum', 'https://www.stedelijk.nl/en', { focus: ['modern', 'design'] }),
  site('Kröller-Müller Museum', 'NL', 'en', F, 'museum', 'https://krollermuller.nl/en', { focus: ['modern'] }),
  site('Royal Museums of Fine Arts of Belgium', 'BE', 'en', F, 'museum', 'https://fine-arts-museum.be/en', {
    focus: ['old-masters', 'modern'],
  }),

  // ---- Spain & Portugal ----
  site('Museo del Prado', 'ES', 'en', F, 'museum', 'https://www.museodelprado.es/en', {
    links: { Collection: 'https://www.museodelprado.es/en/the-collection/art-works' },
    focus: ['old-masters'],
  }),
  site('Museo Reina Sofía', 'ES', 'en', F, 'museum', 'https://www.museoreinasofia.es/en', { focus: ['modern'] }),
  site('Museo Nacional Thyssen-Bornemisza', 'ES', 'en', F, 'museum', 'https://www.museothyssen.org/en', {
    focus: ['old-masters', 'modern'],
  }),
  site('Guggenheim Museum Bilbao', 'ES', 'en', F, 'museum', 'https://www.guggenheim-bilbao.eus/en', { focus: ['modern'] }),
  site('Museu Nacional d’Art de Catalunya', 'ES', 'en', F, 'museum', 'https://www.museunacional.cat/en', {
    focus: ['old-masters'],
  }),
  site('Museu Calouste Gulbenkian', 'PT', 'pt', F, 'museum', 'https://gulbenkian.pt/museu/', {
    focus: ['encyclopedic', 'islamic'],
  }),

  // ---- Italy & Vatican ----
  site('Gallerie degli Uffizi', 'IT', 'en', F, 'museum', 'https://www.uffizi.it/en', { focus: ['old-masters'] }),
  site('Vatican Museums', 'VA', 'en', F, 'museum', 'https://www.museivaticani.va/content/museivaticani/en.html', {
    focus: ['old-masters', 'antiquities'],
  }),
  site('Pinacoteca di Brera', 'IT', 'en', F, 'museum', 'https://pinacotecabrera.org/en/', { focus: ['old-masters'] }),
  site('Galleria Borghese', 'IT', 'en', F, 'museum', 'https://galleriaborghese.cultura.gov.it/en/', {
    focus: ['old-masters'],
  }),
  site('Museo Egizio', 'IT', 'en', F, 'museum', 'https://museoegizio.it/en/', { focus: ['antiquities'] }),
  site('Peggy Guggenheim Collection', 'IT', 'en', F, 'museum', 'https://www.guggenheim-venice.it/en/', { focus: ['modern'] }),

  // ---- German-speaking ----
  site('Staatliche Museen zu Berlin', 'DE', 'en', F, 'museum', 'https://www.smb.museum/en/', {
    links: { Collection: 'https://search.smb.museum/' },
    focus: ['encyclopedic', 'antiquities', 'islamic'],
  }),
  site('Städel Museum', 'DE', 'en', F, 'museum', 'https://www.staedelmuseum.de/en', {
    links: { Collection: 'https://sammlung.staedelmuseum.de/en' },
    focus: ['old-masters', 'modern'],
  }),
  site('Pinakotheken München', 'DE', 'en', F, 'museum', 'https://www.pinakothek.de/en', { focus: ['old-masters', 'modern'] }),
  site('Kunsthistorisches Museum Wien', 'AT', 'en', F, 'museum', 'https://www.khm.at/en/', {
    focus: ['old-masters', 'antiquities'],
  }),
  site('Albertina', 'AT', 'en', F, 'museum', 'https://www.albertina.at/en/', { focus: ['old-masters', 'modern'] }),
  site('Belvedere', 'AT', 'en', F, 'museum', 'https://www.belvedere.at/en', {
    links: { Collection: 'https://sammlung.belvedere.at/' },
    focus: ['modern'],
  }),
  site('Kunstmuseum Basel', 'CH', 'en', F, 'museum', 'https://kunstmuseumbasel.ch/en', { focus: ['old-masters', 'modern'] }),
  site('Fondation Beyeler', 'CH', 'en', F, 'museum', 'https://www.fondationbeyeler.ch/en', { focus: ['modern'] }),

  // ---- Nordics ----
  site('SMK — National Gallery of Denmark', 'DK', 'en', F, 'museum', 'https://www.smk.dk/en/', {
    links: { Collection: 'https://open.smk.dk/en' },
    focus: ['old-masters', 'modern'],
    oa: true,
  }),
  site('Louisiana Museum of Modern Art', 'DK', 'en', F, 'museum', 'https://louisiana.dk/en/', {
    links: { Video: 'https://channel.louisiana.dk/' },
    focus: ['modern'],
  }),
  site('Nationalmuseum (Sweden)', 'SE', 'en', F, 'museum', 'https://www.nationalmuseum.se/en', {
    focus: ['old-masters', 'design'],
    oa: true,
  }),
  site('Moderna Museet', 'SE', 'en', F, 'museum', 'https://www.modernamuseet.se/en/stockholm/', { focus: ['modern'] }),
  site('Nasjonalmuseet', 'NO', 'en', F, 'museum', 'https://www.nasjonalmuseet.no/en/', {
    links: { Collection: 'https://www.nasjonalmuseet.no/en/collection/' },
    focus: ['modern', 'design'],
  }),
  site('Finnish National Gallery', 'FI', 'en', F, 'museum', 'https://www.kansallisgalleria.fi/en', {
    links: { Collection: 'https://kokoelma.kansallisgalleria.fi/en' },
    focus: ['modern'],
    oa: true,
  }),

  // ---- Central & Eastern Europe, Greece, Türkiye ----
  site('National Museum in Warsaw', 'PL', 'en', F, 'museum', 'https://mnw.pl/en', {
    links: { Collection: 'https://cyfrowe.mnw.art.pl/' },
    focus: ['encyclopedic'],
  }),
  site('National Gallery Prague', 'CZ', 'en', F, 'museum', 'https://www.ngprague.cz/en', { focus: ['old-masters', 'modern'] }),
  site('Acropolis Museum', 'GR', 'en', F, 'museum', 'https://www.theacropolismuseum.gr/en', { focus: ['antiquities'] }),
  site('National Archaeological Museum, Athens', 'GR', 'en', F, 'museum', 'https://www.namuseum.gr/en/', {
    focus: ['antiquities'],
  }),
  site('Istanbul Modern', 'TR', 'en', F, 'museum', 'https://www.istanbulmodern.org/en', { focus: ['modern', 'photography'] }),

  // ---- Middle East ----
  site('Louvre Abu Dhabi', 'AE', 'en', F, 'museum', 'https://www.louvreabudhabi.ae/en', { focus: ['encyclopedic'] }),
  site('Sharjah Art Foundation', 'AE', 'en', F, 'museum', 'https://www.sharjahart.org/', {
    focus: ['modern'],
    note: 'Runs the Sharjah Biennial.',
  }),
  site('Museum of Islamic Art, Doha', 'QA', 'en', F, 'museum', 'https://mia.org.qa/en/', { focus: ['islamic'] }),
  site('Mathaf: Arab Museum of Modern Art', 'QA', 'en', F, 'museum', 'https://mathaf.org.qa/en/', { focus: ['modern'] }),
  site('The Israel Museum', 'IL', 'en', F, 'museum', 'https://www.imj.org.il/en', { focus: ['encyclopedic', 'antiquities'] }),

  // ---- Africa ----
  site('Grand Egyptian Museum', 'EG', 'en', F, 'museum', 'https://gem.eg/', { focus: ['antiquities'] }),
  site('Zeitz MOCAA', 'ZA', 'en', F, 'museum', 'https://zeitzmocaa.museum/', { focus: ['modern', 'african'] }),
  site('Iziko Museums of South Africa', 'ZA', 'en', F, 'museum', 'https://www.iziko.org.za/', { focus: ['african'] }),
  site('MACAAL — Museum of African Contemporary Art Al Maaden', 'MA', 'en', F, 'museum', 'https://macaal.org/', {
    focus: ['modern', 'african'],
  }),

  // ---- Asia ----
  site('Tokyo National Museum', 'JP', 'en', F, 'museum', 'https://www.tnm.jp/?lang=en', {
    links: { Collection: 'https://colbase.nich.go.jp/?locale=en' },
    focus: ['asian'],
  }),
  site('National Museum of Western Art, Tokyo', 'JP', 'en', F, 'museum', 'https://www.nmwa.go.jp/en/', {
    focus: ['old-masters', 'modern'],
  }),
  site('Kyoto National Museum', 'JP', 'en', F, 'museum', 'https://www.kyohaku.go.jp/eng/', { focus: ['asian'] }),
  site('Mori Art Museum', 'JP', 'en', F, 'museum', 'https://www.mori.art.museum/en/', { focus: ['modern'] }),
  site('21st Century Museum of Contemporary Art, Kanazawa', 'JP', 'en', F, 'museum', 'https://www.kanazawa21.jp/en/', {
    focus: ['modern'],
  }),
  site('National Palace Museum', 'TW', 'en', F, 'museum', 'https://www.npm.gov.tw/en/', {
    links: { 'Open data': 'https://digitalarchive.npm.gov.tw/' },
    focus: ['asian'],
    oa: true,
  }),
  site('The Palace Museum (Forbidden City)', 'CN', 'en', F, 'museum', 'https://en.dpm.org.cn/', {
    links: { Collection: 'https://digicol.dpm.org.cn/' },
    focus: ['asian'],
  }),
  site('Shanghai Museum', 'CN', 'zh', F, 'museum', 'https://www.shanghaimuseum.net/', { focus: ['asian', 'antiquities'] }),
  site('M+', 'HK', 'en', F, 'museum', 'https://www.mplus.org.hk/en/', {
    links: { Collection: 'https://www.mplus.org.hk/en/collection/', Stories: 'https://www.mplus.org.hk/en/magazine/' },
    focus: ['modern', 'design', 'asian'],
  }),
  site('National Museum of Korea', 'KR', 'en', F, 'museum', 'https://www.museum.go.kr/ENG/main/index.do', {
    focus: ['asian', 'antiquities'],
  }),
  site('MMCA — National Museum of Modern and Contemporary Art, Korea', 'KR', 'en', F, 'museum', 'https://www.mmca.go.kr/eng/', {
    focus: ['modern'],
  }),
  site('Leeum Museum of Art', 'KR', 'en', F, 'museum', 'https://www.leeumhoam.org/', { focus: ['asian', 'modern'] }),
  site('National Gallery Singapore', 'SG', 'en', F, 'museum', 'https://www.nationalgallery.sg/', { focus: ['asian', 'modern'] }),
  site('Asian Civilisations Museum', 'SG', 'en', F, 'museum', 'https://www.acm.nhb.gov.sg/', { focus: ['asian', 'islamic'] }),
  site('Museum MACAN', 'ID', 'en', F, 'museum', 'https://www.museummacan.org/', { focus: ['modern', 'asian'] }),
  site('CSMVS — Chhatrapati Shivaji Maharaj Vastu Sangrahalaya', 'IN', 'en', F, 'museum', 'https://csmvs.in/', {
    focus: ['asian', 'encyclopedic'],
  }),
  site('National Museum, New Delhi', 'IN', 'en', F, 'museum', 'https://www.nationalmuseumindia.gov.in/', {
    focus: ['asian', 'antiquities'],
  }),
  site('Kiran Nadar Museum of Art', 'IN', 'en', F, 'museum', 'https://www.knma.org/', { focus: ['modern', 'asian'] }),
  site('MAP — Museum of Art & Photography', 'IN', 'en', F, 'museum', 'https://map-india.org/', {
    focus: ['asian', 'photography', 'modern'],
  }),
  site('Salar Jung Museum', 'IN', 'en', F, 'museum', 'https://www.salarjungmuseum.in/', { focus: ['asian', 'islamic'] }),

  // ---- Oceania ----
  site('National Gallery of Victoria', 'AU', 'en', F, 'museum', 'https://www.ngv.vic.gov.au/', {
    links: { Collection: 'https://www.ngv.vic.gov.au/explore/collection/' },
    focus: ['encyclopedic', 'indigenous'],
  }),
  site('Art Gallery of New South Wales', 'AU', 'en', F, 'museum', 'https://www.artgallery.nsw.gov.au/', {
    links: { Collection: 'https://www.artgallery.nsw.gov.au/collection/' },
    focus: ['indigenous', 'modern', 'asian'],
  }),
  site('National Gallery of Australia', 'AU', 'en', F, 'museum', 'https://nga.gov.au/', { focus: ['indigenous', 'modern'] }),
  site('MONA — Museum of Old and New Art', 'AU', 'en', F, 'museum', 'https://mona.net.au/', { focus: ['modern', 'antiquities'] }),
  site('Museum of Contemporary Art Australia', 'AU', 'en', F, 'museum', 'https://www.mca.com.au/', { focus: ['modern', 'indigenous'] }),
  site('Te Papa Tongarewa', 'NZ', 'en', F, 'museum', 'https://www.tepapa.govt.nz/', {
    links: { Collection: 'https://collections.tepapa.govt.nz/' },
    focus: ['indigenous'],
    oa: true,
  }),
  site('Auckland Art Gallery Toi o Tāmaki', 'NZ', 'en', F, 'museum', 'https://www.aucklandartgallery.com/', {
    focus: ['indigenous', 'modern'],
  }),

  // ================== ONLINE COLLECTIONS & PLATFORMS ==================
  site('Google Arts & Culture', 'INT', 'en', F, 'platform', 'https://artsandculture.google.com/', {
    links: { Explore: 'https://artsandculture.google.com/explore' },
    focus: ['encyclopedic'],
    note: 'Gigapixel zooms, virtual tours and stories from 2,000+ institutions.',
  }),
  site('Europeana', 'NL', 'en', F, 'platform', 'https://www.europeana.eu/en', {
    focus: ['encyclopedic'],
    oa: true,
    note: 'Millions of items from European museums, libraries and archives.',
  }),
  site('Art UK', 'GB', 'en', F, 'platform', 'https://artuk.org/', {
    links: { Artworks: 'https://artuk.org/discover/artworks', Stories: 'https://artuk.org/discover/stories' },
    note: 'Every publicly owned oil painting and sculpture in the UK.',
  }),
  site('Smithsonian Open Access', 'US', 'en', F, 'platform', 'https://www.si.edu/openaccess', {
    focus: ['encyclopedic'],
    oa: true,
  }),
  site('Paris Musées Collections', 'FR', 'en', F, 'platform', 'https://www.parismuseescollections.paris.fr/en', {
    focus: ['modern', 'old-masters'],
    oa: true,
    note: '14 City of Paris museums in one search.',
  }),
  site('Wikimedia Commons', 'INT', 'en', F, 'platform', 'https://commons.wikimedia.org/', { oa: true }),
  site('The Public Domain Review', 'GB', 'en', F, 'platform', 'https://publicdomainreview.org/', {
    oa: true,
    note: 'Essays and curated collections of out-of-copyright images.',
  }),
  site('Gallica (BnF)', 'FR', 'fr', F, 'platform', 'https://gallica.bnf.fr/', {
    note: 'Prints, manuscripts, posters and photographs from the French national library.',
  }),
  site('Library of Congress — Free to Use and Reuse', 'US', 'en', F, 'platform', 'https://www.loc.gov/free-to-use/', {
    focus: ['photography'],
    oa: true,
  }),
  site('Web Gallery of Art', 'INT', 'en', F, 'platform', 'https://www.wga.hu/', { focus: ['old-masters'] }),
  site('Artsy', 'US', 'en', F, 'platform', 'https://www.artsy.net/', {
    links: { Editorial: 'https://www.artsy.net/articles' },
    focus: ['modern'],
  }),
  site('Magnum Photos', 'GB', 'en', F, 'platform', 'https://www.magnumphotos.com/', { focus: ['photography'] }),
  site('Discover Islamic Art (Museum With No Frontiers)', 'INT', 'en', F, 'platform', 'https://islamicart.museumwnf.org/', {
    focus: ['islamic'],
  }),

  // ======================= COURSES & TEACHING =======================
  site('Smarthistory', 'US', 'en', F, 'learn', 'https://smarthistory.org/', {
    links: { Video: 'https://www.youtube.com/user/smarthistoryvideos' },
    focus: ['encyclopedic'],
    note: 'Free, peer-reviewed art history — the best place to start.',
  }),
  site('Khan Academy — Art History', 'US', 'en', F, 'learn', 'https://www.khanacademy.org/humanities/art-history', {
    focus: ['encyclopedic'],
  }),
  site('The Art Story', 'US', 'en', F, 'learn', 'https://www.theartstory.org/', {
    focus: ['modern'],
    note: 'Clear guides to artists and movements.',
  }),
  site('MoMA courses on Coursera', 'US', 'en', L, 'learn', 'https://www.coursera.org/moma', {
    focus: ['modern', 'making'],
  }),
  site('Art History Teaching Resources', 'US', 'en', F, 'learn', 'https://arthistoryteachingresources.org/'),
  site('OpenLearn — History & the Arts', 'GB', 'en', F, 'learn', 'https://www.open.edu/openlearn/history-the-arts'),
  site('The Courtauld — Short Courses', 'GB', 'en', S, 'learn', 'https://courtauld.ac.uk/learn/short-courses/'),
  site('Sotheby’s Institute of Art', 'US', 'en', S, 'learn', 'https://www.sothebysinstitute.com/'),
  site('Christie’s Education', 'GB', 'en', S, 'learn', 'https://www.christies.com/en/christies-education'),
  site('Drawabox', 'INT', 'en', F, 'learn', 'https://drawabox.com/', { focus: ['making'], note: 'Free drawing fundamentals.' }),
  site('Proko', 'US', 'en', L, 'learn', 'https://www.proko.com/', { focus: ['making'], note: 'Figure drawing and anatomy.' }),
  site('New Masters Academy', 'US', 'en', S, 'learn', 'https://www.nma.art/', { focus: ['making'] }),
  site('Domestika', 'ES', 'en', L, 'learn', 'https://www.domestika.org/en', { focus: ['making', 'design'] }),

  // ===================== MAGAZINES & CRITICISM =====================
  site('The Art Newspaper', 'GB', 'en', L, 'magazine', 'https://www.theartnewspaper.com/'),
  site('Artforum', 'US', 'en', S, 'magazine', 'https://www.artforum.com/', { focus: ['modern'] }),
  site('ARTnews', 'US', 'en', F, 'magazine', 'https://www.artnews.com/'),
  site('Art in America', 'US', 'en', L, 'magazine', 'https://www.artnews.com/c/art-in-america/', { focus: ['modern'] }),
  site('Artnet News', 'US', 'en', F, 'magazine', 'https://news.artnet.com/'),
  site('Hyperallergic', 'US', 'en', F, 'magazine', 'https://hyperallergic.com/'),
  site('The Brooklyn Rail', 'US', 'en', F, 'magazine', 'https://brooklynrail.org/', { focus: ['modern'] }),
  site('e-flux', 'US', 'en', F, 'magazine', 'https://www.e-flux.com/', { focus: ['modern'] }),
  site('Juxtapoz', 'US', 'en', F, 'magazine', 'https://www.juxtapoz.com/', { focus: ['modern'] }),
  site('Colossal', 'US', 'en', F, 'magazine', 'https://www.thisiscolossal.com/', { focus: ['modern', 'design'] }),
  site('Aperture', 'US', 'en', L, 'magazine', 'https://aperture.org/', { focus: ['photography'] }),
  site('Frieze', 'GB', 'en', L, 'magazine', 'https://www.frieze.com/', { focus: ['modern'] }),
  site('Apollo', 'GB', 'en', L, 'magazine', 'https://www.apollo-magazine.com/', { focus: ['old-masters', 'modern'] }),
  site('The Burlington Magazine', 'GB', 'en', S, 'magazine', 'https://www.burlington.org.uk/', { focus: ['old-masters'] }),
  site('ArtReview', 'GB', 'en', L, 'magazine', 'https://artreview.com/', { focus: ['modern'] }),
  site('Art Monthly', 'GB', 'en', S, 'magazine', 'https://www.artmonthly.co.uk/', { focus: ['modern'] }),
  site('Elephant', 'GB', 'en', F, 'magazine', 'https://elephant.art/', { focus: ['modern'] }),
  site('Aesthetica', 'GB', 'en', L, 'magazine', 'https://aestheticamagazine.com/', { focus: ['modern', 'photography'] }),
  site('1854 / British Journal of Photography', 'GB', 'en', L, 'magazine', 'https://www.1854.photography/', {
    focus: ['photography'],
  }),
  site('Dezeen', 'GB', 'en', F, 'magazine', 'https://www.dezeen.com/', { focus: ['design'] }),
  site('Wallpaper*', 'GB', 'en', F, 'magazine', 'https://www.wallpaper.com/', { focus: ['design'] }),
  site('LensCulture', 'NL', 'en', L, 'magazine', 'https://www.lensculture.com/', { focus: ['photography'] }),
  site('Daily Art Magazine', 'PL', 'en', F, 'magazine', 'https://www.dailyartmagazine.com/'),
  site('Mousse Magazine', 'IT', 'en', L, 'magazine', 'https://www.moussemagazine.it/', { focus: ['modern'] }),
  site('Designboom', 'IT', 'en', F, 'magazine', 'https://www.designboom.com/', { focus: ['design'] }),
  site('Il Giornale dell’Arte', 'IT', 'it', L, 'magazine', 'https://www.ilgiornaledellarte.com/'),
  site('Spike Art Magazine', 'DE', 'en', L, 'magazine', 'https://www.spikeartmagazine.com/', { focus: ['modern'] }),
  site('Monopol', 'DE', 'de', L, 'magazine', 'https://www.monopol-magazin.de/', { focus: ['modern'] }),
  site('Contemporary And (C&)', 'DE', 'en', F, 'magazine', 'https://contemporaryand.com/', { focus: ['african', 'modern'] }),
  site('Beaux Arts Magazine', 'FR', 'fr', L, 'magazine', 'https://www.beauxarts.com/'),
  site('Connaissance des Arts', 'FR', 'fr', L, 'magazine', 'https://www.connaissancedesarts.com/'),
  site('Le Journal des Arts', 'FR', 'fr', S, 'magazine', 'https://www.lejournaldesarts.fr/'),
  site('El Cultural — Arte', 'ES', 'es', F, 'magazine', 'https://www.elespanol.com/el-cultural/arte/'),
  site('ArchDaily', 'CL', 'en', F, 'magazine', 'https://www.archdaily.com/', { focus: ['design'] }),
  site('Arte al Día', 'AR', 'es', F, 'magazine', 'https://www.artealdia.com/', { focus: ['modern'] }),
  site('Terremoto', 'MX', 'es', F, 'magazine', 'https://terremoto.mx/', { focus: ['modern'] }),
  site('ArtThrob', 'ZA', 'en', F, 'magazine', 'https://artthrob.co.za/', { focus: ['african', 'modern'] }),
  site('Bijutsu Techo', 'JP', 'ja', F, 'magazine', 'https://bijutsutecho.com/', { focus: ['modern'] }),
  site('Tokyo Art Beat', 'JP', 'en', F, 'magazine', 'https://www.tokyoartbeat.com/en', {
    focus: ['modern'],
    note: 'What’s on in Japan’s museums and galleries.',
  }),
  site('ArtAsiaPacific', 'HK', 'en', L, 'magazine', 'https://artasiapacific.com/', { focus: ['asian', 'modern'] }),
  site('STIR', 'IN', 'en', F, 'magazine', 'https://www.stirworld.com/', { focus: ['design', 'modern'] }),
  site('Ocula Magazine', 'NZ', 'en', F, 'magazine', 'https://ocula.com/magazine/', { focus: ['modern'] }),

  // ===================== NEWSPAPER ARTS DESKS =====================
  site('The Guardian — Art & Design', 'GB', 'en', F, 'press', 'https://www.theguardian.com/artanddesign'),
  site('BBC Culture', 'GB', 'en', F, 'press', 'https://www.bbc.com/culture'),
  site('Financial Times — Arts', 'GB', 'en', S, 'press', 'https://www.ft.com/arts'),
  site('The New York Times — Art & Design', 'US', 'en', S, 'press', 'https://www.nytimes.com/section/arts/design'),
  site('Smithsonian Magazine — Arts & Culture', 'US', 'en', F, 'press', 'https://www.smithsonianmag.com/arts-culture/'),
  site('Le Monde — Arts', 'FR', 'fr', S, 'press', 'https://www.lemonde.fr/arts/'),
  site('El País — Arte', 'ES', 'es', L, 'press', 'https://elpais.com/noticias/arte/'),
  site('The Hindu — Art', 'IN', 'en', L, 'press', 'https://www.thehindu.com/entertainment/art/'),
  site('South China Morning Post — Arts & Culture', 'HK', 'en', L, 'press', 'https://www.scmp.com/lifestyle/arts'),
  site('The Japan Times — Art', 'JP', 'en', L, 'press', 'https://www.japantimes.co.jp/culture/art/'),
  site('The Conversation — Arts', 'INT', 'en', F, 'press', 'https://theconversation.com/uk/arts'),

  // ===================== BIENNIALS & ART FAIRS =====================
  site('La Biennale di Venezia', 'IT', 'en', F, 'events', 'https://www.labiennale.org/en', { focus: ['modern'] }),
  site('documenta', 'DE', 'en', F, 'events', 'https://www.documenta.de/en/', { focus: ['modern'] }),
  site('Art Basel', 'CH', 'en', F, 'events', 'https://www.artbasel.com/', {
    links: { Stories: 'https://www.artbasel.com/stories' },
    focus: ['modern'],
  }),
  site('TEFAF', 'NL', 'en', F, 'events', 'https://www.tefaf.com/', { focus: ['old-masters', 'antiquities'] }),
  site('Manifesta', 'NL', 'en', F, 'events', 'https://manifesta.org/', { focus: ['modern'] }),
  site('Liverpool Biennial', 'GB', 'en', F, 'events', 'https://www.biennial.com/', { focus: ['modern'] }),
  site('Istanbul Biennial', 'TR', 'en', F, 'events', 'https://bienal.iksv.org/en', { focus: ['modern'] }),
  site('Bienal de São Paulo', 'BR', 'pt', F, 'events', 'https://www.bienal.org.br/', { focus: ['modern'] }),
  site('Dhaka Art Summit', 'BD', 'en', F, 'events', 'https://www.samdani.com.bd/dhaka-art-summit', { focus: ['modern', 'asian'] }),
  site('Kochi-Muziris Biennale', 'IN', 'en', F, 'events', 'https://www.kochimuzirisbiennale.org/', { focus: ['modern', 'asian'] }),
  site('Gwangju Biennale', 'KR', 'en', F, 'events', 'https://www.gwangjubiennale.org/', { focus: ['modern', 'asian'] }),
  site('Biennale of Sydney', 'AU', 'en', F, 'events', 'https://www.biennaleofsydney.art/', { focus: ['modern'] }),

  // ======================= VIDEO & PODCASTS =======================
  site('Louisiana Channel', 'DK', 'en', F, 'media', 'https://channel.louisiana.dk/', {
    focus: ['modern'],
    note: 'Long-form interviews with artists, writers and architects.',
  }),
  site('Great Art Explained', 'GB', 'en', F, 'media', 'https://www.youtube.com/@GreatArtExplained', {
    note: '15-minute deep dives into single masterpieces.',
  }),
  site('The Art Assignment (PBS)', 'US', 'en', F, 'media', 'https://www.youtube.com/@theartassignment'),
  site('Smarthistory on YouTube', 'US', 'en', F, 'media', 'https://www.youtube.com/user/smarthistoryvideos', { focus: ['encyclopedic'] }),
  site('The Lonely Palette', 'US', 'en', F, 'media', 'https://www.thelonelypalette.com/', {
    note: 'Podcast: one artwork per episode.',
  }),
  site('Exhibition on Screen', 'GB', 'en', L, 'media', 'https://exhibitiononscreen.com/', {
    note: 'Feature-length films about major exhibitions.',
  }),
];
