/**
 * Market prices for key farm produce, by region — Nigeria in detail,
 * Africa in general.
 *
 * RULES (read before editing):
 * - Every price comes from a published survey or report. Never invent one.
 * - PRICES VERIFIED 28 December 2026: every row below was checked line
 *   by line against its cited source. Any price that cannot be re-confirmed
 *   against a published source must be REMOVED, not carried forward.
 * - WFP rows are averages across the Borno markets in that month's WFP
 *   market-monitoring release (HDX), converted from the release's
 *   per-mudu prices to per-kg using the release's own mudu weights.
 * - A region only appears when a fresh survey covers it. If a survey is
 *   older than ~6 weeks, it stays only if nothing newer exists — and its
 *   date must show.
 * - This file is updated every Monday by the market-prices cron, which
 *   checks the latest food-price news (Nairametrics Food Price Watch,
 *   BusinessDay market surveys, NBS Selected Food Prices Watch, WFP, NAERLS
 *   weekly market survey, Lagos State Ministry of Agriculture tracker,
 *   KNBS CPI report (Kenya); Numbeo/CityCost for Africa).
 * - When updating, change MARKET_PRICES_UPDATED to the new date.
 */

export const MARKET_PRICES_UPDATED = '28 December 2026';

export type RegionPrice = {
  /** e.g. "Lagos (South-West)" */
  region: string;
  /** e.g. "Mile 12, Daleko, Mushin, Oyingbo" */
  market: string;
  price: string;
  unit: string;
  /** e.g. "Oct 2026" — the survey date, not today. */
  date: string;
  source: string;
};

export type CommodityPrices = {
  commodity: string;
  emoji: string;
  regions: RegionPrice[];
};

