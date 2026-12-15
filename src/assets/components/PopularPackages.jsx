
import { useEffect, useState } from "react";
import "./PopularPackages.css";

const packages = [
  {
    id: 1,
    title: "Bali Escape",
    destination: "Bali",
    country: "INDONESIA",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=900",
    description:
      "Discover tropical beaches, beautiful temples and stunning island landscapes.",
    type: "International",
    highlights: [
      "Beautiful tropical beaches",
      "Traditional temples",
      "Island landscapes",
      "Relaxing nature experiences"
    ]
  },
  {
    id: 2,
    title: "Dubai Experience",
    destination: "Dubai",
    country: "UNITED ARAB EMIRATES",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=900",
    description:
      "Explore iconic architecture, desert landscapes and vibrant city life.",
    type: "International",
    highlights: [
      "Iconic city skyline",
      "Desert landscapes",
      "Modern architecture",
      "Shopping and city experiences"
    ]
  },
  {
    id: 3,
    title: "Maldives Paradise",
    destination: "Maldives",
    country: "MALDIVES",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=900",
    description:
      "Experience crystal-clear waters, tropical scenery and island relaxation.",
    type: "International",
    highlights: [
      "Beautiful island scenery",
      "Crystal-clear lagoons",
      "Tropical beaches",
      "Relaxing ocean experiences"
    ]
  },
  {
    id: 4,
    title: "Goa Getaway",
    destination: "Goa",
    country: "INDIA",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=900",
    description:
      "Enjoy beautiful beaches, coastal scenery and the atmosphere of Goa.",
    type: "Domestic",
    highlights: [
      "Beautiful coastal beaches",
      "Local food and culture",
      "Coastal sightseeing",
      "Relaxing beach experiences"
    ]
  },
  {
    id: 5,
    title: "Kerala Retreat",
    destination: "Kerala",
    country: "INDIA",
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=900",
    description:
      "Discover peaceful backwaters, lush greenery and scenic landscapes.",
    type: "Domestic",
    highlights: [
      "Peaceful backwaters",
      "Lush green landscapes",
      "Scenic hill regions",
      "Nature experiences"
    ]
  },
  {
    id: 6,
    title: "Manali Adventure",
    destination: "Manali",
    country: "INDIA",
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=900",
    description:
      "Explore mountain scenery, fresh air and beautiful Himalayan views.",
    type: "Domestic",
    highlights: [
      "Himalayan mountain views",
      "Beautiful valleys",
      "Nature and outdoor experiences",
      "Scenic mountain landscapes"
    ]
  }
];

function PopularPackages() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedPackage, setSelectedPackage] = useState(null);

  const filters = ["All", "Domestic", "International"];

  const filteredPackages =
    activeFilter === "All"
      ? packages
      : packages.filter((item) => item.type === activeFilter);

  useEffect(() => {
    if (!selectedPackage) return;

    const previousOverflow = document.body.style.overflow;

    function closeOnEscape(event) {
      if (event.key === "Escape") {
        setSelectedPackage(null);
      }
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [selectedPackage]);

  function handleBooking(item) {
    setSelectedPackage(null);

    window.dispatchEvent(
      new CustomEvent("open-booking", {
        detail: {
          destination: item.destination,
          packageType: item.type
        }
      })
    );
  }

  return (
    <section className="popular-packages" id="packages">
      <span className="packages-orbit orbit-one"></span>
      <span className="packages-orbit orbit-two"></span>
      <span className="packages-dot"></span>

      <div className="packages-container">

        <div className="packages-heading">
          <span className="packages-eyebrow">
            DISCOVER YOUR NEXT JOURNEY
          </span>

          <h2>
            POPULAR
            <br />
            PACKAGES<span>.</span>
          </h2>

          <p>
            Discover extraordinary destinations and start planning
            your next unforgettable journey with TRAVELMATE.
          </p>

          <span className="heading-decoration"></span>
        </div>

        {/* PACKAGE FILTERS */}
        <div className="package-filters">
          <div className="package-filter-label">
            EXPLORE PACKAGES
          </div>

          <div className="package-filter-buttons">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                className={`package-filter-btn ${
                  activeFilter === filter ? "active" : ""
                }`}
                onClick={() => setActiveFilter(filter)}
                aria-pressed={activeFilter === filter}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* PACKAGE CARDS */}
        <div className="packages-grid">
          {filteredPackages.map((item, index) => (
            <article
              className="package-card"
              key={item.id}
              style={{ "--delay": `${index * 120}ms` }}
            >
              <div className="package-image-wrap">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                />

                <span className="package-country">
                  {item.country}
                </span>
              </div>

              <div className="package-info">
                <span className="package-days">
                  {item.type.toUpperCase()} TRIP
                </span>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <div className="package-bottom">
                  <div className="package-price">
                    <strong>Price on request</strong>
                  </div>

                  <div className="package-actions">
                    <button
                      type="button"
                      className="package-details-btn"
                      onClick={() => setSelectedPackage(item)}
                    >
                      View Details
                    </button>

                    <button
                      className="package-arrow"
                      type="button"
                      aria-label={`Book ${item.title}`}
                      onClick={() => handleBooking(item)}
                    >
                      ↗
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>

      {/* PACKAGE DETAILS POPUP */}
      {selectedPackage && (
        <div
          className="package-details-overlay"
          onClick={() => setSelectedPackage(null)}
        >
          <div
            className="package-details-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="package-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="package-modal-close"
              onClick={() => setSelectedPackage(null)}
              aria-label="Close package details"
            >
              ×
            </button>

            <div className="package-modal-image">
              <img
                src={selectedPackage.image}
                alt={selectedPackage.destination}
              />

              <span>{selectedPackage.country}</span>
            </div>

            <div className="package-modal-content">
              <span className="package-modal-eyebrow">
                {selectedPackage.type.toUpperCase()} PACKAGE
              </span>

              <h2 id="package-modal-title">
                {selectedPackage.title}
              </h2>

              <p className="package-modal-description">
                {selectedPackage.description}
              </p>

              <div className="package-modal-divider"></div>

              <h3>Destination Highlights</h3>

              <ul className="package-highlights">
                {selectedPackage.highlights.map((highlight, index) => (
                  <li key={index}>
                    <span>✓</span>
                    {highlight}
                  </li>
                ))}
              </ul>

              <div className="package-planning-note">
                <strong>Plan your journey</strong>
                <p>
                  Trip duration, accommodation, transport, inclusions
                  and final pricing will be discussed and confirmed
                  according to your travel dates and preferences.
                </p>
              </div>

              <div className="package-modal-bottom">
                <div>
                  <span>PACKAGE PRICE</span>
                  <strong>Price on request</strong>
                </div>

                <button
                  type="button"
                  onClick={() => handleBooking(selectedPackage)}
                >
                  Book This Package <span>↗</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}

export default PopularPackages;
