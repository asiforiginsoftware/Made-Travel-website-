import { useState } from 'react';
import './Destinations.css';

const destinations = [
  {
    name: 'Bali',
    country: 'Indonesia',
    slug: 'bali',
    category: 'Beaches',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=900',
    description: 'Explore tropical beaches, beautiful temples and peaceful landscapes.'
  },
  {
    name: 'Goa',
    country: 'India',
    slug: 'goa',
    category: 'Beaches',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=900',
    description: 'Discover golden beaches, coastal culture and exciting experiences.'
  },
  {
    name: 'Maldives',
    country: 'Indian Ocean',
    slug: 'maldives',
    category: 'Beaches',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=900',
    description: 'Experience crystal-clear waters and unforgettable island escapes.'
  },
  {
    name: 'Switzerland',
    country: 'Europe',
    slug: 'switzerland',
    category: 'Mountains',
    image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=900',
    description: 'Explore breathtaking mountains and beautiful alpine villages.'
  },
  {
    name: 'Dubai',
    country: 'United Arab Emirates',
    slug: 'dubai',
    category: 'Cities',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=900',
    description: 'Discover modern architecture and exciting desert adventures.'
  },
  {
    name: 'Paris',
    country: 'France',
    slug: 'paris',
    category: 'Cities',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=900',
    description: 'Experience iconic landmarks, beautiful streets and culture.'
  }
];

function Destinations() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const filteredDestinations = destinations.filter((place) => {
    const matchesSearch =
      place.name.toLowerCase().includes(search.toLowerCase()) ||
      place.country.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === 'All' || place.category === category;

    return matchesSearch && matchesCategory;
  });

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
          {['All', 'Beaches', 'Mountains', 'Cities'].map((item) => (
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
          {filteredDestinations.length > 0 ? (
            filteredDestinations.map((place) => (
              <article
                className="destination-card"
                key={place.slug}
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
                  <img src={place.image} alt={place.name} loading="lazy" />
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