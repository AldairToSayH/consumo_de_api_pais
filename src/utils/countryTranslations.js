const regionTranslations = {
  Africa: 'África',
  Americas: 'América',
  Antarctic: 'Antártida',
  Asia: 'Asia',
  Europe: 'Europa',
  Oceania: 'Oceanía',
}

const subregionTranslations = {
  'Australia and New Zealand': 'Australia y Nueva Zelanda',
  Caribbean: 'Caribe',
  'Central America': 'América Central',
  'Central Asia': 'Asia Central',
  'Eastern Africa': 'África Oriental',
  'Eastern Asia': 'Asia Oriental',
  'Eastern Europe': 'Europa Oriental',
  Melanesia: 'Melanesia',
  Micronesia: 'Micronesia',
  'Middle Africa': 'África Central',
  'North America': 'América del Norte',
  'Northern Africa': 'África del Norte',
  'Northern Europe': 'Europa del Norte',
  Polynesia: 'Polinesia',
  'South America': 'América del Sur',
  'South-Eastern Asia': 'Sudeste Asiático',
  'Southern Africa': 'África Austral',
  'Southern Asia': 'Asia del Sur',
  'Southern Europe': 'Europa del Sur',
  'Western Africa': 'África Occidental',
  'Western Asia': 'Asia Occidental',
  'Western Europe': 'Europa Occidental',
}

const languageTranslations = {
  Arabic: 'Árabe',
  Chinese: 'Chino',
  Dutch: 'Neerlandés',
  English: 'Inglés',
  French: 'Francés',
  German: 'Alemán',
  Guarani: 'Guarani',
  Hindi: 'Hindi',
  Italian: 'Italiano',
  Japanese: 'Japonés',
  Korean: 'Coreano',
  Portuguese: 'Portugués',
  Quechua: 'Quechua',
  Russian: 'Ruso',
  Spanish: 'Español',
}

const currencyTranslations = {
  ARS: 'Peso argentino',
  AUD: 'Dólar australiano',
  BOB: 'Boliviano',
  BRL: 'Real brasileño',
  CAD: 'Dólar canadiense',
  CHF: 'Franco suizo',
  CLP: 'Peso chileno',
  CNY: 'Yuan chino',
  COP: 'Peso colombiano',
  EUR: 'Euro',
  GBP: 'Libra esterlina',
  JPY: 'Yen japonés',
  MXN: 'Peso mexicano',
  PEN: 'Sol peruano',
  PYG: 'Guaraní paraguayo',
  USD: 'Dólar estadounidense',
  UYU: 'Peso uruguayo',
  VES: 'Bolívar venezolano',
}

const countrySearchTranslations = {
  alemania: 'germany',
  argentina: 'argentina',
  australia: 'australia',
  bolivia: 'bolivia',
  brasil: 'brazil',
  canada: 'canada',
  chile: 'chile',
  china: 'china',
  colombia: 'colombia',
  'corea del norte': 'north korea',
  'corea del sur': 'south korea',
  ecuador: 'ecuador',
  espana: 'spain',
  'estados unidos': 'united states',
  francia: 'france',
  india: 'india',
  inglaterra: 'united kingdom',
  italia: 'italy',
  japon: 'japan',
  mexico: 'mexico',
  panama: 'panama',
  paraguay: 'paraguay',
  peru: 'peru',
  'reino unido': 'united kingdom',
  rusia: 'russia',
  uruguay: 'uruguay',
  venezuela: 'venezuela',
}

function normalizeText(value) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

export function formatNumber(value) {
  return typeof value === 'number' ? value.toLocaleString('es-ES') : 'No disponible'
}

export function getSpanishCountryName(country) {
  return country.translations?.spa?.common || country.name?.common || 'No disponible'
}

export function getSpanishOfficialName(country) {
  return country.translations?.spa?.official || country.name?.official || 'No disponible'
}

export function getApiSearchTerm(searchTerm) {
  return countrySearchTranslations[normalizeText(searchTerm)] || searchTerm
}

export function translateRegion(region) {
  if (!region) return 'No disponible'
  return regionTranslations[region] || region
}

export function translateSubregion(subregion) {
  if (!subregion) return 'No disponible'
  return subregionTranslations[subregion] || subregion
}

export function formatCurrencies(currencies) {
  if (!currencies) return 'No disponible'

  return Object.entries(currencies)
    .map(([code, currency]) => {
      const name = currencyTranslations[code] || currency.name
      return `${name}${currency.symbol ? ` (${currency.symbol})` : ''}`
    })
    .join(', ')
}

export function formatLanguages(languages) {
  if (!languages) return 'No disponible'

  return Object.values(languages)
    .map((language) => languageTranslations[language] || language)
    .join(', ')
}
