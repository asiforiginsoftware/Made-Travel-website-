import { useEffect, useState } from 'react';
import { apiBaseUrl } from '../../api';
import './Destinations.css';

function Destinations() {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  useEffect(() => {
    let active = true;

    async function loadDestinations() {
      try {
        const response = await fetch(`${apiBaseUrl}/api/destinations`, {
          headers: { Accept: 'application/json' }
        });
        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || 'Could not load destinations.');
        }
        if (!Array.isArray(result)) {
          throw new Error('The API returned an invalid destination list.');
        }

        if (active) setDestinations(result);
      } catch (loadError) {
        if (active) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : 'Could not load destinations.'
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadDestinations();
    return () => {
      active = false;
    };
  }, []);

  const filteredDestinations = destinations.filter((place) => {
    const matchesSearch =
      place.name.toLowerCase().includes(search.toLowerCase()) ||
      place.country.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === 'All' || place.category === category;

    return matchesSearch && matchesCategory;
  });
  const categories = [
    'All',
    ...new Set(destinations.map((place) => place.category).filter(Boolean))
  ];

  function openBooking(place) {
    window.dispatchEvent(
      new CustomEvent('open-booking', {
        detail: {
          destination: place.name,
          packageType: place.country === 'India' ? 'Domestic' : 'International'
        }
      })
    );
  }

  return (
    <main className="destinations-page">

      <section className="destination-hero">
        <div className="destination-hero-content">
          <span>EXPLORE THE WORLD WITH TRAVELMATE</span>

          <h1>
            Discover Places.
            <br />
            Create Memories.
          </h1>

          <p>
            Find extraordinary destinations and make
            your next journey unforgettable.
          </p>

          <a href="#destination-list">
            Explore Destinations ↗
          </a>
        </div>
      </section>

      <section className="destination-explore" id="destination-list">

        <div className="destination-heading">
          <span>FIND YOUR NEXT ADVENTURE</span>
          <h2>Explore The World</h2>
          <p>Discover beautiful places waiting to be explored.</p>
        </div>

        <input
          className="destination-search"
          type="search"
          placeholder="Search destinations or countries..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="destination-filters">
          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? 'selected' : ''}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="destination-grid">
          {loading ? (
            <p className="destination-no-results">Loading destinations...</p>
          ) : error ? (
            <p className="destination-no-results" role="alert">{error}</p>
          ) : filteredDestinations.length > 0 ? (
            filteredDestinations.map((place) => (
              <article
                className="destination-card"
                key={place.id}
                role="button"
                tabIndex={0}
                aria-label={`Book a trip to ${place.name}`}
                onClick={() => openBooking(place)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    openBooking(place);
                  }
                }}
              >
                <div className="destination-image">
                  <img src={place.image_url} alt={place.name} loading="lazy" />
                  <span>{place.category}</span>
                </div>

                <div className="destination-info">
                  <small>{place.country}</small>
                  <h3>{place.name}</h3>
                  <p>{place.description}</p>

                  <span className="destination-booking-link">
                    Book this destination ↗
                  </span>
                </div>
              </article>
            ))
          ) : (
            <p className="destination-no-results">
              No destinations found. Try another search.
            </p>
          )}
        </div>

      </section>

    </main>
  );
}

export default Destinations;