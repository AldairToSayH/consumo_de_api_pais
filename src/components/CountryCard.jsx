function formatNumber(value) {
  return typeof value === 'number' ? value.toLocaleString('es-ES') : 'No disponible'
}

function CountryCard({ country, onSelect }) {
  const capital = country.capital?.join(', ') || 'No disponible'

  return (
    <article className="country-card">
      <img src={country.flags?.png} alt={`Bandera de ${country.name.common}`} />

      <div className="card-content">
        <h3>{country.name.common}</h3>
        <p>
          <strong>Capital:</strong> {capital}
        </p>
        <p>
          <strong>Región:</strong> {country.region || 'No disponible'}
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
