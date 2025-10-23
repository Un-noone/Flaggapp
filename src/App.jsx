import { useState, useEffect } from 'react'
import './App.css'
import CountryCard from './components/CountryCard'
import CountryModal from './components/CountryModal'

function App() {
  const [searchQuery, setSearchQuery] = useState('')
  const [countries, setCountries] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [selectedCountry, setSelectedCountry] = useState(null)

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setCountries([])
      setError(null)
      return
    }

    const fetchCountries = async () => {
      setLoading(true)
      setError(null)

      try {
        const response = await fetch(`https://restcountries.com/v3.1/name/${searchQuery}`)

        if (!response.ok) {
          throw new Error('No countries found')
        }

        const data = await response.json()
        setCountries(data)
      } catch (err) {
        setError(err.message)
        setCountries([])
      } finally {
        setLoading(false)
      }
    }

    const timeoutId = setTimeout(() => {
      fetchCountries()
    }, 500)

    return () => clearTimeout(timeoutId)
  }, [searchQuery])

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value)
  }

  const handleLearnMore = (country) => {
    setSelectedCountry(country)
  }

  const handleCloseModal = () => {
    setSelectedCountry(null)
  }

  return (
    <div className="app">
      <div className="page-title">A Web Page</div>
      <header className="browser-header">
        <div className="nav-buttons">
          <button className="nav-btn" title="Back">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M19 12H5M12 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button className="nav-btn" title="Forward">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button className="nav-btn" title="Close">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button className="nav-btn" title="Home">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M9 22V12h6v10" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        <div className="url-bar">
          <span className="url-protocol">https://</span>
        </div>

        <div className="search-box">
          <input
            type="text"
            className="search-input"
            placeholder="Search countries..."
            value={searchQuery}
            onChange={handleSearchChange}
          />
          <svg className="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
            <circle cx="11" cy="11" r="8" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M21 21l-4.35-4.35" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </header>

      <main className="main-content">
        {loading && <div className="loading">Loading...</div>}

        {error && <div className="error">No countries found. Try a different search term.</div>}

        {!loading && !error && countries.length > 0 && (
          <div className="countries-grid">
            {countries.map((country) => (
              <CountryCard
                key={country.cca3}
                country={country}
                onLearnMore={handleLearnMore}
              />
            ))}
          </div>
        )}

        {!loading && !error && searchQuery.trim() === '' && (
          <div className="empty-state">
            <svg className="empty-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <p>Start typing to search for countries</p>
          </div>
        )}
      </main>

      {selectedCountry && (
        <CountryModal
          country={selectedCountry}
          onClose={handleCloseModal}
        />
      )}
    </div>
  )
}

export default App