/** Nigeria — prices by region. Same food, different price in each region. */
export const COMMODITY_PRICES: CommodityPrices[] = [
  {
    commodity: 'Rice',
    emoji: '🍚',
    regions: [
      {
        region: 'Lagos (South-West)',
        market: 'Mile 12, Daleko, Mushin, Oyingbo',
        price: '₦75,000',
        unit: 'per 50kg bag (Royal Stallion short-grain)',
        date: 'Dec 2026',
        source: 'Nairametrics market survey',
      },
      {
        region: 'Lagos (South-West)',
        market: 'Mile 12, Daleko, Mushin, Oyingbo',
        price: '₦105,000',
        unit: 'per 50kg bag (Mama’s Pride long-grain)',
        date: 'Dec 2026',
        source: 'Nairametrics market survey',
      },
      {
        region: 'Lagos (South-West)',
        market: 'Lagos markets',
        price: '₦74,111',
        unit: 'per 50kg bag (imported long-grain, state average)',
        date: 'Dec 2026',
        source: 'Lagos State Ministry of Agriculture tracker',
      },
      {
        region: 'Lagos (South-West)',
        market: 'Lagos markets',
        price: '₦59,833',
        unit: 'per 50kg bag (Nigerian-milled, state average)',
        date: 'Dec 2026',
        source: 'Lagos State Ministry of Agriculture tracker',
      },
      {
        region: 'Enugu (South-East)',
        market: 'Enugu markets',
        price: '₦80,000',
        unit: 'per 50kg bag (local)',
        date: 'Dec 2026',
        source: 'Vanguard market survey',
      },
      {
        region: 'Enugu (South-East)',
        market: 'Enugu markets',
        price: '₦95,000',
        unit: 'per 50kg bag (foreign)',
        date: 'Dec 2026',
        source: 'Vanguard market survey',
      },
      {
        region: 'Abuja (North-Central)',
        market: 'Dei-Dei',
        price: '₦87,000 – ₦90,000',
        unit: 'per 50kg bag (foreign)',
        date: '23 Dec 2026',
        source: 'ICIR market survey',
      },
      {
        region: 'Sokoto (North-West)',
        market: 'Old Market',
        price: '₦115,000 – ₦120,000',
        unit: 'per 50kg bag (Thailand long-grain)',
        date: 'Dec 2026',
        source: 'Punch market survey',
      },
      {
        region: 'Bayelsa (South-South)',
        market: 'Swali Market, Yenagoa',
        price: '₦80,000 – ₦88,000',
        unit: 'per 50kg bag (by brand)',
        date: 'Dec 2026',
        source: 'Punch market survey',
      },
      {
        region: 'Kano (North-West)',
        market: 'Dawanau',
        price: '₦104,000 – ₦108,000',
        unit: 'per 100kg bag (local milled)',
        date: 'Nov 2026',
        source: 'Daily Trust market survey',
      },
      {
        region: 'Katsina (North-West)',
        market: 'Katsina markets',
        price: '₦71,000 – ₦74,000',
        unit: 'per 50kg bag (locally milled)',
        date: 'Dec 2026',
        source: 'Daily Trust market survey',
      },
      {
        region: 'Benue (North-Central)',
        market: 'Makurdi markets (Wadata, Aliade, Gbajimgba, Otukpo)',
        price: '₦58,000',
        unit: 'per 50kg bag (local)',
        date: 'Nov 2026',
        source: 'Daily Trust market survey',
      },
      {
        region: 'Borno (North-East)',
        market: 'Borno markets',
        price: '₦1,616',
        unit: 'per kg (imported)',
        date: '15 Nov 2026',
        source: 'WFP market monitoring (HDX)',
      },
      {
        region: 'Borno (North-East)',
        market: 'Monday Market, Maiduguri',
        price: '₦75,000',
        unit: 'per 100kg bag (milled)',
        date: '15 Nov 2026',
        source: 'NAERLS weekly market survey',
      },
    ],
  },
  {
    commodity: 'Maize',
    emoji: '🌽',
    regions: [
      {
        region: 'Lagos (South-West)',
        market: 'Mile 12, Daleko, Mushin, Oyingbo',
        price: '₦60,000',
        unit: 'per 50kg bag (yellow and white)',
        date: 'Dec 2026',
        source: 'Nairametrics market survey',
      },
      {
        region: 'Kano (North-West)',
        market: 'Dawanau',
        price: '₦44,500',
        unit: 'per 100kg bag',
        date: 'Nov 2026',
        source: 'Daily Trust market survey',
      },
      {
        region: 'Katsina (North-West)',
        market: 'Katsina central market',
        price: '₦50,000 – ₦52,000',
        unit: 'per 100kg bag',
        date: 'Nov 2026',
        source: 'Daily Trust market survey',
      },
      {
        region: 'Benue (North-Central)',
        market: 'Makurdi markets',
        price: '₦60,000',
        unit: 'per 50kg sack',
        date: 'Nov 2026',
        source: 'Daily Trust market survey',
      },
      {
        region: 'Borno (North-East)',
        market: 'Borno markets',
        price: '₦909',
        unit: 'per kg (maize flour)',
        date: '15 Nov 2026',
        source: 'WFP market monitoring (HDX)',
      },
      {
        region: 'Abia (South-East)',
        market: 'Umuahia',
        price: '₦66,500',
        unit: 'per 100kg bag (white)',
        date: '15 Nov 2026',
        source: 'NAERLS weekly market survey',
      },
      {
        region: 'Niger (North-Central)',
        market: 'Bida',
        price: '₦37,000',
        unit: 'per 100kg bag (white)',
        date: '15 Nov 2026',
        source: 'NAERLS weekly market survey',
      },
    ],
  },
  {
    commodity: 'Garri',
    emoji: '🥣',
    regions: [
      {
        region: 'Lagos (South-West)',
        market: 'Mile 12, Daleko, Mushin, Oyingbo',
        price: '₦35,000',
        unit: 'per 50kg bag (white)',
        date: 'Dec 2026',
        source: 'Nairametrics market survey',
      },
      {
        region: 'Lagos (South-West)',
        market: 'Mile 12, Daleko, Mushin, Oyingbo',
        price: '₦25,000',
        unit: 'per 50kg bag (yellow)',
        date: 'Dec 2026',
        source: 'Nairametrics market survey',
      },
      {
        region: 'Abia (South-East)',
        market: 'Abia markets',
        price: '₦1,076',
        unit: 'per kg (white)',
        date: 'May 2026',
        source: 'NBS Selected Food Prices Watch',
      },
      {
        region: 'Plateau (North-Central)',
        market: 'Plateau markets',
        price: '₦521',
        unit: 'per kg (white)',
        date: 'May 2026',
        source: 'NBS Selected Food Prices Watch',
      },
      {
        region: 'Niger (North-Central)',
        market: 'Bida',
        price: '₦22,000',
        unit: 'per 50kg bag',
        date: '15 Nov 2026',
        source: 'NAERLS weekly market survey',
      },
    ],
  },
  {
    commodity: 'Beans',
    emoji: '🫘',
    regions: [
      {
        region: 'Lagos (South-West)',
        market: 'Mile 12, Daleko, Mushin, Oyingbo, Ile-Epo',
        price: '₦75,000 – ₦80,000',
        unit: 'per 50kg bag (brown)',
        date: 'Nov 2026',
        source: 'Nairametrics market survey',
      },
      {
        region: 'Lagos (South-West)',
        market: 'Mile 12, Daleko, Mushin, Oyingbo, Ile-Epo',
        price: '₦85,000 – ₦95,000',
        unit: 'per 50kg bag (oloyin)',
        date: 'Nov 2026',
        source: 'Nairametrics market survey',
      },
      {
        region: 'Oyo (South-West)',
        market: 'Oyo markets',
        price: '₦1,942',
        unit: 'per kg (brown)',
        date: 'May 2026',
        source: 'NBS Selected Food Prices Watch',
      },
      {
        region: 'Taraba (North-East)',
        market: 'Taraba markets',
        price: '₦760',
        unit: 'per kg (brown)',
        date: 'May 2026',
        source: 'NBS Selected Food Prices Watch',
      },
      {
        region: 'Kano (North-West)',
        market: 'Dawanau',
        price: '₦72,000 – ₦95,000',
        unit: 'per 100kg bag',
        date: 'Nov 2026',
        source: 'Daily Trust market survey',
      },
      {
        region: 'Katsina (North-West)',
        market: 'Katsina central market',
        price: '₦110,000',
        unit: 'per 100kg bag',
        date: 'Nov 2026',
        source: 'Daily Trust market survey',
      },
      {
        region: 'Borno (North-East)',
        market: 'Borno markets',
        price: '₦1,224',
        unit: 'per kg (red)',
        date: '15 Nov 2026',
        source: 'WFP market monitoring (HDX)',
      },
      {
        region: 'Port Harcourt (South-South)',
        market: 'Creek Road',
        price: '₦135,000',
        unit: 'per 100kg bag (brown)',
        date: '15 Nov 2026',
        source: 'NAERLS weekly market survey',
      },
    ],
  },
  {
    commodity: 'Yam',
    emoji: '🍠',
    regions: [
      {
        region: 'Lagos (South-West)',
        market: 'Mushin',
        price: '₦3,000',
        unit: 'per tuber (medium)',
        date: 'Dec 2026',
        source: 'Lagos State Ministry of Agriculture tracker',
      },
      {
        region: 'Bayelsa (South-South)',
        market: 'Swali Market, Yenagoa',
        price: '₦4,000 – ₦5,000',
        unit: 'per tuber (medium)',
        date: 'Dec 2026',
        source: 'Punch market survey',
      },
      {
        region: 'Borno (North-East)',
        market: 'Borno markets',
        price: '₦1,102',
        unit: 'per kg',
        date: '15 Nov 2026',
        source: 'WFP market monitoring (HDX)',
      },
    ],
  },
  {
    commodity: 'Tomatoes',
    emoji: '🍅',
    regions: [
      {
        region: 'Lagos (South-West)',
        market: 'Mile 12, Daleko, Mushin, Oyingbo',
        price: '₦40,000',
        unit: 'per big basket (round)',
        date: 'Dec 2026',
        source: 'Nairametrics market survey',
      },
      {
        region: 'Lagos (South-West)',
        market: 'Mile 12, Daleko, Mushin, Oyingbo',
        price: '₦32,000',
        unit: 'per big basket (oval)',
        date: 'Dec 2026',
        source: 'Nairametrics market survey',
      },
      {
        region: 'Lagos (South-West)',
        market: 'Lagos markets',
        price: '₦1,538',
        unit: 'per kg (state average, excl. Fresh Food Hub outlier)',
        date: 'Dec 2026',
        source: 'Lagos State Ministry of Agriculture tracker',
      },
      {
        region: 'Ekiti (South-West)',
        market: 'Ekiti markets',
        price: '₦1,017',
        unit: 'per kg',
        date: 'May 2026',
        source: 'NBS Selected Food Prices Watch',
      },
      {
        region: 'Borno (North-East)',
        market: 'Borno markets',
        price: '₦543',
        unit: 'per kg',
        date: '15 Nov 2026',
        source: 'WFP market monitoring (HDX)',
      },
    ],
  },
  {
    commodity: 'Millet',
    emoji: '🌾',
    regions: [
      {
        region: 'Kano (North-West)',
        market: 'Dawanau',
        price: '₦42,500',
        unit: 'per 100kg bag',
        date: 'Nov 2026',
        source: 'Daily Trust market survey',
      },
      {
        region: 'Benue (North-Central)',
        market: 'Makurdi markets',
        price: '₦65,000',
        unit: 'per 100kg bag',
        date: 'Nov 2026',
        source: 'Daily Trust market survey',
      },
      {
        region: 'Yobe (North-East)',
        market: 'Sunday Market, Damaturu',
        price: '₦35,000',
        unit: 'per 100kg bag',
        date: '15 Nov 2026',
        source: 'NAERLS weekly market survey',
      },
    ],
  },
  {
    commodity: 'Sorghum',
    emoji: '🌱',
    regions: [
      {
        region: 'Kano (North-West)',
        market: 'Dawanau',
        price: '₦41,000',
        unit: 'per 100kg bag',
        date: 'Nov 2026',
        source: 'Daily Trust market survey',
      },
      {
        region: 'Katsina (North-West)',
        market: 'Katsina central market',
        price: '₦35,000',
        unit: 'per 100kg bag',
        date: 'Nov 2026',
        source: 'Daily Trust market survey',
      },
      {
        region: 'Yobe (North-East)',
        market: 'Sunday Market, Damaturu',
        price: '₦25,000',
        unit: 'per 100kg bag (white)',
        date: '15 Nov 2026',
        source: 'NAERLS weekly market survey',
      },
    ],
  },
];

