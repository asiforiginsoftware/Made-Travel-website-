
import { Link, useParams } from 'react-router-dom';
import './PackageDetails.css';

const packageData = {
  bali: {
    title: 'Bali Escape',
    destination: 'Bali',
    country: 'INDONESIA',
    type: 'International',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1600',
    description:
      'Discover the beauty of Bali, an island filled with tropical beaches, traditional temples, lush rice terraces and unforgettable natural scenery.',
    highlights: [
      'Explore beautiful tropical beaches',
      'Discover traditional Balinese temples',
      'Experience lush rice terrace landscapes',
      'Enjoy local culture and island experiences'
    ]
  },

  dubai: {
    title: 'Dubai Experience',
    destination: 'Dubai',
    country: 'UNITED ARAB EMIRATES',
    type: 'International',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1600',
    description:
      'Experience Dubai, a fascinating destination combining modern architecture, desert landscapes, luxury experiences and vibrant city life.',
    highlights: [
      'Explore the iconic Dubai skyline',
      'Discover desert landscapes',
      'Experience modern architecture',
      'Enjoy shopping and city attractions'
    ]
  },

  maldives: {
    title: 'Maldives Paradise',
    destination: 'Maldives',
    country: 'MALDIVES',
    type: 'International',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1600',
    description:
      'Escape to the Maldives and discover beautiful tropical islands, clear blue waters, white sandy beaches and peaceful ocean scenery.',
    highlights: [
      'Relax on beautiful island beaches',
      'Discover crystal-clear lagoons',
      'Enjoy tropical island scenery',
      'Experience ocean-side relaxation'
    ]
  },

  goa: {
    title: 'Goa Getaway',
    destination: 'Goa',
    country: 'INDIA',
    type: 'Domestic',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1600',
    description:
      'Discover Goa, a beautiful coastal destination known for its beaches, Portuguese heritage, local food and relaxed atmosphere.',
    highlights: [
      'Explore beautiful coastal beaches',
      'Discover local culture and heritage',
      'Enjoy Goan food experiences',
      'Explore scenic coastal locations'
    ]
  },

  kerala: {
    title: 'Kerala Retreat',
    destination: 'Kerala',
    country: 'INDIA',
    type: 'Domestic',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=1600',
    description:
      'Explore Kerala, a beautiful destination filled with peaceful backwaters, green landscapes, scenic hills and rich cultural experiences.',
    highlights: [
      'Discover peaceful backwaters',
      'Explore lush green landscapes',
      'Experience scenic hill regions',
      'Discover local culture and nature'
    ]
  },

  manali: {
    title: 'Manali Adventure',
    destination: 'Manali',
    country: 'INDIA',
    type: 'Domestic',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=1600',
    description:
      'Discover Manali, a beautiful Himalayan destination surrounded by mountains, valleys, rivers and stunning natural landscapes.',
    highlights: [
      'Explore Himalayan mountain views',
      'Discover beautiful valleys',
      'Enjoy nature and outdoor experiences',
      'Explore scenic mountain landscapes'
    ]
  }
};

function PackageDetails() {
  const { slug } = useParams();

  const selectedPackage = packageData[slug];

  function handleBooking() {
    window.dispatchEvent(
      new CustomEvent('open-booking', {
        detail: {
          destination: selectedPackage.destination,
          packageType: selectedPackage.type
        }
      })
    );
  }

  if (!selectedPackage) {
    return (
      <main className="package-not-found">
        <h1>Package Not Found</h1>
        <p>Sorry, we couldn't find this travel package.</p>
        <Link to="/packages">Explore All Packages</Link>
      </main>
    );
  }

  return (
    <main className="package-details-page">

      {/* DESTINATION HERO */}
      <section
        className="package-details-hero"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(0,0,0,.78), rgba(0,0,0,.15)), url(${selectedPackage.image})`
        }}
      >
        <div className="package-details-hero-content">

          <Link to="/packages" className="package-back-link">
            ← BACK TO PACKAGES
          </Link>

          <span>{selectedPackage.country}</span>

          <h1>{selectedPackage.destination.toUpperCase()}</h1>

          <p>{selectedPackage.description}</p>

          <button
            type="button"
            className="package-details-book-btn"
            onClick={handleBooking}
          >
            BOOK THIS PACKAGE ↗
          </button>

        </div>
      </section>

      {/* PACKAGE OVERVIEW */}
      <section className="package-overview-section">

        <div className="package-overview-heading">
          <span>YOUR NEXT ADVENTURE STARTS HERE</span>
          <h2>DISCOVER {selectedPackage.destination.toUpperCase()}<span>.</span></h2>
        </div>

        <div className="package-overview-content">

          <div className="package-overview-text">
            <h3>About This Journey</h3>

            <p>{selectedPackage.description}</p>

            <p>
              Let TRAVELMATE help you plan a journey around your
              preferred travel dates, budget and interests.
              Contact us to customize your experience.
            </p>
          </div>

          <div className="package-overview-image">
            <img
              src={selectedPackage.image}
              alt={selectedPackage.destination}
            />
          </div>

        </div>

      </section>

      {/* DESTINATION HIGHLIGHTS */}
      <section className="package-highlights-section">

        <div className="package-overview-heading">
          <span>EXPLORE THE DESTINATION</span>
          <h2>TRAVEL HIGHLIGHTS<span>.</span></h2>
        </div>

        <div className="package-highlights-grid">

          {selectedPackage.highlights.map((highlight, index) => (
            <div className="package-highlight-card" key={index}>
              <span>0{index + 1}</span>
              <h3>{highlight}</h3>
            </div>
          ))}

        </div>

      </section>

      {/* CUSTOM PACKAGE CTA */}
      <section className="package-custom-cta">

        <div>
          <span>MAKE YOUR JOURNEY SPECIAL</span>
          <h2>READY TO EXPLORE {selectedPackage.destination.toUpperCase()}?</h2>
          <p>
            Tell us your travel preferences and let us help
            plan your next adventure.
          </p>
        </div>

        <button type="button" onClick={handleBooking}>
          PLAN MY TRIP ↗
        </button>

      </section>

    </main>
  );
}

export default PackageDetails;
