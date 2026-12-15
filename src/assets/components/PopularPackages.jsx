import { useEffect, useState } from "react";
import { apiBaseUrl } from "../../api";
import "./PopularPackages.css";

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

function PopularPackages() {
  const [packages, setPackages] = useState([]);
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadPackages() {
      try {
        const response = await fetch(`${apiBaseUrl}/api/packages`, {
          headers: { Accept: "application/json" },
        });
        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Could not load tour packages.");
        }

        if (active) setPackages(result);
      } catch (loadError) {
        if (active) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Could not load tour packages."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadPackages();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!selectedPackage) return undefined;

    const previousOverflow = document.body.style.overflow;

    function closeOnEscape(event) {
      if (event.key === "Escape") setSelectedPackage(null);
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [selectedPackage]);

  const categories = [
    "All",
    ...new Set(packages.map((item) => item.category).filter(Boolean)),
  ];
  const filteredPackages =
    activeFilter === "All"
      ? packages
      : packages.filter((item) => item.category === activeFilter);

  function handleBooking(item) {
    setSelectedPackage(null);
    window.dispatchEvent(
      new CustomEvent("open-booking", {
        detail: {
          destination: item.country,
          packageType: item.category,
        },
      })
    );
  }

  function formatPrice(price) {
    return price === null || price === undefined || price === ""
      ? "Price on request"
      : currency.format(Number(price));
  }

  return (
    <section className="popular-packages" id="packages">
      <span className="packages-orbit orbit-one"></span>
      <span className="packages-orbit orbit-two"></span>
      <span className="packages-dot"></span>

      <div className="packages-container">
        <div className="packages-heading">
          <span className="packages-eyebrow">DISCOVER YOUR NEXT JOURNEY</span>
          <h2>
            POPULAR
            <br />
            PACKAGES<span>.</span>
          </h2>
          <p>
            Discover extraordinary destinations and start planning your next
            unforgettable journey.
          </p>
          <span className="heading-decoration"></span>
        </div>

        <div className="package-filters">
          <div className="package-filter-label">EXPLORE PACKAGES</div>
          <div className="package-filter-buttons">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`package-filter-btn ${
                  activeFilter === category ? "active" : ""
                }`}
                onClick={() => setActiveFilter(category)}
                aria-pressed={activeFilter === category}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <p className="packages-state">Loading tour packages...</p>
        ) : error ? (
          <p className="packages-state packages-state-error" role="alert">
            {error}
          </p>
        ) : filteredPackages.length === 0 ? (
          <p className="packages-state">
            {packages.length
              ? "No packages are available in this category yet."
              : "New tour packages are coming soon."}
          </p>
        ) : (
          <div className="packages-grid">
            {filteredPackages.map((item, index) => (
              <article
                className="package-card"
                key={item.id}
                style={{ "--delay": `${index * 120}ms` }}
              >
                <div className="package-image-wrap">
                  <img
                    src={
                      item.image_url ||
                      "https://placehold.co/900x600?text=Travel"
                    }
                    alt={item.title}
                    loading="lazy"
                  />
                  <span className="package-country">{item.country}</span>
                </div>

                <div className="package-info">
                  <span className="package-days">
                    {item.category?.toUpperCase()} TRIP
                    {item.days ? ` · ${item.days} DAYS` : ""}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>

                  <div className="package-bottom">
                    <div className="package-price">
                      <strong>{formatPrice(item.price)}</strong>
                      {item.old_price && (
                        <del>{formatPrice(item.old_price)}</del>
                      )}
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
                        type="button"
                        className="package-arrow"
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
        )}
      </div>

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
                src={
                  selectedPackage.image_url ||
                  "https://placehold.co/1200x600?text=Travel"
                }
                alt={selectedPackage.title}
              />
              <span>{selectedPackage.country}</span>
            </div>

            <div className="package-modal-content">
              <span className="package-modal-eyebrow">
                {selectedPackage.category.toUpperCase()} PACKAGE
              </span>
              <h2 id="package-modal-title">{selectedPackage.title}</h2>
              <p className="package-modal-description">
                {selectedPackage.description}
              </p>

              <div className="package-modal-divider"></div>
              <h3>Package Details</h3>
              <ul className="package-highlights">
                <li>
                  <span>✓</span>
                  {selectedPackage.days} days
                </li>
                <li>
                  <span>✓</span>
                  {selectedPackage.category} tour
                </li>
                <li>
                  <span>✓</span>
                  {formatPrice(selectedPackage.price)} per person
                </li>
              </ul>

              <div className="package-planning-note">
                <strong>Plan your journey</strong>
                <p>
                  Contact us to confirm travel dates and customize your
                  experience.
                </p>
              </div>

              <div className="package-modal-bottom">
                <div>
                  <span>PACKAGE PRICE</span>
                  <strong>{formatPrice(selectedPackage.price)}</strong>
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