/** National averages (NBS Selected Food Prices Watch, May 2026, per kg). */
export const NATIONAL_AVERAGES: { commodity: string; price: string }[] = [
  { commodity: 'Local rice (short-grain)', price: '₦1,905 per kg' },
  { commodity: 'Imported rice (long-grain)', price: '₦2,246 per kg' },
  { commodity: 'White maize', price: '₦816 per kg' },
  { commodity: 'Garri (white)', price: '₦813 per kg' },
  { commodity: 'Garri (yellow)', price: '₦865 per kg' },
  { commodity: 'Beans (brown)', price: '₦1,345 per kg' },
  { commodity: 'Beans (white)', price: '₦1,297 per kg' },
  { commodity: 'Yam tuber', price: '₦2,347 per kg' },
];

/** Africa in general — crowd-sourced prices (Numbeo, CityCost) plus
 *  official KNBS/WRSC figures; treat as a guide. */
export type AfricaPrice = {
  country: string;
  city: string;
  commodity: string;
  price: string;
  unit: string;
  date: string;
  source: string;
};

export const AFRICA_PRICES: AfricaPrice[] = [
  {
    country: 'Kenya',
    city: 'Nairobi',
    commodity: 'White rice',
    price: 'KSh 208',
    unit: 'per kg',
    date: 'Dec 2026',
    source: 'Numbeo',
  },
  {
    country: 'Ghana',
    city: 'Accra',
    commodity: 'White rice',
    price: '₵31',
    unit: 'per kg',
    date: 'Dec 2026',
    source: 'Numbeo',
  },
  {
    country: 'Ghana',
    city: 'Kumasi',
    commodity: 'White rice',
    price: '₵25',
    unit: 'per kg',
    date: 'Dec 2026',
    source: 'CityCost',
  },
  {
    country: 'Kenya',
    city: 'National average',
    commodity: 'Maize (white)',
    price: 'KSh 4,710',
    unit: 'per 90kg sack',
    date: '14 Dec 2026',
    source: 'WRSC weekly market analysis',
  },
  {
    country: 'Kenya',
    city: 'National average',
    commodity: 'Beans (Rosecoco)',
    price: 'KSh 16,545',
    unit: 'per 90kg sack',
    date: '14 Dec 2026',
    source: 'WRSC weekly market analysis',
  },
  {
    country: 'Kenya',
    city: 'National average',
    commodity: 'Tomatoes',
    price: 'KSh 111',
    unit: 'per kg',
    date: 'Nov 2026',
    source: 'KNBS CPI report',
  },
  {
    country: 'Kenya',
    city: 'National average',
    commodity: 'Beans',
    price: 'KSh 190',
    unit: 'per kg',
    date: 'Nov 2026',
    source: 'KNBS CPI report',
  },
  {
    country: 'Kenya',
    city: 'National average',
    commodity: 'Maize flour',
    price: 'KSh 82',
    unit: 'per kg (loose)',
    date: 'Nov 2026',
    source: 'KNBS CPI report',
  },
  {
    country: 'Kenya',
    city: 'Nairobi',
    commodity: 'Tomatoes',
    price: 'KSh 134',
    unit: 'per kg',
    date: 'Dec 2026',
    source: 'Numbeo',
  },
  {
    country: 'Ghana',
    city: 'Accra',
    commodity: 'Tomatoes',
    price: '₵37',
    unit: 'per kg',
    date: 'Dec 2026',
    source: 'Numbeo',
  },
  {
    country: 'Ghana',
    city: 'Kumasi',
    commodity: 'Tomatoes',
    price: '₵30',
    unit: 'per kg',
    date: 'Dec 2026',
    source: 'CityCost',
  },
];
