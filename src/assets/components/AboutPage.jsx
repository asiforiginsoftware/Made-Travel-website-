import "./AboutPage.css";

function AboutPage() {
    return (
        <div className="about-page">

            {/* HERO SECTION */}
            <section className="about-hero">
                <div className="about-overlay">
                    <span className="about-tag">DISCOVER THE WORLD WITH US</span>
                    <h1>
                        Travel Beyond <br />
                        <span>Boundaries.</span>
                    </h1>
                    <p>
                        Every journey tells a story. Let us help you
                        create unforgettable memories around the world.
                    </p>
                    <a href="#our-story" className="about-btn">
                        Explore Our Story →
                    </a>
                </div>
            </section>

            {/* ABOUT INTRO */}
            <section className="about-intro" id="our-story">
                <div className="about-intro-image">
                    <img
                        src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1000"
                        alt="Beautiful mountain destination"
                    />
                    <div className="experience-box">
                        <h2>10+</h2>
                        <p>Years of Experience</p>
                    </div>
                </div>

                <div className="about-intro-content">
                    <span className="section-label">ABOUT MUMBAI MADE</span>
                    <h2>
                        We Make Your <span>Travel Dreams</span> Come True
                    </h2>
                    <p>
                        Welcome to **Mumbai Made Travel & Explore**, your trusted partner in creating unforgettable travel experiences around the world.

                        We believe travel is more than just visiting destinations. It's about exploring new cultures, discovering hidden gems, embracing exciting adventures, connecting with people, and creating memories that last a lifetime.

                        Whether you're seeking relaxation, adventure, or a journey of discovery, we're here to make every trip special, seamless, and truly memorable.
                    </p>
                    

                    <div className="about-features">
                        <div>✓ Customized Travel Packages</div>
                        <div>✓ Affordable Tour Plans</div>
                        <div>✓ Professional Travel Support</div>
                        <div>✓ Memorable Travel Experiences</div>
                    </div>
                </div>
            </section>

            {/* MISSION & VISION */}
            <section className="mission-section">
                <div className="mission-card">
                    <div className="mission-icon">🌍</div>
                    <h2>Our Mission</h2>
                    <p>
                        To make travel easy, exciting and accessible for
                        everyone by providing memorable journeys,
                        personalized services and unforgettable experiences.
                    </p>
                </div>

                <div className="mission-card">
                    <div className="mission-icon">✈️</div>
                    <h2>Our Vision</h2>
                    <p>
                        To become a trusted travel brand that connects people
                        with destinations, cultures and experiences across
                        the world.
                    </p>
                </div>
            </section>

            {/* WHY CHOOSE US */}
            <section className="why-section">
                <div className="why-heading">
                    <span className="section-label">WHY TRAVEL WITH US</span>
                    <h2>Why Choose <span>Mumbai Made?</span></h2>
                    <p>
                        We take care of every detail so you can enjoy
                        every moment of your journey.
                    </p>
                </div>

                <div className="why-grid">
                    <div className="why-card">
                        <div>✈️</div>
                        <h3>Best Destinations</h3>
                        <p>
                            Explore handpicked destinations and discover
                            amazing places around the world.
                        </p>
                    </div>

                    <div className="why-card">
                        <div>💰</div>
                        <h3>Affordable Packages</h3>
                        <p>
                            Enjoy amazing travel experiences with packages
                            designed for your budget.
                        </p>
                    </div>

                    <div className="why-card">
                        <div>🤝</div>
                        <h3>Expert Guidance</h3>
                        <p>
                            Our travel team helps you plan a smooth and
                            comfortable journey.
                        </p>
                    </div>

                    <div className="why-card">
                        <div>❤️</div>
                        <h3>Customer First</h3>
                        <p>
                            Your comfort and satisfaction are always
                            our highest priority.
                        </p>
                    </div>
                </div>
            </section>

            {/* STATS */}
            <section className="about-stats">
                <div>
                    <h2>500+</h2>
                    <p>Happy Travelers</p>
                </div>
                <div>
                    <h2>50+</h2>
                    <p>Destinations</p>
                </div>
                <div>
                    <h2>100+</h2>
                    <p>Tour Packages</p>
                </div>
                <div>
                    <h2>24/7</h2>
                    <p>Travel Support</p>
                </div>
            </section>

            {/* CTA */}
            <section className="about-cta">
                <div>
                    <span>YOUR NEXT ADVENTURE STARTS HERE</span>
                    <h2>Let's Make Your Next Journey Unforgettable!</h2>
                    <p>
                        Pack your bags, explore new places and create
                        memories with Mumbai Made.
                    </p>
                    <a href="/#contact" className="about-btn">
                        Plan Your Trip →
                    </a>
                </div>
            </section>

        </div>
    );
}

export default AboutPage;
