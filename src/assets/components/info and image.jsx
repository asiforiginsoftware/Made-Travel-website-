
import './info and image.css'

function InfoAndImage() {
    return (
        <>
            {/* GOA */}
            <section className="destination-section">

                <div className="destination-image">
                    <img src="/images/Goa.avif" alt="Scenery in Goa, India" />
                </div>

                <div className="destination-info">
                    <span className="destination-tag">
                        EXPLORE INDIA
                    </span>

                    <h2>Discover Beautiful Goa</h2>

                    <p>
                        Goa is famous for its beautiful beaches,
                        amazing nightlife, Portuguese architecture
                        and delicious seafood.
                    </p>

                    <h3>About Goa</h3>

                    <p>
                        Enjoy relaxing beach sunsets, water sports,
                        historic churches and unforgettable adventures.
                    </p>

                    <div className="destination-details">
                        <p>📍 Location: Goa, India</p>
                        <p>☀️ Best time: November – February</p>
                        <p>🏖️ Activities: Beaches, sightseeing, water sports</p>
                    </div>
                </div>

            </section>


            {/* BALI */}
            <section className="destination-section destination-section--image-right">

                <div className="destination-info">
                    <span className="destination-tag">
                        EXPLORE INDONESIA
                    </span>

                    <h2>Discover Beautiful Bali</h2>

                    <p>
                        Bali is famous for tropical beaches,
                        beautiful temples, green rice terraces
                        and amazing natural scenery.
                    </p>

                    <h3>About Bali</h3>

                    <p>
                        Bali is an Indonesian island known for its
                        distinct Balinese Hindu culture, volcanic
                        landscapes and beautiful terraced rice fields.
                    </p>

                    <div className="destination-details">
                        <p>📍 Location: Bali, Indonesia</p>
                        <p>☀️ Best time: April – October</p>
                        <p>🏖️ Activities: Beaches, temples, sightseeing</p>
                    </div>
                </div>

                <div className="destination-image">
                    <img src="/images/Bali.avif" alt="Scenery in Bali, Indonesia" />
                </div>

            </section>

            {/* DUBAI */}
            <section className="destination-section">

                <div className="destination-image">
                    <img src="/images/Dubai.avif" alt="Scenery in Dubai, United Arab Emirates" />
                </div>

                <div className="destination-info">
                    <span className="destination-tag">
                        EXPLORE THE UAE
                    </span>

                    <h2>Discover Dubai</h2>

                    <p>
                        Dubai brings together striking modern architecture,
                        desert landscapes and a lively waterfront.
                    </p>

                    <h3>About Dubai</h3>

                    <p>
                        Explore the city’s landmarks, traditional markets
                        and nearby desert attractions.
                    </p>

                    <div className="destination-details">
                        <p>📍 Location: Dubai, United Arab Emirates</p>
                        <p>☀️ Best time: November – March</p>
                        <p>🏖️ Activities: City tours, shopping, desert trips</p>
                    </div>
                </div>

            </section>

            {/* MALDIVES */}
            <section className="destination-section">

                <div className="destination-image">
                    <img
                        src="/images/Maldives.avif" alt="Scenery in the Maldives" />
                </div>

                <div className="destination-info">
                    <span className="destination-tag">
                        EXPLORE THE MALDIVES
                    </span>

                    <h2>Discover the Maldives</h2>

                    <p>
                        The Maldives is known for clear turquoise water,
                        coral reefs and peaceful island scenery.
                    </p>

                    <h3>About the Maldives</h3>

                    <p>
                        Enjoy a relaxing island escape with opportunities
                        for snorkeling, diving and exploring the coast.
                    </p>

                    <div className="destination-details">
                        <p>📍 Location: Maldives</p>
                        <p>☀️ Best time: November – April</p>
                        <p>🏖️ Activities: Snorkeling, diving, island stays</p>
                    </div>
                </div>

            </section>

            {/* PARIS */}
            <section className="destination-section">

                <div className="destination-image">
                    <img src="/images/Paris.avif" alt="Scenery in Paris, France" />
                </div>

                <div className="destination-info">
                    <span className="destination-tag">
                        EXPLORE FRANCE
                    </span>

                    <h2>Discover Paris</h2>

                    <p>
                        Paris is celebrated for its historic landmarks,
                        elegant streets and distinctive café culture.
                    </p>

                    <h3>About Paris</h3>

                    <p>
                        Visit world-famous sights, explore neighborhood
                        markets and enjoy the city’s art and architecture.
                    </p>

                    <div className="destination-details">
                        <p>📍 Location: Paris, France</p>
                        <p>☀️ Best time: April – June, September – October</p>
                        <p>🏖️ Activities: Sightseeing, museums, dining</p>
                    </div>
                </div>

            </section>
        </>
    )
}

export default InfoAndImage
