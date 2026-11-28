// data.js — every figure the site shows, each with its source and year.
// Values are rounded from the official releases named in `source`.

export const HEADLINE = [
  { label: 'Population', value: '283.5 million', note: 'Fourth most populous country', source: 'BPS population projection, mid-2024', tone: '' },
  { label: 'GDP', value: 'US$1.40 trillion', note: 'Largest economy in Southeast Asia', source: 'World Bank, 2024', tone: 'amber' },
  { label: 'GDP per capita', value: 'US$4,925', note: 'Upper-middle income since 2023', source: 'World Bank, 2024', tone: '' },
  { label: 'Inflation', value: '1.57%', note: 'Year on year, December', source: 'BPS consumer price index, 2024', tone: 'amber' },
  { label: 'Unemployment', value: '4.91%', note: 'Open unemployment rate, August', source: 'BPS Sakernas labour survey, 2024', tone: '' },
  { label: 'Poverty rate', value: '8.57%', note: 'Share below the poverty line, September', source: 'BPS, 2024', tone: 'amber' },
  { label: 'Life expectancy', value: '72.4 years', note: 'At birth, both sexes', source: 'BPS, 2024', tone: '' },
  { label: 'Internet users', value: '221.6 million', note: '79.5% of the population online', source: 'APJII internet survey, 2024', tone: 'amber' },
];

// Annual series. `points` are [year, value] pairs.
export const SERIES = {
  population: {
    title: 'Population', unit: 'million people', decimals: 1,
    source: 'BPS: censuses and intercensal projections',
    points: [[2015, 255.5], [2016, 258.5], [2017, 261.4], [2018, 264.2], [2019, 266.9], [2020, 270.2], [2021, 272.7], [2022, 275.8], [2023, 278.7], [2024, 283.5]],
  },
  growth: {
    title: 'Real GDP growth', unit: '% per year', decimals: 2,
    source: 'BPS national accounts',
    points: [[2015, 4.88], [2016, 5.03], [2017, 5.07], [2018, 5.17], [2019, 5.02], [2020, -2.07], [2021, 3.70], [2022, 5.31], [2023, 5.05], [2024, 5.03]],
  },
  inflation: {
    title: 'Inflation (December, year on year)', unit: '%', decimals: 2,
    source: 'BPS consumer price index',
    points: [[2015, 3.35], [2016, 3.02], [2017, 3.61], [2018, 3.13], [2019, 2.72], [2020, 1.68], [2021, 1.87], [2022, 5.51], [2023, 2.61], [2024, 1.57]],
  },
  unemployment: {
    title: 'Open unemployment rate (August)', unit: '% of labour force', decimals: 2,
    source: 'BPS Sakernas labour force survey',
    points: [[2019, 5.23], [2020, 7.07], [2021, 6.49], [2022, 5.86], [2023, 5.32], [2024, 4.91]],
  },
  poverty: {
    title: 'Poverty rate (September)', unit: '% of population', decimals: 2,
    source: 'BPS poverty measurement (Susenas)',
    points: [[2019, 9.22], [2020, 10.19], [2021, 9.71], [2022, 9.54], [2023, 9.36], [2024, 8.57]],
  },
  hdi: {
    title: 'Human Development Index', unit: 'index (0–100 scale)', decimals: 1,
    source: 'BPS (IPM, new method)',
    points: [[2019, 71.9], [2020, 71.9], [2021, 72.3], [2022, 73.8], [2023, 74.4], [2024, 75.0]],
  },
};

// Age structure, share of population by five-year group, 2024 (BPS projection, rounded).
export const PYRAMID = [
  ['0–4', 7.6, 7.3], ['5–9', 7.8, 7.5], ['10–14', 7.9, 7.6], ['15–19', 7.8, 7.5],
  ['20–24', 7.6, 7.4], ['25–29', 7.3, 7.2], ['30–34', 6.9, 6.9], ['35–39', 6.4, 6.5],
  ['40–44', 5.8, 6.0], ['45–49', 5.1, 5.4], ['50–54', 4.4, 4.8], ['55–59', 3.7, 4.1],
  ['60–64', 3.0, 3.4], ['65–69', 2.3, 2.7], ['70+', 2.4, 3.2],
];

