
import { Link } from 'react-router-dom';
import './PackagesPage.css';

const packages = [
  {
    id: 1,
    slug: 'bali',
    title: 'Bali Escape',
    destination: 'Bali',
    country: 'INDONESIA',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1000',
    description:
      'Discover tropical beaches, beautiful temples and stunning island landscapes.',
    type: 'International'
  },
  {
    id: 2,
    slug: 'dubai',
    title: 'Dubai Experience',
    destination: 'Dubai',
    country: 'UNITED ARAB EMIRATES',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1000',
    description:
      'Explore iconic architecture, desert landscapes and vibrant city life.',
    type: 'International'
  },
  {
    id: 3,
    slug: 'maldives',
    title: 'Maldives Paradise',
    destination: 'Maldives',
    country: 'MALDIVES',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1000',
    description:
      'Experience crystal-clear waters, tropical scenery and island relaxation.',
    type: 'International'
  },
  {
    id: 4,
    slug: 'goa',
    title: 'Goa Getaway',
    destination: 'Goa',
    country: 'INDIA',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1000',
    description:
      'Enjoy beautiful beaches, coastal scenery and the atmosphere of Goa.',
    type: 'Domestic'
  },
  {
    id: 5,
    slug: 'kerala',
    title: 'Kerala Retreat',
    destination: 'Kerala',
    country: 'INDIA',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=1000',
    description:
      'Discover peaceful backwaters, lush greenery and scenic landscapes.',
    type: 'Domestic'
  },
  {
    id: 6,
    slug: 'manali',
    title: 'Manali Adventure',
    destination: 'Manali',
    country: 'INDIA',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=1000',
    description:
      'Explore mountain scenery, fresh air and beautiful Himalayan views.',
    type: 'Domestic'
  }
];

function PackagesPage() {
  return (
    <main className="packages-page">

      {/* PACKAGES HERO */}
      <section className="packages-page-hero">
        <div className="packages-page-hero-content">

          <span>EXPLORE THE WORLD WITH TRAVELMATE</span>

          <h1>
            FIND YOUR
            <br />
            NEXT <em>JOURNEY.</em>
          </h1>

          <p>
            Discover extraordinary destinations and explore
            travel experiences created around your journey.
          </p>

        </div>
      </section>

      {/* ALL PACKAGES */}
      <section className="packages-list-section">

        <div className="packages-list-heading">

          <div>
            <span>CURATED TRAVEL EXPERIENCES</span>
            <h2>
              OUR PACKAGES<span>.</span>
            </h2>
          </div>

          <p>
            Choose your destination and discover
            your next unforgettable experience.
          </p>

        </div>

        {/* PACKAGE CARDS */}
        <div className="packages-page-grid">

          {packages.map((item, index) => (

            <article
              className="packages-page-card"
              key={item.id}
            >

              {/* PACKAGE IMAGE */}
              <Link
                to={`/packages/${item.slug}`}
                className="packages-page-image"
              >

                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                />

                <span className="packages-page-country">
                  {item.country}
                </span>

                <span className="packages-page-number">
                  0{index + 1}
                </span>

              </Link>

              {/* PACKAGE INFORMATION */}
              <div className="packages-page-card-info">

                <span className="packages-page-type">
                  {item.type.toUpperCase()} TRIP
                </span>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                {/* CARD FOOTER */}
                <div className="packages-page-card-bottom">

                  <span>PRICE ON REQUEST</span>

                  <Link
                    to={`/packages/${item.slug}`}
                    className="packages-view-link"
                  >
                    EXPLORE PACKAGE ↗
                  </Link>

                </div>

              </div>

            </article>

          ))}

        </div>

      </section>

    </main>
  );
}

export default PackagesPage;
