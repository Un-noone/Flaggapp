import { useEffect } from 'react'
import './CountryModal.css'

function CountryModal({ country, onClose }) {
  // Close modal on Escape key press
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleEscape)
    document.body.style.overflow = 'hidden' // Prevent background scroll

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'unset'
    }
  }, [onClose])

  const formatPopulation = (population) => {
    return new Intl.NumberFormat().format(population)
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="modal-header">
          <img
            src={country.flags.svg || country.flags.png}
            alt={`Flag of ${country.name.common}`}
            className="modal-flag"
          />
          <h2 className="modal-title">{country.name.common}</h2>
          {country.name.official !== country.name.common && (
            <p className="modal-official-name">{country.name.official}</p>
          )}
        </div>

        <div className="modal-body">
          <div className="info-grid">
            <div className="info-item">
              <span className="info-label">Capital:</span>
              <span className="info-value">{country.capital?.join(', ') || 'N/A'}</span>
            </div>

            <div className="info-item">
              <span className="info-label">Region:</span>
              <span className="info-value">{country.region}</span>
            </div>

            <div className="info-item">
              <span className="info-label">Subregion:</span>
              <span className="info-value">{country.subregion || 'N/A'}</span>
            </div>

            <div className="info-item">
              <span className="info-label">Population:</span>
              <span className="info-value">{formatPopulation(country.population)}</span>
            </div>

            <div className="info-item">
              <span className="info-label">Area:</span>
              <span className="info-value">{formatPopulation(country.area)} km²</span>
            </div>

            <div className="info-item">
              <span className="info-label">Languages:</span>
              <span className="info-value">
                {country.languages ? Object.values(country.languages).join(', ') : 'N/A'}
              </span>
            </div>

            <div className="info-item">
              <span className="info-label">Currencies:</span>
              <span className="info-value">
                {country.currencies
                  ? Object.values(country.currencies)
                      .map((curr) => `${curr.name} (${curr.symbol})`)
                      .join(', ')
                  : 'N/A'}
              </span>
            </div>

            <div className="info-item">
              <span className="info-label">Timezones:</span>
              <span className="info-value">{country.timezones?.join(', ') || 'N/A'}</span>
            </div>

            {country.borders && country.borders.length > 0 && (
              <div className="info-item full-width">
                <span className="info-label">Borders:</span>
                <span className="info-value">{country.borders.join(', ')}</span>
              </div>
            )}
          </div>

          {country.maps?.googleMaps && (
            <a
              href={country.maps.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="map-link"
            >
              View on Google Maps
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

export default CountryModal
