import './CountryCard.css'

function CountryCard({ country, onLearnMore }) {
  return (
    <div className="country-card">
      <div className="flag-container">
        <img
          src={country.flags.svg || country.flags.png}
          alt={`Flag of ${country.name.common}`}
          className="flag-image"
        />
      </div>
      <div className="card-content">
        <h2 className="country-name">{country.name.common}</h2>
        <button
          className="learn-more-btn"
          onClick={() => onLearnMore(country)}
        >
          Learn More
        </button>
      </div>
    </div>
  )
}

export default CountryCard
