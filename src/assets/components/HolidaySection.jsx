import "./HolidaySection.css";

const holidayCategories = [
    {
        title: "RESTAURANTS",
        description: "Savor local flavors at top-rated spots.",
        image:
            "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600",
    },
    {
        title: "SIGHTSEEING",
        description: "Explore iconic sights and hidden gems.",
        image:
            "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=600",
    },
    {
        title: "WHERE TO STAY",
        description: "Find comfort in top-rated stays.",
        image:
            "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=600",
    },
    {
        title: "SHOPS & BOUTIQUES",
        description: "Discover unique finds and local treasures.",
        image:
            "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600",
    },
];

function HolidaySection() {
    return (
        <section className="holiday-section">

            <div className="holiday-container">

                {/* Left Side */}
                <div className="holiday-left">

                    <div className="holiday-heading">
                        <h1>ENJOY YOUR HOLIDAY</h1>

                        <p>
                            Enjoy your holiday with unforgettable
                            moments, scenic views, local flavors, and
                            carefree, joyful travel experiences.
                        </p>
                    </div>

                    {/* Safari Image */}
                    <div className="holiday-animal">
                        <img
                            src="https://images.unsplash.com/photo-1535338454770-8be927b5a00b?w=1000"
                            alt="African wildlife safari"
                        />
                    </div>

                </div>

                {/* Vertical Divider */}
                <div className="holiday-divider"></div>

                {/* Right Side Cards */}
                <div className="holiday-right">

                    <div className="holiday-card-row first-row">
                        {holidayCategories.slice(0, 2).map((item) => (
                            <div className="holiday-card" key={item.title}>
                                <div className="holiday-card-image">
                                    <img src={item.image} alt={item.title} />
                                </div>

                                <h3>{item.title}</h3>
                                <p>{item.description}</p>
                            </div>
                        ))}
                    </div>

                    <div className="holiday-card-row second-row">
                        {holidayCategories.slice(2, 4).map((item) => (
                            <div className="holiday-card" key={item.title}>
                                <div className="holiday-card-image">
                                    <img src={item.image} alt={item.title} />
                                </div>

                                <h3>{item.title}</h3>
                                <p>{item.description}</p>
                            </div>
                        ))}
                    </div>

                </div>

            </div>

        </section>
    );
}

export default HolidaySection;
