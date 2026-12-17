import type { Access, Outlet } from './common.ts';
import { makeSite } from './site.ts';

export type FoodTravelType =
  | 'recipes'
  | 'food-writing'
  | 'restaurants'
  | 'guides'
  | 'travel-writing'
  | 'practical'
  | 'tourism'
  | 'heritage'
  | 'media'
  | 'press';

export const TYPE_LABEL: Record<FoodTravelType, string> = {
  recipes: 'Recipes & cooking',
  'food-writing': 'Food & drink writing',
  restaurants: 'Restaurant guides & awards',
  guides: 'Travel guides & planning',
  'travel-writing': 'Travel magazines & writing',
  practical: 'Visas, health & safety',
  tourism: 'Official tourism board',
  heritage: 'Heritage & national parks',
  media: 'Video & podcast',
  press: 'Newspaper food & travel desk',
};

export type Focus =
  | 'world-cuisines'
  | 'baking'
  | 'plant-based'
  | 'drinks'
  | 'food-science'
  | 'budget'
  | 'outdoors'
  | 'slow-travel'
  | 'city'
  | 'luxury';

export const FOCUS_LABEL: Record<Focus, string> = {
  'world-cuisines': 'World cuisines',
  baking: 'Baking',
  'plant-based': 'Vegetarian & plant-based',
  drinks: 'Wine, coffee & cocktails',
  'food-science': 'Food science & technique',
  budget: 'Budget',
  outdoors: 'Outdoors & hiking',
  'slow-travel': 'Rail & slow travel',
  city: 'City guides',
  luxury: 'Fine dining & luxury',
};

const F: Access = 'free';
const L: Access = 'limited';
const S: Access = 'subscription';

const site = makeSite<FoodTravelType, Focus>();

