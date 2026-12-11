
import React from 'react';
import "./PopularPackages.css";

function PopularPackages ({ item, index = 0, onBook = () => {} }) {

    // Prevent errors if package data is missing
    if (!item) {
        return null;
    }

    return (
        <article
            className="package-card"
            style={{ "--delay": `${index * 160}ms` }}
        >
            <div className="package-image-wrap">
                <img
                    src={item.image || "https://placehold.co/600x400?text=Travel"}
                    alt={item.title || "Travel package"}
                    loading="lazy"
                />

                <span className="package-country">
                    {item.country || "India"}
                </span>
            </div>

            <div className="package-info">
                <span className="package-days">
                    {item.days || "3 Days"}
                </span>

                <h3>{item.title || "Travel Package"}</h3>

                <div className="package-reviews">
                    <span className="review-stars">★★★★★</span>
                    <span>{item.reviews || 0} Reviews</span>
                </div>

                <p>{item.description || "Explore beautiful destinations with us."}</p>

                <div className="package-bottom">
                    <div className="package-price">
                        <strong>{item.price || "Contact Us"}</strong>
                        <del>{item.oldPrice || ""}</del>
                    </div>

                    <button
                        className="package-arrow"
                        aria-label={`Book ${item.title || "package"}`}
                        onClick={() => onBook(item)}
                    >
                        →
                    </button>
                </div>
            </div>
        </article>
    );
}

export default PopularPackages;
