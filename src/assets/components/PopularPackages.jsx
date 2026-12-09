import "./PopularPackages.css";

function PackageCard ({ item, index, onBook }) {
    return (
        <article
            className="package-card"
            style={{ "--delay": `${index * 160}ms` }}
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
                <span className="package-days">{item.days}</span>

                <h3>{item.title}</h3>

                <div className="package-reviews">
                    <span className="review-stars">★★★★★</span>
                    <span>{item.reviews} Reviews</span>
                </div>

                <p>{item.description}</p>

                <div className="package-bottom">
                    <div className="package-price">
                        <strong>{item.price}</strong>
                        <del>{item.oldPrice}</del>
                    </div>

                    <button
                        className="package-arrow"
                        aria-label={`Book ${item.title}`}
                        onClick={() => onBook(item)}
                    >
                        →
                    </button>
                </div>
            </div>
        </article>
    );
}