// GDP by sector, share of GDP 2024 (BPS national accounts, rounded).
export const SECTORS = [
  ['Manufacturing', 18.9], ['Wholesale & retail trade', 13.1], ['Agriculture, forestry & fishing', 12.6],
  ['Construction', 9.8], ['Mining & quarrying', 8.5], ['Transport & storage', 6.4],
  ['Information & communication', 4.3], ['Financial services', 4.2], ['All other sectors', 22.2],
];

// Largest provinces by population, 2024 (BPS, rounded). poverty = September 2024 rate where published.
export const PROVINCES = [
  { name: 'West Java', pop: 50.35, capital: 'Bandung', poverty: 7.5 },
  { name: 'East Java', pop: 41.81, capital: 'Surabaya', poverty: 9.8 },
  { name: 'Central Java', pop: 38.28, capital: 'Semarang', poverty: 9.6 },
  { name: 'North Sumatra', pop: 15.59, capital: 'Medan', poverty: 7.2 },
  { name: 'Banten', pop: 12.31, capital: 'Serang', poverty: 5.9 },
  { name: 'Jakarta (DKI)', pop: 10.68, capital: 'Jakarta', poverty: 4.1 },
  { name: 'South Sulawesi', pop: 9.46, capital: 'Makassar', poverty: 8.1 },
  { name: 'Lampung', pop: 9.42, capital: 'Bandar Lampung', poverty: 10.7 },
  { name: 'South Sumatra', pop: 9.03, capital: 'Palembang', poverty: 10.0 },
  { name: 'Riau', pop: 6.84, capital: 'Pekanbaru', poverty: 6.7 },
  { name: 'West Sumatra', pop: 5.84, capital: 'Padang', poverty: 5.4 },
  { name: 'Yogyakarta (DI)', pop: 3.89, capital: 'Yogyakarta', poverty: 10.4 },
];

export const SOCIETY = [
  { label: 'Life expectancy', value: '72.4 years', note: 'At birth; women 74.6, men 70.2', source: 'BPS, 2024' },
  { label: 'Child stunting', value: '21.5%', note: 'Children under five stunted', source: 'Ministry of Health (SKI), 2023' },
  { label: 'Literacy rate', value: '96.7%', note: 'Population aged 15 and over', source: 'BPS Susenas, 2023' },
  { label: 'Mean years of schooling', value: '9.2 years', note: 'Adults aged 25 and over', source: 'BPS (IPM component), 2024' },
  { label: 'Human Development Index', value: '75.0', note: '“High” category, up from 74.4', source: 'BPS (IPM), 2024' },
  { label: 'Internet penetration', value: '79.5%', note: '221.6 million users', source: 'APJII, 2024' },
];

export const RELEASES = [
  ['Monthly', 'Inflation (CPI) and trade — first working day of the month'],
  ['Quarterly', 'GDP growth and sector accounts — early February, May, August, November'],
  ['Twice a year', 'Labour force (Sakernas, February & August) and poverty (March & September)'],
  ['Annually', 'Population projections, Human Development Index, regional accounts'],
  ['Every 10 years', 'Population census — last held in 2020 (270.2 million counted)'],
];

export const GLOSSARY = [
  ['BPS', 'Badan Pusat Statistik, Indonesia’s national statistics office. Its releases are the source for most figures here.'],
  ['Open unemployment rate', 'People without work who are actively looking, as a share of the labour force (Sakernas survey).'],
  ['Poverty line', 'The monthly spending per person needed for basic food and non-food needs; BPS sets it from the Susenas survey.'],
  ['IPM / HDI', 'Indeks Pembangunan Manusia: health, education and living-standard dimensions combined on a 0–100 scale.'],
  ['Stunting', 'Height-for-age more than two standard deviations below the WHO median in children under five.'],
  ['GRDP', 'Gross regional domestic product: the value added produced in a province, the regional counterpart of GDP.'],
];
