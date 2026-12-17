import type { Access, Outlet } from './common.ts';
import { makeSite } from './site.ts';

export type BooksType = 'review' | 'ideas' | 'discover' | 'library' | 'learn' | 'media' | 'press';

export const TYPE_LABEL: Record<BooksType, string> = {
  review: 'Literary review & magazine',
  ideas: 'Essays & ideas',
  discover: 'Book discovery & prizes',
  library: 'Free library & archive',
  learn: 'Lectures & courses',
  media: 'Podcast & video',
  press: 'Newspaper books desk',
};

export type Focus =
  | 'fiction'
  | 'nonfiction'
  | 'poetry'
  | 'translation'
  | 'classics'
  | 'philosophy'
  | 'history'
  | 'science'
  | 'audio';

export const FOCUS_LABEL: Record<Focus, string> = {
  fiction: 'Fiction',
  nonfiction: 'Non-fiction',
  poetry: 'Poetry',
  translation: 'World literature & translation',
  classics: 'Classics & public domain',
  philosophy: 'Philosophy',
  history: 'History',
  science: 'Science & big ideas',
  audio: 'Audiobooks & listening',
};

const F: Access = 'free';
const L: Access = 'limited';
const S: Access = 'subscription';

const site = makeSite<BooksType, Focus>();

