import type { Access, Outlet } from './common.ts';
import { slug } from './common.ts';

export type HealthType = 'general' | 'public' | 'science' | 'specialist' | 'fitness';

export const TYPE_LABEL: Record<HealthType, string> = {
  general: 'General news',
  public: 'Public broadcaster',
  science: 'Science & research',
  specialist: 'Specialist health reporting',
  fitness: 'Fitness & wellbeing',
};

// Access labels are a best guess; paywalls change often.
//   free = most stories readable without paying · limited = some free / free account / monthly limit
//   subscription = most stories need a paid subscription

type Row = [
  name: string,
  country: string,
  lang: string,
  access: Access,
  type: HealthType,
  url: string,
];

const F: Access = 'free';
const L: Access = 'limited';
const S: Access = 'subscription';

const ROWS: Row[] = [
  // ---- North America: United States ----
  ['NPR Health', 'US', 'en', F, 'public', 'https://www.npr.org/sections/health/'],
  ['PBS NewsHour Health', 'US', 'en', F, 'public', 'https://www.pbs.org/newshour/health'],
  ['KFF Health News', 'US', 'en', F, 'specialist', 'https://kffhealthnews.org/'],
  ['STAT', 'US', 'en', L, 'specialist', 'https://www.statnews.com/'],
  ['Associated Press Health', 'US', 'en', F, 'general', 'https://apnews.com/hub/health'],
  ['NBC News Health', 'US', 'en', F, 'general', 'https://www.nbcnews.com/health'],
  ['CBS News Health', 'US', 'en', F, 'general', 'https://www.cbsnews.com/healthwatch/'],
  ['ABC News Health (US)', 'US', 'en', F, 'general', 'https://abcnews.go.com/Health'],
  ['USA Today Health', 'US', 'en', L, 'general', 'https://www.usatoday.com/news/health/'],
  ['TIME Health', 'US', 'en', L, 'general', 'https://time.com/health/'],
  ['Scientific American Health', 'US', 'en', L, 'science', 'https://www.scientificamerican.com/health/'],
  ['The New York Times Health', 'US', 'en', S, 'general', 'https://www.nytimes.com/section/health'],
  ['The Washington Post Health', 'US', 'en', S, 'general', 'https://www.washingtonpost.com/health/'],
  ['The Wall Street Journal Health', 'US', 'en', S, 'general', 'https://www.wsj.com/health'],
  ['The Atlantic Health', 'US', 'en', S, 'general', 'https://www.theatlantic.com/health/'],
  ['Medical News Today', 'US', 'en', F, 'specialist', 'https://www.medicalnewstoday.com/'],
  ['Science News', 'US', 'en', F, 'science', 'https://www.sciencenews.org/topic/health-medicine'],
  ['Science (AAAS) News', 'US', 'en', F, 'science', 'https://www.science.org/news'],
  ['ScienceDaily Health', 'US', 'en', F, 'science', 'https://www.sciencedaily.com/news/top/health/'],
  ['The Conversation US Health', 'US', 'en', F, 'science', 'https://theconversation.com/us/health'],
  ['Runner’s World', 'US', 'en', F, 'fitness', 'https://www.runnersworld.com/'],
  ['Outside Online Health', 'US', 'en', L, 'fitness', 'https://www.outsideonline.com/health/'],
  ['Experience Life', 'US', 'en', F, 'fitness', 'https://experiencelife.lifetime.life/magazine/'],

  // ---- North America: Canada ----
  ['CBC News Health', 'CA', 'en', F, 'public', 'https://www.cbc.ca/news/health'],
  ['Radio-Canada Santé', 'CA', 'fr', F, 'public', 'https://ici.radio-canada.ca/sante'],
  ['CTV News Health', 'CA', 'en', F, 'general', 'https://www.ctvnews.ca/health/'],
  ['Global News Health', 'CA', 'en', F, 'general', 'https://globalnews.ca/health/'],
  ['The Globe and Mail Health', 'CA', 'en', S, 'general', 'https://www.theglobeandmail.com/life/wellness/'],
  ['Toronto Star Health', 'CA', 'en', L, 'general', 'https://www.thestar.com/life/health_wellness/'],
  ['La Presse Santé', 'CA', 'fr', F, 'general', 'https://www.lapresse.ca/actualites/sante/'],
  ['The Conversation Canada Health', 'CA', 'en', F, 'science', 'https://theconversation.com/ca/health'],

  // ---- Europe: United Kingdom ----
  ['BBC News Health', 'GB', 'en', F, 'public', 'https://www.bbc.com/health'],
  ['The Guardian Health', 'GB', 'en', F, 'general', 'https://www.theguardian.com/society/health'],
  ['The Independent Health', 'GB', 'en', F, 'general', 'https://www.independent.co.uk/life-style/health-and-families'],
  ['Sky News Health', 'GB', 'en', F, 'general', 'https://news.sky.com/topic/health-8223'],
  ['The Times Health & Fitness', 'GB', 'en', S, 'general', 'https://www.thetimes.com/life-style/health-fitness'],
  ['The Telegraph Health', 'GB', 'en', S, 'general', 'https://www.telegraph.co.uk/health-fitness/'],
  ['Financial Times Health', 'GB', 'en', S, 'general', 'https://www.ft.com/health'],
  ['New Scientist Health', 'GB', 'en', L, 'science', 'https://www.newscientist.com/subject/health/'],
  ['The Conversation UK Health', 'GB', 'en', F, 'science', 'https://theconversation.com/uk/health'],

  // ---- Europe: Ireland ----
  ['RTÉ News Health', 'IE', 'en', F, 'public', 'https://www.rte.ie/news/health/'],
  ['The Irish Times Health', 'IE', 'en', L, 'general', 'https://www.irishtimes.com/health/'],

  // ---- Europe: Germany ----
  ['DW Health', 'DE', 'en', F, 'public', 'https://www.dw.com/en/health/s-58123583'],
  ['Der Spiegel Gesundheit', 'DE', 'de', L, 'general', 'https://www.spiegel.de/gesundheit/'],
  ['Süddeutsche Zeitung Gesundheit', 'DE', 'de', L, 'general', 'https://www.sueddeutsche.de/gesundheit'],
  ['ZEIT Gesundheit', 'DE', 'de', L, 'general', 'https://www.zeit.de/gesundheit/index'],

  // ---- Europe: France ----
  ['franceinfo Santé', 'FR', 'fr', F, 'public', 'https://www.francetvinfo.fr/sante/'],
  ['Le Monde Santé', 'FR', 'fr', S, 'general', 'https://www.lemonde.fr/sante/'],
  ['Le Figaro Santé', 'FR', 'fr', L, 'general', 'https://sante.lefigaro.fr/'],
  ['The Conversation France Santé', 'FR', 'fr', F, 'science', 'https://theconversation.com/fr/sante'],

  // ---- Europe: Spain, Italy, Netherlands, Finland, pan-Europe ----
  ['El País Salud', 'ES', 'es', L, 'general', 'https://elpais.com/salud-y-bienestar/'],
  ['El Mundo Salud', 'ES', 'es', F, 'general', 'https://www.elmundo.es/salud.html'],
  ['ANSA Salute e Benessere', 'IT', 'it', F, 'general', 'https://www.ansa.it/canale_saluteebenessere/'],
  ['Corriere della Sera Salute', 'IT', 'it', L, 'general', 'https://www.corriere.it/salute/'],
  ['la Repubblica Salute', 'IT', 'it', L, 'general', 'https://www.repubblica.it/salute/'],
  ['NU.nl Gezondheid', 'NL', 'nl', F, 'general', 'https://www.nu.nl/gezondheid'],
  ['Der Standard Gesundheit', 'AT', 'de', L, 'general', 'https://www.derstandard.at/gesundheit'],
  ['Público Saúde', 'PT', 'pt', L, 'general', 'https://www.publico.pt/saude'],
  ['Euronews Health', 'FR', 'en', F, 'general', 'https://www.euronews.com/health'],
  ['Health Policy Watch', 'CH', 'en', F, 'specialist', 'https://healthpolicy-watch.news/'],

  // ---- Oceania ----
  ['ABC News Health (Australia)', 'AU', 'en', F, 'public', 'https://www.abc.net.au/news/health'],
  ['SBS News Health', 'AU', 'en', F, 'public', 'https://www.sbs.com.au/news/tag/subject/health'],
  ['The Sydney Morning Herald Health', 'AU', 'en', L, 'general', 'https://www.smh.com.au/lifestyle/health-and-wellness'],
  ['Croakey Health Media', 'AU', 'en', F, 'specialist', 'https://www.croakey.org/'],
  ['The Conversation Australia Health', 'AU', 'en', F, 'science', 'https://theconversation.com/au/health'],
  ['RNZ Health', 'NZ', 'en', F, 'public', 'https://www.rnz.co.nz/news/health'],
  ['NZ Herald Health', 'NZ', 'en', L, 'general', 'https://www.nzherald.co.nz/topic/health/'],

  // ---- Asia ----
  ['The Hindu Health', 'IN', 'en', L, 'general', 'https://www.thehindu.com/sci-tech/health/'],
  ['Hindustan Times Health', 'IN', 'en', F, 'general', 'https://www.hindustantimes.com/lifestyle/health'],
  ['The Indian Express Health', 'IN', 'en', F, 'general', 'https://indianexpress.com/section/lifestyle/health/'],
  ['The Times of India Health', 'IN', 'en', F, 'general', 'https://timesofindia.indiatimes.com/life-style/health-fitness'],
  ['ThePrint Health', 'IN', 'en', F, 'specialist', 'https://theprint.in/category/health/'],
  ['The Wire Health', 'IN', 'en', F, 'specialist', 'https://thewire.in/health'],
  ['Down To Earth Health', 'IN', 'en', F, 'specialist', 'https://www.downtoearth.org.in/health'],
  ['Dawn Health', 'PK', 'en', F, 'general', 'https://www.dawn.com/trends/health'],
  ['The Daily Star Health', 'BD', 'en', F, 'general', 'https://www.thedailystar.net/health'],
  ['CNA Health', 'SG', 'en', F, 'public', 'https://www.channelnewsasia.com/topic/health'],
  ['The Straits Times Health', 'SG', 'en', L, 'general', 'https://www.straitstimes.com/singapore/health'],
  ['The Star Health', 'MY', 'en', F, 'general', 'https://www.thestar.com.my/lifestyle/health'],
  ['The Korea Times Health', 'KR', 'en', F, 'general', 'https://www.koreatimes.co.kr/southkorea/health'],
  ['The Jakarta Post Health', 'ID', 'en', L, 'general', 'https://www.thejakartapost.com/life/health'],
  ['Kompas Health', 'ID', 'id', F, 'general', 'https://health.kompas.com/'],
  ['South China Morning Post Health', 'HK', 'en', L, 'general', 'https://www.scmp.com/lifestyle/health-wellness'],

  // ---- Latin America ----
  ['G1 Bem Estar', 'BR', 'pt', F, 'general', 'https://g1.globo.com/bemestar/'],
  ['Agência Brasil Saúde', 'BR', 'pt', F, 'public', 'https://agenciabrasil.ebc.com.br/saude'],
  ['Folha de S.Paulo Equilíbrio e Saúde', 'BR', 'pt', L, 'general', 'https://www1.folha.uol.com.br/equilibrioesaude/'],
  ['Estadão Saúde', 'BR', 'pt', L, 'general', 'https://www.estadao.com.br/saude/'],
  ['Milenio Salud', 'MX', 'es', F, 'general', 'https://www.milenio.com/salud'],
  ['El Universal Salud (Mexico)', 'MX', 'es', F, 'general', 'https://www.eluniversal.com.mx/ciencia-y-salud/'],
  ['La Tercera Salud', 'CL', 'es', L, 'general', 'https://www.latercera.com/etiqueta/salud/'],
  ['Infobae Salud', 'AR', 'es', F, 'general', 'https://www.infobae.com/salud/'],
  ['La Nación Salud', 'AR', 'es', L, 'general', 'https://www.lanacion.com.ar/salud/'],
  ['El Tiempo Salud', 'CO', 'es', L, 'general', 'https://www.eltiempo.com/salud'],

  // ---- Middle East ----
  ['Al Jazeera Health', 'QA', 'en', F, 'public', 'https://www.aljazeera.com/tag/health/'],
  ['The National Health', 'AE', 'en', F, 'general', 'https://www.thenationalnews.com/health/'],
  ['Khaleej Times Health', 'AE', 'en', F, 'general', 'https://www.khaleejtimes.com/lifestyle/health'],
  ['Haaretz Science & Health', 'IL', 'en', S, 'general', 'https://www.haaretz.com/science-and-health'],

  // ---- Africa ----
  ['Health-e News', 'ZA', 'en', F, 'specialist', 'https://health-e.org.za/'],
  ['Spotlight NSP', 'ZA', 'en', F, 'specialist', 'https://www.spotlightnsp.co.za/'],
  ['News24 Health', 'ZA', 'en', L, 'general', 'https://www.news24.com/life/wellness'],
  ['Mail & Guardian Health', 'ZA', 'en', L, 'general', 'https://mg.co.za/tags/health/'],
  ['The Conversation Africa Health', 'ZA', 'en', F, 'science', 'https://theconversation.com/africa/health'],
  ['Premium Times Health', 'NG', 'en', F, 'general', 'https://www.premiumtimesng.com/category/health'],
  ['Punch Healthwise', 'NG', 'en', F, 'general', 'https://healthwise.punchng.com/'],
  ['Nation Africa Health', 'KE', 'en', L, 'general', 'https://nation.africa/kenya/health'],

  // ---- International ----
  ['Reuters Healthcare', 'INT', 'en', L, 'general', 'https://www.reuters.com/business/healthcare-pharmaceuticals/'],
  ['Nature News', 'INT', 'en', F, 'science', 'https://www.nature.com/news'],
];

export const OUTLETS: Outlet[] = ROWS.map(([name, country, lang, access, type, url]) => ({
  id: slug(name),
  name,
  country,
  lang,
  access,
  type,
  url,
}));
