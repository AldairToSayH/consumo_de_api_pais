import { useState } from 'react'
import SearchBar from './components/SearchBar.jsx'
import CountryCard from './components/CountryCard.jsx'
import CountryDetail from './components/CountryDetail.jsx'
import { getApiSearchTerm } from './utils/countryTranslations.js'

const API_URL = 'https://restcountries.com/v3.1'

async function fetchCountriesBy(endpoint, value) {
  const response = await fetch(`${API_URL}/${endpoint}/${encodeURIComponent(value)}`)

  if (!response.ok) return null
  return response.json()
}

function App() {
  const [countries, setCountries] = useState([])
  const [selectedCountry, setSelectedCountry] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const searchCountries = async (countryName) => {
    const query = countryName.trim()

    if (!query) {
      setError('Escribe el nombre de un país para buscar.')
      setCountries([])
      setSelectedCountry(null)
      return
    }

    setLoading(true)
    setError('')
    setSelectedCountry(null)

    try {
      const apiQuery = getApiSearchTerm(query)
      const data =
        (await fetchCountriesBy('name', apiQuery)) ||
        (await fetchCountriesBy('translation', query))

      if (!data) {
        throw new Error('No se encontró ningún país con ese nombre.')
      }

      setCountries(data)
    } catch (err) {
      setCountries([])
      setError(err.message || 'Ocurrió un error al buscar el país.')
    } finally {
      setLoading(false)
    }
  }

  if (selectedCountry) {
    return (
      <main className="app-shell detail-shell">
        <CountryDetail country={selectedCountry} onBack={() => setSelectedCountry(null)} />
      </main>
    )
  }

  return (
    <main className="app-shell">
      <section className="hero-card">
        <p className="eyebrow">REST Countries API</p>
        <h1>Explora tu País Favorito</h1>
        <p className="subtitle">Busca información de cualquier país.</p>
        <SearchBar onSearch={searchCountries} loading={loading} />
      </section>

      {loading && <p className="status-message">Cargando...</p>}
      {error && <p className="status-message error-message">{error}</p>}

      {!loading && !error && countries.length === 0 && (
        <section className="empty-state">
          <h2>Explora el mundo</h2>
          <p>Ingresa un país, por ejemplo: Perú, Argentina, Japón o Canadá.</p>
        </section>
      )}

      {countries.length > 0 && (
        <section className="countries-section" aria-label="Países encontrados">
          <div className="section-heading">
            <h2>Resultados</h2>
            <span>{countries.length} encontrado{countries.length === 1 ? '' : 's'}</span>
          </div>

          <div className="country-grid">
            {countries.map((country) => (
              <CountryCard
                key={`${country.cca3}-${country.name.common}`}
                country={country}
                onSelect={setSelectedCountry}
              />
            ))}
          </div>
        </section>
      )}
    </main>
  )
}

export default App