export const OUTLETS: Outlet[] = [
  // ================= LITERARY REVIEWS & MAGAZINES =================
  site('London Review of Books', 'GB', 'en', L, 'review', 'https://www.lrb.co.uk/', {
    links: { Podcasts: 'https://www.lrb.co.uk/podcasts-and-videos' },
    focus: ['nonfiction', 'fiction', 'history'],
  }),
  site('The Times Literary Supplement', 'GB', 'en', S, 'review', 'https://www.the-tls.com/', { focus: ['nonfiction', 'fiction'] }),
  site('Literary Review', 'GB', 'en', S, 'review', 'https://literaryreview.co.uk/', { focus: ['nonfiction', 'fiction'] }),
  site('Granta', 'GB', 'en', L, 'review', 'https://granta.com/', { focus: ['fiction', 'translation'] }),
  site('The White Review', 'GB', 'en', F, 'review', 'https://www.thewhitereview.org/', { focus: ['fiction', 'poetry'] }),
  site('Wasafiri', 'GB', 'en', L, 'review', 'https://www.wasafiri.org/', { focus: ['translation', 'fiction'] }),
  site('The New York Review of Books', 'US', 'en', S, 'review', 'https://www.nybooks.com/', {
    focus: ['nonfiction', 'history', 'fiction'],
  }),
  site('The Paris Review', 'US', 'en', L, 'review', 'https://www.theparisreview.org/', {
    links: { Interviews: 'https://www.theparisreview.org/interviews', Daily: 'https://www.theparisreview.org/blog/' },
    focus: ['fiction', 'poetry'],
    note: 'The “Writers at Work” interview archive is a treasure.',
  }),
  site('Literary Hub', 'US', 'en', F, 'review', 'https://lithub.com/', {
    links: { 'Book Marks': 'https://bookmarks.reviews/' },
    focus: ['fiction', 'nonfiction'],
    note: 'Book Marks aggregates critics’ reviews of new books.',
  }),
  site('Los Angeles Review of Books', 'US', 'en', F, 'review', 'https://lareviewofbooks.org/', { focus: ['nonfiction', 'fiction'] }),
  site('Electric Literature', 'US', 'en', F, 'review', 'https://electricliterature.com/', { focus: ['fiction'] }),
  site('n+1', 'US', 'en', L, 'review', 'https://www.nplusonemag.com/', { focus: ['fiction', 'nonfiction'] }),
  site('The Believer', 'US', 'en', L, 'review', 'https://www.thebeliever.net/', { focus: ['nonfiction', 'fiction'] }),
  site('Kirkus Reviews', 'US', 'en', F, 'review', 'https://www.kirkusreviews.com/', { focus: ['fiction', 'nonfiction'] }),
  site('Publishers Weekly', 'US', 'en', L, 'review', 'https://www.publishersweekly.com/', { focus: ['fiction', 'nonfiction'] }),
  site('Poetry Foundation', 'US', 'en', F, 'review', 'https://www.poetryfoundation.org/', {
    links: { Poems: 'https://www.poetryfoundation.org/poems', 'Poetry magazine': 'https://www.poetryfoundation.org/poetrymagazine' },
    focus: ['poetry'],
  }),
  site('Poets.org (Academy of American Poets)', 'US', 'en', F, 'review', 'https://poets.org/', {
    links: { 'Poem-a-Day': 'https://poets.org/poem-a-day' },
    focus: ['poetry'],
  }),
  site('Words Without Borders', 'US', 'en', F, 'review', 'https://wordswithoutborders.org/', { focus: ['translation'] }),
  site('Asymptote', 'SG', 'en', F, 'review', 'https://www.asymptotejournal.com/', { focus: ['translation', 'poetry'] }),
  site('ArabLit', 'INT', 'en', F, 'review', 'https://arablit.org/', { focus: ['translation'] }),
  site('Paper Republic', 'CN', 'en', F, 'review', 'https://paper-republic.org/', {
    focus: ['translation'],
    note: 'Chinese literature in English translation.',
  }),
  site('Quill & Quire', 'CA', 'en', L, 'review', 'https://quillandquire.com/', { focus: ['fiction', 'nonfiction'] }),
  site('Literary Review of Canada', 'CA', 'en', L, 'review', 'https://reviewcanada.ca/', { focus: ['nonfiction'] }),
  site('Australian Book Review', 'AU', 'en', L, 'review', 'https://www.australianbookreview.com.au/', {
    focus: ['fiction', 'nonfiction'],
  }),
  site('Sydney Review of Books', 'AU', 'en', F, 'review', 'https://sydneyreviewofbooks.com/', { focus: ['fiction', 'nonfiction'] }),
  site('Brittle Paper', 'NG', 'en', F, 'review', 'https://brittlepaper.com/', {
    focus: ['fiction', 'translation'],
    note: 'African literature news and reviews.',
  }),
  site('The Johannesburg Review of Books', 'ZA', 'en', F, 'review', 'https://johannesburgreviewofbooks.com/', {
    focus: ['fiction', 'poetry'],
  }),
  site('En attendant Nadeau', 'FR', 'fr', F, 'review', 'https://www.en-attendant-nadeau.fr/', { focus: ['fiction', 'nonfiction'] }),
  site('Perlentaucher', 'DE', 'de', F, 'review', 'https://www.perlentaucher.de/', {
    focus: ['fiction', 'nonfiction'],
    note: 'Daily digest of German-language book reviews.',
  }),
  site('Letras Libres', 'MX', 'es', F, 'review', 'https://letraslibres.com/', { focus: ['fiction', 'nonfiction'] }),
  site('Quatro Cinco Um', 'BR', 'pt', L, 'review', 'https://quatrocincoum.com.br/', { focus: ['fiction', 'nonfiction'] }),

  // ======================= ESSAYS & IDEAS =======================
  site('Aeon', 'GB', 'en', F, 'ideas', 'https://aeon.co/', {
    links: { Psyche: 'https://psyche.co/', Videos: 'https://aeon.co/videos' },
    focus: ['philosophy', 'science', 'history'],
  }),
  site('The Marginalian', 'US', 'en', F, 'ideas', 'https://www.themarginalian.org/', {
    focus: ['philosophy', 'poetry', 'science'],
    note: 'Maria Popova’s essays on books, art and meaning.',
  }),
  site('Noema', 'US', 'en', F, 'ideas', 'https://www.noemamag.com/', { focus: ['philosophy', 'science'] }),
  site('Nautilus', 'US', 'en', L, 'ideas', 'https://nautil.us/', { focus: ['science'] }),
  site('Quanta Magazine', 'US', 'en', F, 'ideas', 'https://www.quantamagazine.org/', { focus: ['science'] }),
  site('Lapham’s Quarterly', 'US', 'en', L, 'ideas', 'https://www.laphamsquarterly.org/', { focus: ['history'] }),
  site('The Hedgehog Review', 'US', 'en', L, 'ideas', 'https://hedgehogreview.com/', { focus: ['philosophy'] }),
  site('Public Books', 'US', 'en', F, 'ideas', 'https://www.publicbooks.org/', { focus: ['nonfiction'] }),
  site('JSTOR Daily', 'US', 'en', F, 'ideas', 'https://daily.jstor.org/', { focus: ['history', 'science'] }),
  site('Asterisk', 'US', 'en', F, 'ideas', 'https://asteriskmag.com/', { focus: ['science'] }),
  site('Big Think', 'US', 'en', F, 'ideas', 'https://bigthink.com/', { focus: ['science', 'philosophy'] }),
  site('Arts & Letters Daily', 'US', 'en', F, 'ideas', 'https://www.aldaily.com/', {
    focus: ['nonfiction'],
    note: 'Hand-picked essays and reviews from across the web, daily.',
  }),
  site('3 Quarks Daily', 'US', 'en', F, 'ideas', 'https://3quarksdaily.com/', { focus: ['science', 'philosophy'] }),
  site('Longreads', 'US', 'en', F, 'ideas', 'https://longreads.com/', { focus: ['nonfiction'] }),
  site('Works in Progress', 'GB', 'en', F, 'ideas', 'https://worksinprogress.co/', { focus: ['science', 'history'] }),
  site('Philosophy Now', 'GB', 'en', L, 'ideas', 'https://philosophynow.org/', { focus: ['philosophy'] }),
  site('History Today', 'GB', 'en', L, 'ideas', 'https://www.historytoday.com/', { focus: ['history'] }),
  site('The Browser', 'GB', 'en', S, 'ideas', 'https://thebrowser.com/', {
    focus: ['nonfiction'],
    note: 'Five great reads a day, curated.',
  }),
  site('Daily Nous', 'US', 'en', F, 'ideas', 'https://dailynous.com/', { focus: ['philosophy'] }),

  // ================== BOOK DISCOVERY & PRIZES ==================
  site('Five Books', 'GB', 'en', F, 'discover', 'https://fivebooks.com/', {
    focus: ['nonfiction', 'fiction'],
    note: 'Experts each recommend the five best books on their subject.',
  }),
  site('Shepherd', 'US', 'en', F, 'discover', 'https://shepherd.com/', { note: 'Authors recommend favourite books by topic.' }),
  site('Goodreads', 'US', 'en', F, 'discover', 'https://www.goodreads.com/'),
  site('The StoryGraph', 'US', 'en', F, 'discover', 'https://app.thestorygraph.com/', {
    note: 'Mood- and pace-based recommendations; imports Goodreads.',
  }),
  site('LibraryThing', 'US', 'en', F, 'discover', 'https://www.librarything.com/'),
  site('Bookshop.org', 'US', 'en', F, 'discover', 'https://bookshop.org/', { note: 'Buy online while supporting independent shops.' }),
  site('The Booker Prizes', 'GB', 'en', F, 'discover', 'https://thebookerprizes.com/', { focus: ['fiction', 'translation'] }),
  site('Women’s Prize', 'GB', 'en', F, 'discover', 'https://womensprize.com/', { focus: ['fiction', 'nonfiction'] }),
  site('AKO Caine Prize for African Writing', 'GB', 'en', F, 'discover', 'https://www.caineprize.com/', { focus: ['fiction'] }),
  site('Nobel Prize in Literature', 'SE', 'en', F, 'discover', 'https://www.nobelprize.org/prizes/literature/', {
    focus: ['fiction', 'poetry', 'translation'],
  }),
  site('Pulitzer Prizes', 'US', 'en', F, 'discover', 'https://www.pulitzer.org/', { focus: ['fiction', 'nonfiction', 'poetry'] }),
  site('National Book Foundation', 'US', 'en', F, 'discover', 'https://www.nationalbook.org/', {
    focus: ['fiction', 'nonfiction', 'poetry'],
  }),
  site('The Hugo Awards', 'INT', 'en', F, 'discover', 'https://www.thehugoawards.org/', {
    focus: ['fiction'],
    note: 'Science fiction and fantasy.',
  }),
  site('Académie Goncourt', 'FR', 'fr', F, 'discover', 'https://www.academiegoncourt.com/', { focus: ['fiction'] }),

  // =================== FREE LIBRARIES & ARCHIVES ===================
  site('Project Gutenberg', 'US', 'en', F, 'library', 'https://www.gutenberg.org/', {
    links: { 'Top 100': 'https://www.gutenberg.org/browse/scores/top' },
    focus: ['classics'],
    note: '75,000+ free public-domain ebooks.',
  }),
  site('Standard Ebooks', 'US', 'en', F, 'library', 'https://standardebooks.org/', {
    focus: ['classics'],
    note: 'Beautifully typeset, carefully proofed public-domain ebooks.',
  }),
  site('Internet Archive', 'US', 'en', F, 'library', 'https://archive.org/', {
    links: { 'Open Library': 'https://openlibrary.org/' },
    focus: ['classics', 'nonfiction'],
    note: 'Open Library lends modern books for free with an account.',
  }),
  site('HathiTrust Digital Library', 'US', 'en', F, 'library', 'https://www.hathitrust.org/', { focus: ['classics', 'history'] }),
  site('Digital Public Library of America', 'US', 'en', F, 'library', 'https://dp.la/', { focus: ['history'] }),
  site('Libby (public library ebooks)', 'US', 'en', F, 'library', 'https://libbyapp.com/', {
    focus: ['audio', 'fiction', 'nonfiction'],
    note: 'Borrow ebooks and audiobooks with a library card.',
  }),
  site('LibriVox', 'INT', 'en', F, 'library', 'https://librivox.org/', {
    focus: ['audio', 'classics'],
    note: 'Free public-domain audiobooks read by volunteers.',
  }),
  site('Wikisource', 'INT', 'en', F, 'library', 'https://en.wikisource.org/', { focus: ['classics'] }),
  site('Perseus Digital Library', 'US', 'en', F, 'library', 'https://www.perseus.tufts.edu/hopper/', {
    focus: ['classics', 'history'],
    note: 'Greek and Latin texts with translations.',
  }),
  site('Stanford Encyclopedia of Philosophy', 'US', 'en', F, 'library', 'https://plato.stanford.edu/', { focus: ['philosophy'] }),
  site('Internet Encyclopedia of Philosophy', 'US', 'en', F, 'library', 'https://iep.utm.edu/', { focus: ['philosophy'] }),
  site('Poetry Archive', 'GB', 'en', F, 'library', 'https://poetryarchive.org/', {
    focus: ['poetry', 'audio'],
    note: 'Poets reading their own work.',
  }),
  site('British Library', 'GB', 'en', F, 'library', 'https://www.bl.uk/', { focus: ['history', 'classics'] }),
  site('Bodleian Digital', 'GB', 'en', F, 'library', 'https://digital.bodleian.ox.ac.uk/', { focus: ['history', 'classics'] }),
  site('Gallica (BnF)', 'FR', 'fr', F, 'library', 'https://gallica.bnf.fr/', { focus: ['classics', 'history'] }),
  site('Aozora Bunko', 'JP', 'ja', F, 'library', 'https://www.aozora.gr.jp/', {
    focus: ['classics', 'translation'],
    note: 'Japanese public-domain literature.',
  }),
  site('Chinese Text Project', 'INT', 'zh', F, 'library', 'https://ctext.org/', {
    focus: ['classics', 'philosophy'],
    note: 'Pre-modern Chinese texts, many with English translation.',
  }),
  site('Rekhta', 'IN', 'en', F, 'library', 'https://www.rekhta.org/', {
    focus: ['poetry', 'translation'],
    note: 'The largest archive of Urdu poetry, with meanings and transliteration.',
  }),

  // ===================== LECTURES & COURSES =====================
  site('Open Yale Courses', 'US', 'en', F, 'learn', 'https://oyc.yale.edu/', {
    focus: ['fiction', 'philosophy', 'history'],
    note: 'Full lecture series, e.g. Milton, the American Novel, Death.',
  }),
  site('ModPo (Modern & Contemporary American Poetry)', 'US', 'en', F, 'learn', 'https://modpo.org/', { focus: ['poetry'] }),
  site('Gresham College', 'GB', 'en', F, 'learn', 'https://www.gresham.ac.uk/', {
    focus: ['history', 'science', 'philosophy'],
    note: 'Free public lectures since 1597.',
  }),
  site('Oxford Podcasts', 'GB', 'en', F, 'learn', 'https://podcasts.ox.ac.uk/', { focus: ['philosophy', 'history', 'science'] }),
  site('The Royal Institution', 'GB', 'en', F, 'learn', 'https://www.rigb.org/', {
    links: { Video: 'https://www.youtube.com/@TheRoyalInstitution' },
    focus: ['science'],
  }),
  site('The Great Courses', 'US', 'en', S, 'learn', 'https://www.thegreatcourses.com/', {
    focus: ['history', 'philosophy', 'science'],
  }),
  site('Crash Course', 'US', 'en', F, 'learn', 'https://www.youtube.com/@crashcourse', {
    focus: ['history', 'philosophy', 'fiction'],
    note: 'Literature, philosophy and history in short videos.',
  }),

  // ===================== PODCASTS & VIDEO =====================
  site('In Our Time (BBC Radio 4)', 'GB', 'en', F, 'media', 'https://www.bbc.co.uk/programmes/b006qykl', {
    focus: ['history', 'philosophy', 'science', 'audio'],
    note: '1,000+ episodes of experts discussing one idea, book or era.',
  }),
  site('Philosophy Bites', 'GB', 'en', F, 'media', 'https://philosophybites.com/', { focus: ['philosophy', 'audio'] }),
  site('Backlisted', 'GB', 'en', F, 'media', 'https://www.backlisted.fm/', {
    focus: ['fiction', 'audio'],
    note: 'Podcast giving new life to old books.',
  }),
  site('History Extra Podcast', 'GB', 'en', F, 'media', 'https://www.historyextra.com/podcast/', { focus: ['history', 'audio'] }),
  site('The Partially Examined Life', 'US', 'en', F, 'media', 'https://partiallyexaminedlife.com/', {
    focus: ['philosophy', 'audio'],
  }),
  site('Hidden Brain', 'US', 'en', F, 'media', 'https://hiddenbrain.org/', { focus: ['science', 'audio'] }),

  // ===================== NEWSPAPER BOOKS DESKS =====================
  site('The Guardian — Books', 'GB', 'en', F, 'press', 'https://www.theguardian.com/books'),
  site('Financial Times — Books', 'GB', 'en', S, 'press', 'https://www.ft.com/books'),
  site('The Irish Times — Books', 'IE', 'en', L, 'press', 'https://www.irishtimes.com/culture/books/'),
  site('The New York Times — Books', 'US', 'en', S, 'press', 'https://www.nytimes.com/section/books'),
  site('NPR Books', 'US', 'en', F, 'press', 'https://www.npr.org/books/', {
    links: { 'Books We Love': 'https://apps.npr.org/best-books/' },
  }),
  site('CBC Books', 'CA', 'en', F, 'press', 'https://www.cbc.ca/books'),
  site('Le Monde des livres', 'FR', 'fr', S, 'press', 'https://www.lemonde.fr/livres/'),
  site('Die Zeit — Literatur', 'DE', 'de', L, 'press', 'https://www.zeit.de/kultur/literatur/index'),
  site('Babelia (El País)', 'ES', 'es', L, 'press', 'https://elpais.com/babelia/'),
  site('The Hindu — Books', 'IN', 'en', L, 'press', 'https://www.thehindu.com/books/'),
  site('The Sydney Morning Herald — Books', 'AU', 'en', L, 'press', 'https://www.smh.com.au/culture/books'),
];