export const OUTLETS: Outlet[] = [
  // ======================= RECIPES & COOKING =======================
  site('Serious Eats', 'US', 'en', F, 'recipes', 'https://www.seriouseats.com/', {
    focus: ['food-science'],
    note: 'Tested recipes that explain why they work.',
  }),
  site('NYT Cooking', 'US', 'en', S, 'recipes', 'https://cooking.nytimes.com/'),
  site('America’s Test Kitchen', 'US', 'en', S, 'recipes', 'https://www.americastestkitchen.com/', { focus: ['food-science'] }),
  site('Bon Appétit', 'US', 'en', L, 'recipes', 'https://www.bonappetit.com/'),
  site('Epicurious', 'US', 'en', L, 'recipes', 'https://www.epicurious.com/'),
  site('Food52', 'US', 'en', F, 'recipes', 'https://food52.com/'),
  site('The Kitchn', 'US', 'en', F, 'recipes', 'https://www.thekitchn.com/'),
  site('Smitten Kitchen', 'US', 'en', F, 'recipes', 'https://smittenkitchen.com/'),
  site('King Arthur Baking', 'US', 'en', F, 'recipes', 'https://www.kingarthurbaking.com/recipes', { focus: ['baking'] }),
  site('Sally’s Baking Addiction', 'US', 'en', F, 'recipes', 'https://sallysbakingaddiction.com/', { focus: ['baking'] }),
  site('Budget Bytes', 'US', 'en', F, 'recipes', 'https://www.budgetbytes.com/', { focus: ['budget'] }),
  site('Minimalist Baker', 'US', 'en', F, 'recipes', 'https://minimalistbaker.com/', { focus: ['plant-based'] }),
  site('Rainbow Plant Life', 'US', 'en', F, 'recipes', 'https://rainbowplantlife.com/', { focus: ['plant-based'] }),
  site('The Mediterranean Dish', 'US', 'en', F, 'recipes', 'https://www.themediterraneandish.com/', { focus: ['world-cuisines'] }),
  site('The Woks of Life', 'US', 'en', F, 'recipes', 'https://thewoksoflife.com/', { focus: ['world-cuisines'] }),
  site('Maangchi', 'US', 'en', F, 'recipes', 'https://www.maangchi.com/', { focus: ['world-cuisines'], note: 'Korean home cooking.' }),
  site('Pati Jinich', 'US', 'en', F, 'recipes', 'https://patijinich.com/', { focus: ['world-cuisines'], note: 'Mexican home cooking.' }),
  site('Immaculate Bites', 'US', 'en', F, 'recipes', 'https://www.africanbites.com/', {
    focus: ['world-cuisines'],
    note: 'African and Caribbean recipes.',
  }),
  site('Hot Thai Kitchen', 'CA', 'en', F, 'recipes', 'https://hot-thai-kitchen.com/', { focus: ['world-cuisines'] }),
  site('BBC Good Food', 'GB', 'en', F, 'recipes', 'https://www.bbcgoodfood.com/'),
  site('Ottolenghi', 'GB', 'en', F, 'recipes', 'https://ottolenghi.co.uk/', { focus: ['plant-based', 'world-cuisines'] }),
  site('delicious. magazine', 'GB', 'en', F, 'recipes', 'https://www.deliciousmagazine.co.uk/'),
  site('RecipeTin Eats', 'AU', 'en', F, 'recipes', 'https://www.recipetineats.com/'),
  site('Just One Cookbook', 'JP', 'en', F, 'recipes', 'https://www.justonecookbook.com/', { focus: ['world-cuisines'] }),
  site('Hebbars Kitchen', 'IN', 'en', F, 'recipes', 'https://hebbarskitchen.com/', { focus: ['world-cuisines', 'plant-based'] }),
  site('Swasthi’s Recipes', 'IN', 'en', F, 'recipes', 'https://www.indianhealthyrecipes.com/', { focus: ['world-cuisines'] }),
  site('Archana’s Kitchen', 'IN', 'en', F, 'recipes', 'https://www.archanaskitchen.com/', { focus: ['world-cuisines', 'plant-based'] }),
  site('Panlasang Pinoy', 'PH', 'en', F, 'recipes', 'https://panlasangpinoy.com/', { focus: ['world-cuisines'] }),
  site('Mexico in My Kitchen', 'MX', 'en', F, 'recipes', 'https://www.mexicoinmykitchen.com/', { focus: ['world-cuisines'] }),
  site('Marmiton', 'FR', 'fr', F, 'recipes', 'https://www.marmiton.org/'),
  site('GialloZafferano', 'IT', 'it', F, 'recipes', 'https://www.giallozafferano.it/'),
  site('Chefkoch', 'DE', 'de', F, 'recipes', 'https://www.chefkoch.de/'),
  site('Directo al Paladar', 'ES', 'es', F, 'recipes', 'https://www.directoalpaladar.com/'),

  // ===================== FOOD & DRINK WRITING =====================
  site('Eater', 'US', 'en', F, 'food-writing', 'https://www.eater.com/', { focus: ['city'] }),
  site('Saveur', 'US', 'en', F, 'food-writing', 'https://www.saveur.com/', { focus: ['world-cuisines'] }),
  site('Food & Wine', 'US', 'en', F, 'food-writing', 'https://www.foodandwine.com/', { focus: ['drinks'] }),
  site('TASTE', 'US', 'en', F, 'food-writing', 'https://tastecooking.com/'),
  site('Gastro Obscura', 'US', 'en', F, 'food-writing', 'https://www.atlasobscura.com/gastro', { focus: ['world-cuisines'] }),
  site('TasteAtlas', 'INT', 'en', F, 'food-writing', 'https://www.tasteatlas.com/', {
    focus: ['world-cuisines'],
    note: 'Map of traditional dishes and where to eat them.',
  }),
  site('Fine Dining Lovers', 'IT', 'en', F, 'food-writing', 'https://www.finedininglovers.com/', { focus: ['luxury'] }),
  site('Punch', 'US', 'en', F, 'food-writing', 'https://punchdrink.com/', { focus: ['drinks'] }),
  site('Wine Folly', 'US', 'en', F, 'food-writing', 'https://winefolly.com/', { focus: ['drinks'] }),
  site('Sprudge', 'US', 'en', F, 'food-writing', 'https://sprudge.com/', { focus: ['drinks'], note: 'Coffee culture.' }),
  site('Decanter', 'GB', 'en', L, 'food-writing', 'https://www.decanter.com/', { focus: ['drinks'] }),
  site('JancisRobinson.com', 'GB', 'en', S, 'food-writing', 'https://www.jancisrobinson.com/', { focus: ['drinks'] }),
  site('Difford’s Guide', 'GB', 'en', F, 'food-writing', 'https://www.diffordsguide.com/', { focus: ['drinks'] }),

  // ================= RESTAURANT GUIDES & AWARDS =================
  site('MICHELIN Guide', 'FR', 'en', F, 'restaurants', 'https://guide.michelin.com/', { focus: ['luxury', 'city'] }),
  site('The World’s 50 Best Restaurants', 'GB', 'en', F, 'restaurants', 'https://www.the50.com/', { focus: ['luxury'] }),
  site('La Liste', 'FR', 'en', F, 'restaurants', 'https://www.laliste.com/', { focus: ['luxury'] }),
  site('Gault&Millau', 'FR', 'fr', F, 'restaurants', 'https://www.gaultmillau.com/', { focus: ['luxury'] }),
  site('Opinionated About Dining', 'US', 'en', F, 'restaurants', 'https://www.opinionatedaboutdining.com/', { focus: ['luxury'] }),
  site('James Beard Foundation', 'US', 'en', F, 'restaurants', 'https://www.jamesbeard.org/'),
  site('The Infatuation', 'US', 'en', F, 'restaurants', 'https://www.theinfatuation.com/', { focus: ['city'] }),
  site('Gambero Rosso', 'IT', 'it', L, 'restaurants', 'https://www.gamberorosso.it/', { focus: ['drinks'] }),
  site('Tabelog', 'JP', 'en', F, 'restaurants', 'https://tabelog.com/en/', { focus: ['city'], note: 'Japan’s go-to restaurant ratings.' }),
  site('Zomato', 'IN', 'en', F, 'restaurants', 'https://www.zomato.com/', { focus: ['city'] }),

  // ===================== TRAVEL GUIDES & PLANNING =====================
  site('Lonely Planet', 'INT', 'en', F, 'guides', 'https://www.lonelyplanet.com/', { focus: ['budget'] }),
  site('Wikivoyage', 'INT', 'en', F, 'guides', 'https://en.wikivoyage.org/', { note: 'Free, community-written travel guides.' }),
  site('Atlas Obscura', 'US', 'en', F, 'guides', 'https://www.atlasobscura.com/', { note: 'The world’s hidden wonders.' }),
  site('Rick Steves', 'US', 'en', F, 'guides', 'https://www.ricksteves.com/', {
    links: { Video: 'https://www.ricksteves.com/watch-read-listen/video/tv-show' },
    focus: ['slow-travel'],
  }),
  site('Fodor’s Travel', 'US', 'en', F, 'guides', 'https://www.fodors.com/'),
  site('Frommer’s', 'US', 'en', F, 'guides', 'https://www.frommers.com/'),
  site('Nomadic Matt', 'US', 'en', F, 'guides', 'https://www.nomadicmatt.com/', { focus: ['budget'] }),
  site('AllTrails', 'US', 'en', L, 'guides', 'https://www.alltrails.com/', { focus: ['outdoors'] }),
  site('Rough Guides', 'GB', 'en', F, 'guides', 'https://www.roughguides.com/'),
  site('The Man in Seat 61', 'GB', 'en', F, 'guides', 'https://www.seat61.com/', {
    focus: ['slow-travel'],
    note: 'How to travel anywhere by train.',
  }),
  site('Time Out', 'GB', 'en', F, 'guides', 'https://www.timeout.com/', { focus: ['city'] }),
  site('Culture Trip', 'GB', 'en', F, 'guides', 'https://theculturetrip.com/', { focus: ['city'] }),
  site('Rome2Rio', 'AU', 'en', F, 'guides', 'https://www.rome2rio.com/', { note: 'Every way to get from A to B.' }),
  site('Japan Guide', 'JP', 'en', F, 'guides', 'https://www.japan-guide.com/'),
  site('Le Routard', 'FR', 'fr', F, 'guides', 'https://www.routard.com/', { focus: ['budget'] }),

  // ===================== TRAVEL MAGAZINES & WRITING =====================
  site('Condé Nast Traveler', 'US', 'en', F, 'travel-writing', 'https://www.cntraveler.com/', { focus: ['luxury'] }),
  site('Travel + Leisure', 'US', 'en', F, 'travel-writing', 'https://www.travelandleisure.com/', { focus: ['luxury'] }),
  site('National Geographic Travel', 'US', 'en', L, 'travel-writing', 'https://www.nationalgeographic.com/travel', {
    focus: ['outdoors'],
  }),
  site('AFAR', 'US', 'en', F, 'travel-writing', 'https://www.afar.com/'),
  site('Roads & Kingdoms', 'US', 'en', F, 'travel-writing', 'https://roadsandkingdoms.com/', {
    focus: ['world-cuisines', 'city'],
    note: 'Food, travel and culture, co-founded with Anthony Bourdain.',
  }),
  site('Outside', 'US', 'en', L, 'travel-writing', 'https://www.outsideonline.com/', { focus: ['outdoors'] }),
  site('BBC Travel', 'GB', 'en', F, 'travel-writing', 'https://www.bbc.com/travel'),
  site('Wanderlust', 'GB', 'en', F, 'travel-writing', 'https://www.wanderlust.co.uk/'),
  site('Suitcase', 'GB', 'en', L, 'travel-writing', 'https://suitcasemag.com/'),
  site('Sidetracked', 'GB', 'en', L, 'travel-writing', 'https://www.sidetracked.com/', { focus: ['outdoors'] }),
  site('Monocle', 'GB', 'en', S, 'travel-writing', 'https://monocle.com/', { focus: ['city'] }),
  site('México Desconocido', 'MX', 'es', F, 'travel-writing', 'https://www.mexicodesconocido.com.mx/'),
  site('Outlook Traveller', 'IN', 'en', F, 'travel-writing', 'https://www.outlooktraveller.com/'),
  site('escape.com.au', 'AU', 'en', F, 'travel-writing', 'https://www.escape.com.au/'),

  // ===================== VISAS, HEALTH & SAFETY =====================
  site('IATA Travel Centre', 'INT', 'en', F, 'practical', 'https://www.iatatravelcentre.com/', {
    note: 'Passport, visa and health entry rules by country.',
  }),
  site('CDC Travelers’ Health', 'US', 'en', F, 'practical', 'https://wwwnc.cdc.gov/travel', { note: 'Vaccines and health notices.' }),
  site('US State Department Travel Advisories', 'US', 'en', F, 'practical', 'https://travel.state.gov/content/travel/en/traveladvisories/traveladvisories.html'),
  site('UK Foreign Travel Advice', 'GB', 'en', F, 'practical', 'https://www.gov.uk/foreign-travel-advice'),
  site('Smartraveller', 'AU', 'en', F, 'practical', 'https://www.smartraveller.gov.au/'),
  site('Canada Travel Advice', 'CA', 'en', F, 'practical', 'https://travel.gc.ca/travelling/advisories'),

  // ===================== OFFICIAL TOURISM BOARDS =====================
  site('Brand USA (GoUSA)', 'US', 'en', F, 'tourism', 'https://www.gousa.com/'),
  site('Destination Canada', 'CA', 'en', F, 'tourism', 'https://travel.destinationcanada.com/'),
  site('Visit Mexico', 'MX', 'en', F, 'tourism', 'https://visitmexico.com/'),
  site('Peru Travel', 'PE', 'en', F, 'tourism', 'https://www.peru.travel/en'),
  site('VisitBritain', 'GB', 'en', F, 'tourism', 'https://www.visitbritain.com/'),
  site('Explore France', 'FR', 'en', F, 'tourism', 'https://www.france.fr/en'),
  site('Italia.it', 'IT', 'en', F, 'tourism', 'https://www.italia.it/en'),
  site('Spain.info', 'ES', 'en', F, 'tourism', 'https://www.spain.info/en/'),
  site('Visit Portugal', 'PT', 'en', F, 'tourism', 'https://www.visitportugal.com/en'),
  site('Visit Greece', 'GR', 'en', F, 'tourism', 'https://www.visitgreece.gr/'),
  site('Switzerland Tourism', 'CH', 'en', F, 'tourism', 'https://www.myswitzerland.com/', { focus: ['outdoors', 'slow-travel'] }),
  site('Visit Norway', 'NO', 'en', F, 'tourism', 'https://www.visitnorway.com/', { focus: ['outdoors'] }),
  site('Go Türkiye', 'TR', 'en', F, 'tourism', 'https://goturkiye.com/'),
  site('Visit Dubai', 'AE', 'en', F, 'tourism', 'https://www.visitdubai.com/', { focus: ['luxury', 'city'] }),
  site('Experience Egypt', 'EG', 'en', F, 'tourism', 'https://www.experienceegypt.eg/'),
  site('Visit Morocco', 'MA', 'en', F, 'tourism', 'https://www.visitmorocco.com/en'),
  site('Magical Kenya', 'KE', 'en', F, 'tourism', 'https://www.magicalkenya.com/', { focus: ['outdoors'] }),
  site('South African Tourism', 'ZA', 'en', F, 'tourism', 'https://www.southafrica.net/'),
  site('Incredible India', 'IN', 'en', F, 'tourism', 'https://www.incredibleindia.gov.in/'),
  site('Japan National Tourism Organization', 'JP', 'en', F, 'tourism', 'https://www.japan.travel/en/'),
  site('Visit Korea', 'KR', 'en', F, 'tourism', 'https://english.visitkorea.or.kr/'),
  site('Amazing Thailand', 'TH', 'en', F, 'tourism', 'https://www.tourismthailand.org/'),
  site('Visit Vietnam', 'VN', 'en', F, 'tourism', 'https://vietnam.travel/'),
  site('Visit Singapore', 'SG', 'en', F, 'tourism', 'https://www.visitsingapore.com/', { focus: ['city'] }),
  site('Wonderful Indonesia', 'ID', 'en', F, 'tourism', 'https://www.indonesia.travel/'),
  site('Tourism Australia', 'AU', 'en', F, 'tourism', 'https://www.australia.com/'),
  site('100% Pure New Zealand', 'NZ', 'en', F, 'tourism', 'https://www.newzealand.com/', { focus: ['outdoors'] }),

  // ===================== HERITAGE & NATIONAL PARKS =====================
  site('UNESCO World Heritage Centre', 'INT', 'en', F, 'heritage', 'https://whc.unesco.org/', {
    links: { 'The List': 'https://whc.unesco.org/en/list/' },
  }),
  site('US National Park Service', 'US', 'en', F, 'heritage', 'https://www.nps.gov/', { focus: ['outdoors'] }),
  site('Parks Canada', 'CA', 'en', F, 'heritage', 'https://parks.canada.ca/', { focus: ['outdoors'] }),
  site('National Trust', 'GB', 'en', L, 'heritage', 'https://www.nationaltrust.org.uk/'),
  site('English Heritage', 'GB', 'en', L, 'heritage', 'https://www.english-heritage.org.uk/'),
  site('Parks Australia', 'AU', 'en', F, 'heritage', 'https://parksaustralia.gov.au/', { focus: ['outdoors'] }),
  site('Department of Conservation (Great Walks)', 'NZ', 'en', F, 'heritage', 'https://www.doc.govt.nz/', {
    focus: ['outdoors'],
  }),

  // ===================== VIDEO & PODCASTS =====================
  site('J. Kenji López-Alt', 'US', 'en', F, 'media', 'https://www.youtube.com/@JKenjiLopezAlt', { focus: ['food-science'] }),
  site('Chinese Cooking Demystified', 'US', 'en', F, 'media', 'https://www.youtube.com/@ChineseCookingDemystified', {
    focus: ['world-cuisines'],
  }),
  site('Joshua Weissman', 'US', 'en', F, 'media', 'https://www.youtube.com/@JoshuaWeissman'),
  site('Babish Culinary Universe', 'US', 'en', F, 'media', 'https://www.youtube.com/c/bingingwithbabish'),
  site('Mark Wiens', 'TH', 'en', F, 'media', 'https://www.youtube.com/@MarkWiens', {
    focus: ['world-cuisines'],
    note: 'Street food around the world.',
  }),
  site('Wolters World', 'US', 'en', F, 'media', 'https://www.youtube.com/@WoltersWorld', { note: 'Honest travel tips by destination.' }),
  site('Gastropod', 'US', 'en', F, 'media', 'https://gastropod.com/', { focus: ['food-science'], note: 'Food through science and history.' }),
  site('The Sporkful', 'US', 'en', F, 'media', 'https://www.sporkful.com/'),
  site('Amateur Traveler', 'US', 'en', F, 'media', 'https://amateurtraveler.com/'),
  site('The Food Programme (BBC Radio 4)', 'GB', 'en', F, 'media', 'https://www.bbc.co.uk/programmes/b006qnx3'),

  // ================= NEWSPAPER FOOD & TRAVEL DESKS =================
  site('The Guardian — Food', 'GB', 'en', F, 'press', 'https://www.theguardian.com/food'),
  site('The Guardian — Travel', 'GB', 'en', F, 'press', 'https://www.theguardian.com/travel'),
  site('The Independent — Travel', 'GB', 'en', F, 'press', 'https://www.independent.co.uk/travel'),
  site('The Telegraph — Travel', 'GB', 'en', L, 'press', 'https://www.telegraph.co.uk/travel/'),
  site('FT — HTSI', 'GB', 'en', S, 'press', 'https://www.ft.com/htsi', { focus: ['luxury'] }),
  site('The New York Times — Food', 'US', 'en', S, 'press', 'https://www.nytimes.com/section/food'),
  site('The New York Times — Travel', 'US', 'en', S, 'press', 'https://www.nytimes.com/section/travel', {
    note: 'Home of “36 Hours” city guides.',
  }),
  site('CNN Travel', 'US', 'en', F, 'press', 'https://edition.cnn.com/travel'),
  site('El Comidista (El País)', 'ES', 'es', F, 'press', 'https://elpais.com/gastronomia/el-comidista/'),
  site('El Viajero (El País)', 'ES', 'es', F, 'press', 'https://elpais.com/elviajero/'),
  site('The Hindu — Food', 'IN', 'en', L, 'press', 'https://www.thehindu.com/food/'),
  site('South China Morning Post — Food & Drink', 'HK', 'en', L, 'press', 'https://www.scmp.com/lifestyle/food-drink'),
  site('Good Food (Sydney Morning Herald)', 'AU', 'en', F, 'press', 'https://www.smh.com.au/goodfood'),
  site('Traveller (Sydney Morning Herald)', 'AU', 'en', F, 'press', 'https://www.smh.com.au/traveller'),
];
