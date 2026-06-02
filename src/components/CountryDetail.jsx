function formatNumber(value) {
  return typeof value === 'number' ? value.toLocaleString('es-ES') : 'No disponible'
}

function formatCurrencies(currencies) {
  if (!currencies) return 'No disponible'

  return Object.values(currencies)
    .map((currency) => `${currency.name}${currency.symbol ? ` (${currency.symbol})` : ''}`)
    .join(', ')
}

function formatLanguages(languages) {
  if (!languages) return 'No disponible'
  return Object.values(languages).join(', ')
}

function CountryDetail({ country, onBack }) {
  const capital = country.capital?.join(', ') || 'No disponible'

  return (
    <section className="detail-card">
      <button className="back-button" type="button" onClick={onBack}>
        Volver
      </button>

      <div className="detail-layout">
        <div className="flag-panel">
          <img src={country.flags?.png} alt={`Bandera de ${country.name.common}`} />
        </div>

        <div className="detail-info">
          <p className="eyebrow">Ficha del país</p>
          <h1>{country.name.common}</h1>
          <p className="official-name">{country.name.official}</p>

          <div className="detail-grid">
            <div>
              <span>Capital</span>
              <strong>{capital}</strong>
            </div>
            <div>
              <span>Región</span>
              <strong>{country.region || 'No disponible'}</strong>
            </div>
            <div>
              <span>Subregión</span>
              <strong>{country.subregion || 'No disponible'}</strong>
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
