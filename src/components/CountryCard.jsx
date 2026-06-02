import { formatNumber, getSpanishCountryName, translateRegion } from '../utils/countryTranslations.js'

function CountryCard({ country, onSelect }) {
  const capital = country.capital?.join(', ') || 'No disponible'
  const countryName = getSpanishCountryName(country)

  return (
    <article className="country-card">
      <img src={country.flags?.png} alt={`Bandera de ${countryName}`} />

      <div className="card-content">
        <h3>{countryName}</h3>
        <p>
          <strong>Capital:</strong> {capital}
        </p>
        <p>
          <strong>Región:</strong> {translateRegion(country.region)}
        </p>
        <p>
          <strong>Población:</strong> {formatNumber(country.population)}
        </p>
      </div>

      <button type="button" onClick={() => onSelect(country)}>
        Ver detalle
      </button>
    </article>
  )
}

export default CountryCard
