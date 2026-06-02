import {
  formatCurrencies,
  formatLanguages,
  formatNumber,
  getSpanishCountryName,
  getSpanishOfficialName,
  translateRegion,
  translateSubregion,
} from '../utils/countryTranslations.js'

function CountryDetail({ country, onBack }) {
  const capital = country.capital?.join(', ') || 'No disponible'
  const countryName = getSpanishCountryName(country)

  return (
    <section className="detail-card">
      <button className="back-button" type="button" onClick={onBack}>
        Volver
      </button>

      <div className="detail-layout">
        <div className="flag-panel">
          <img src={country.flags?.png} alt={`Bandera de ${countryName}`} />
        </div>

        <div className="detail-info">
          <p className="eyebrow">Ficha del país</p>
          <h1>{countryName}</h1>
          <p className="official-name">{getSpanishOfficialName(country)}</p>

          <div className="detail-grid">
            <div>
              <span>Capital</span>
              <strong>{capital}</strong>
            </div>
            <div>
              <span>Región</span>
              <strong>{translateRegion(country.region)}</strong>
            </div>
            <div>
              <span>Subregión</span>
              <strong>{translateSubregion(country.subregion)}</strong>
            </div>
            <div>
              <span>Población</span>
              <strong>{formatNumber(country.population)}</strong>
            </div>
            <div>
              <span>Área</span>
              <strong>{formatNumber(country.area)} km²</strong>
            </div>
            <div>
              <span>Moneda</span>
              <strong>{formatCurrencies(country.currencies)}</strong>
            </div>
            <div>
              <span>Idiomas</span>
              <strong>{formatLanguages(country.languages)}</strong>
            </div>
          </div>

          {country.maps?.googleMaps && (
            <a
              className="maps-link"
              href={country.maps.googleMaps}
              target="_blank"
              rel="noreferrer"
            >
              Abrir en Google Maps
            </a>
          )}
        </div>
      </div>
    </section>
  )
}

export default CountryDetail
