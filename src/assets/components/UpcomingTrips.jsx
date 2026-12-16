
import { useEffect, useRef, useState } from "react";
import { apiBaseUrl, fetchApi } from "../../api";
import "./UpcomingTrips.css";

const currency = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
});

function UpcomingTrips({ onViewDetails, onViewAll }) {
    const sliderRef = useRef(null);
    const [isPaused, setIsPaused] = useState(false);
    const [trips, setTrips] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;

        async function loadTrips() {
            try {
                const response = await fetchApi(`${apiBaseUrl}/api/upcoming-trips`, {
                    headers: { Accept: "application/json" },
                });
                const result = await response.json();

                if (!response.ok) {
                    throw new Error(result.message || "Could not load upcoming trips.");
                }
                if (!Array.isArray(result)) {
                    throw new Error("The API returned an invalid upcoming trips list.");
                }

                if (active) setTrips(result);
            } catch (loadError) {
                if (active) {
                    setError(
                        loadError instanceof Error
                            ? loadError.message
                            : "Could not load upcoming trips."
                    );
                }
            } finally {
                if (active) setLoading(false);
            }
        }

        loadTrips();
        return () => {
            active = false;
        };
    }, []);

    // Move the carousel by one card
    const moveSlider = (direction = 1) => {
        const slider = sliderRef.current;
        if (!slider) return;

        const card = slider.querySelector(".trip-card");
        if (!card) return;

        const gap =
            parseFloat(getComputedStyle(slider).columnGap) || 24;

        const distance = card.getBoundingClientRect().width + gap;

        slider.scrollBy({
            left: direction * distance,
            behavior: "smooth",
        });
    };

    // Automatically slide every 4.5 seconds
    useEffect(() => {
        if (isPaused || trips.length < 2) return undefined;

        const interval = setInterval(() => {
            const slider = sliderRef.current;
            if (!slider) return;

            const card = slider.querySelector(".trip-card");
            if (!card) return;

            const gap =
                parseFloat(getComputedStyle(slider).columnGap) || 24;

            const distance = card.getBoundingClientRect().width + gap;

            const isAtEnd =
                slider.scrollLeft + slider.clientWidth >=
                slider.scrollWidth - distance / 2;

            slider.scrollTo({
                left: isAtEnd ? 0 : slider.scrollLeft + distance,
                behavior: "smooth",
            });
        }, 4500);

        return () => clearInterval(interval);
    }, [isPaused, trips.length]);

    const handleDetails = (trip) => {
        if (onViewDetails) {
            onViewDetails(trip);
        } else {
            // Opens the booking popup in your existing travel project
            window.dispatchEvent(new Event("open-booking"));
        }
    };

    const handleViewAll = () => {
        if (onViewAll) {
            onViewAll();
        } else {
            moveSlider(1);
        }
    };

    return (
        <section className="upcoming-trips" id="upcoming-trips">
            <div className="trips-layout">

                {/* LEFT CONTENT */}
                <div className="trips-intro">
                    <span className="trips-small-label">
                        EXPLORE THE WORLD
                    </span>

                    <h2>
                        UPCOMING
                        <br />
                        TRIPS
                    </h2>

                    <p>
                        Exciting upcoming trips to beaches, mountains,
                        cities, and wildlife spots. Adventure, culture,
                        and unforgettable memories await you soon!
                    </p>

                    <button
                        className="trips-view-all"
                        onClick={handleViewAll}
                    >
                        View All <span>↗</span>
                    </button>

                    <div className="trips-intro-line"></div>
                </div>

                {/* RIGHT CAROUSEL */}
                <div className="trips-slider-area">
                    {loading ? (
                        <p className="trips-state">Loading upcoming trips...</p>
                    ) : error ? (
                        <p className="trips-state trips-state-error" role="alert">
                            {error}
                        </p>
                    ) : trips.length === 0 ? (
                        <p className="trips-state">New trips are coming soon.</p>
                    ) : (
                        <>
                            <div
                                className="trips-slider"
                                ref={sliderRef}
                                onMouseEnter={() => setIsPaused(true)}
                                onMouseLeave={() => setIsPaused(false)}
                                onFocusCapture={() => setIsPaused(true)}
                                onBlurCapture={() => setIsPaused(false)}
                            >
                                {trips.map((trip, index) => (
                                    <article
                                        className="trip-card"
                                        key={trip.id}
                                        style={{ "--card-delay": `${index * 150}ms` }}
                                    >
                                        <img
                                            className="trip-image"
                                            src={trip.image_url}
                                            alt={trip.title}
                                            loading="lazy"
                                        />

                                        <div className="trip-overlay"></div>

                                        <div className="trip-card-content">
                                            <span className="trip-location">
                                                {trip.location}
                                            </span>

                                            <h3>{trip.title}</h3>
                                        </div>

                                        <button
                                            className="trip-details-button"
                                            onClick={() => handleDetails(trip)}
                                        >
                                            View
                                            <br />
                                            Details
                                            <span>↗</span>
                                        </button>

                                        <div className="trip-price">
                                            <small>FROM</small>
                                            <strong>{currency.format(Number(trip.price))}</strong>
                                        </div>
                                    </article>
                                ))}
                            </div>

                            <div className="trips-slider-controls">
                                <span>DISCOVER YOUR NEXT JOURNEY</span>

                                <div className="trips-arrows">
                                    <button
                                        aria-label="Previous trips"
                                        onClick={() => moveSlider(-1)}
                                    >
                                        ←
                                    </button>

                                    <button
                                        aria-label="Next trips"
                                        onClick={() => moveSlider(1)}
                                    >
                                        →
                                    </button>
                                </div>
                            </div>
                        </>
                    )}
                </div>

            </div>
        </section>
    );
}

export default UpcomingTrips;
