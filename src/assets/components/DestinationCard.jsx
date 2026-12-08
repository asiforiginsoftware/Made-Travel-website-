
import React from 'react'

function DestinationCard({ image, name, location, price, rating, description }) {
  return (
    <div className="destination-card">
      <div className="destination-image">
        <img src={image} alt={name} />

        <span className="destination-rating">
          ⭐ {rating}
        </span>
      </div>

      <div className="destination-content">
        <h3>{name}</h3>

        <p className="destination-location">
          📍 {location}
        </p>

        <p className="destination-description">
          {description}
        </p>

        <div className="destination-footer">
          <h4>₹{price} / person</h4>

          <button type="button">
            Explore Now
          </button>
        </div>
      </div>
    </div>
  )
}

export default DestinationCard

