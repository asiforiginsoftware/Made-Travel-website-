
import { useState } from "react";
import "./TravelHero.css";

const heroContent = {
  International: {
    title: "Explore the world, one journey at a time",
    description:
      "Discover amazing international destinations with flights, hotels and unforgettable experiences.",
  },
  Domestic: {
    title: "India holidays, from Kashmir to Kerala",
    description:
      "Kashmir, Ladakh, Kerala, Shimla-Manali, Delhi-Agra-Jaipur and the Andamans, with flights, hotels and cars booked by our team.",
  },
  Umrah: {
    title: "Your spiritual journey begins here",
    description:
      "Plan your Umrah journey with comfortable stays, travel assistance and carefully arranged packages.",
  },
};

function TravelHero() {
  const [activeTab, setActiveTab] = useState("Domestic");

  const content = heroContent[activeTab];

  return (
    <section className="travel-hero">

      <div className="hero-overlay"></div>

      <div className="hero-content">

        <div className="hero-tabs">
          {Object.keys(heroContent).map((tab) => (
            <button
              key={tab}
              className={activeTab === tab ? "active" : ""}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="hero-text" key={activeTab}>
          <h1>{content.title}</h1>

          <p>{content.description}</p>

          <div className="hero-buttons">
            <a href="#booking" className="hero-primary-btn">
              Plan my {activeTab === "Domestic" ? "India" : activeTab} holiday
            </a>

            <a
              href="https://wa.me/919920251972"
              target="_blank"
              rel="noreferrer"
              className="hero-whatsapp-btn"
            >
              <span>◉</span> Ask on WhatsApp
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}

export default TravelHero;
